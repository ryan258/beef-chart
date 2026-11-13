#!/usr/bin/env node
// Rebuild the browser bundle and extend the dated archive from the local guides.
const {createHash, randomUUID} = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = __dirname;
const markets = ['ar', 'us'];
const animals = {pork: 'Pork', duck: 'Duck', chicken: 'Chicken', lamb: 'Lamb'};
const monthlySources = new Set(['BLS', 'IPCVA', 'INDEC']);
const amountValid = n => Number.isFinite(n) && n > 0;
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

function validPeriod(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}(-\d{2})?$/.test(value) || value.startsWith('0000')) return false;
  const full = value.length === 7 ? `${value}-01` : value;
  const date = new Date(`${full}T00:00:00Z`);
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === full;
}

function httpsUrl(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? value : null;
  } catch { return null; }
}

function runLocal(code, filename, expression) {
  return vm.runInNewContext(`${code}\n${expression}`, {}, {filename, timeout: 1000});
}

function beefCuts() {
  const html = read('index.html');
  const start = html.indexOf('const RETAIL_CUTS =');
  const end = html.indexOf('const CUT_RELATIONSHIPS =', start);
  if (start < 0 || end < start) throw new Error('Could not locate the beef cut catalog in index.html');
  return runLocal(html.slice(start, end), 'index.html cut catalog', 'ALL_CUTS');
}

function translations() {
  const file = 'assets/i18n.js';
  const source = read(file);
  const dictionary = source.match(/const SPANISH = \{[\s\S]*?^\};/m);
  if (!dictionary) throw new Error(`Could not locate the price translations in ${file}`);
  return runLocal(dictionary[0], file, 'SPANISH');
}

function methodsFor(label) {
  const words = label || '';
  return [
    ['grill', /\bgrill\b|open-fire/i],
    ['roast', /\broast\b|\boven\b/i],
    ['braise', /\bbraise\b|\bconfit\b/i],
    ['pan', /\bpan\b|\bsauté\b/i],
    ['stew', /\bstew\b/i],
    ['stock', /\bstock\b|\bbroth\b/i],
    ['air-fry', /\bair-fry\b/i]
  ].filter(([, pattern]) => pattern.test(words)).map(([method]) => method);
}

function quoteKey(id, market, ...identity) {
  const normalized = identity.map(value => String(value ?? '').normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' '));
  const digest = createHash('sha256').update(JSON.stringify(normalized)).digest('hex').slice(0, 24);
  return `${id}:${market}:${digest}`;
}

function quoteBase(amount, period, source, url, kind, market, context) {
  if (!amountValid(amount) || !validPeriod(period) || typeof source !== 'string' || !source.trim()
      || !['observed', 'estimate', 'reference'].includes(kind)) {
    throw new Error(`Invalid price, date, source, or status for ${context} (${market})`);
  }
  return {amount, currency: market === 'ar' ? 'ARS' : 'USD', unit: market === 'ar' ? 'kg' : 'lb',
    period, source, url: httpsUrl(url), kind};
}

function addWindow(quote, start, end) {
  if (!validPeriod(start) || !validPeriod(end) || start.length !== 10 || end.length !== 10 || end < start) {
    throw new Error(`Invalid ad window for ${quote.source} on ${quote.period}`);
  }
  quote.window = {start, end};
}

function addFx(quote, rate, date, source, url) {
  if (!amountValid(rate) || !validPeriod(date) || typeof source !== 'string' || !source.trim()
      || date.slice(0, quote.period.length) > quote.period) {
    throw new Error(`Invalid exchange rate for ${quote.source} on ${quote.period}`);
  }
  quote.fx = {rate, date, source, url: httpsUrl(url)};
}

function animalQuote(id, market, record) {
  if (record == null) return null;
  const quote = quoteBase(record.amount, record.period, record.source, record.url, record.kind, market, id);
  if (!quote.url) throw new Error(`Missing HTTPS source URL for ${id} (${market})`);
  if (record.detail) quote.detail = record.detail;
  if (record.evidence) quote.evidence = record.evidence;
  if (record.window) addWindow(quote, record.window.start, record.window.end);
  if (market === 'ar' && record.fx) addFx(quote, record.fx.rate, record.fx.date, record.fx.source, record.fx.url);
  // Report URLs and pages change each period. Retail URLs and product descriptions
  // are part of the identity to keep different offerings out of one series.
  const stableUrl = record.window || ['IPCVA', 'INDEC'].includes(record.source) ? '' : quote.url;
  quote.matchKey = quoteKey(id, market, quote.source, quote.kind, stableUrl,
    record.window ? 'advertised national feature' : 'native quote', record.detail?.en,
    quote.fx?.source, quote.fx?.date.length === 7 ? 'monthly FX' : quote.fx ? 'daily FX' : '');
  return quote;
}

function beefQuote(id, market, record, spanish) {
  if (!record || record.unit_scale_unverified || record.adapter_status === 'unresolved_real_layout'
      || record.observation_status === 'unverified_layout') return null;
  const amount = market === 'ar' ? record.ars_kg : record.usd_lb;
  if (amount == null) return null;
  const receipt = record.source_receipt || {};
  const kind = record.observation_status === 'estimate' ? 'estimate'
    : record.observation_status === 'observed' && record.availability !== 'out_of_stock' ? 'observed' : 'reference';
  const quote = quoteBase(amount, record.period, record.source, receipt.url, kind, market, id);
  const label = record.label || '';
  const note = receipt.product_note || '';
  quote.seriesLabel = {en: label, es: spanish[label] || label};
  if (label || note) quote.detail = {
    en: [label, note].filter(Boolean).join(' · '),
    es: [spanish[label] || label, spanish[note] || note].filter(Boolean).join(' · ')
  };
  const links = [
    ['category_reference', {en: 'Cut category', es: 'Categoría del corte'}],
    ['cut_reference', {en: 'Cut reference', es: 'Referencia del corte'}],
    ['report_catalog', {en: 'Report archive', es: 'Archivo de informes'}]
  ].filter(([key]) => httpsUrl(receipt[key])).map(([key, label]) => ({label, url: receipt[key]}));
  if (links.length) quote.evidence = links;
  if (record.effective_start && record.effective_end) addWindow(quote, record.effective_start, record.effective_end);
  if (market === 'ar' && amountValid(record.usd_lb) && amountValid(record.fx_ars_per_usd) && record.fx_date) {
    addFx(quote, record.fx_ars_per_usd, record.fx_date, record.fx_basis || record.fx_evidence?.source || 'BCRA',
      record.fx_evidence?.receipt?.url);
  }
  const isSurvey = monthlySources.has(record.source) || record.source === 'USDA ad survey';
  quote.matchKey = quoteKey(id, market, record.source, kind, record.series, label, record.method, record.geography,
    record.market_stage, record.interval_basis, isSurvey ? '' : receipt.sku,
    isSurvey ? '' : quote.url, isSurvey ? '' : note, receipt.basis_item, quote.fx?.source);
  return quote;
}

function priorMonthlyQuote(id, market, record, spanish) {
  // prev_* values without a real period, known monthly series, and native amount
  // do not establish an earlier observation. USDA ads require a complete window.
  if (record?.observation_status !== 'observed' || !monthlySources.has(record.source) || !record.series
      || !validPeriod(record.prev_period) || record.prev_period.length !== 7 || record.prev_period >= record.period) return null;
  const amount = market === 'ar' ? record.prev_ars_kg : record.prev_usd_lb;
  if (!amountValid(amount)) return null;
  const previousFx = record.previous_fx_evidence?.period === record.prev_period ? record.previous_fx_evidence : null;
  const previous = beefQuote(id, market, {
    ...record, period: record.prev_period,
    ars_kg: market === 'ar' ? amount : null,
    usd_lb: market === 'us' ? amount : previousFx ? record.prev_usd_lb : null,
    fx_date: previousFx?.period,
    fx_ars_per_usd: previousFx?.ars_per_usd,
    fx_basis: previousFx?.basis,
    fx_evidence: previousFx
  }, spanish);
  return previous?.matchKey === beefQuote(id, market, record, spanish)?.matchKey ? previous : null;
}

function readArchive() {
  try {
    const archive = JSON.parse(read('data/atlas-history.json'));
    if (!archive || typeof archive !== 'object' || Array.isArray(archive)) throw new Error('Invalid atlas history archive');
    for (const [id, entry] of Object.entries(archive)) {
      for (const market of markets) {
        if (!Array.isArray(entry?.[market])) throw new Error(`Invalid archive entry for ${id} (${market})`);
        for (const quote of entry[market]) {
          quoteBase(quote.amount, quote.period, quote.source, quote.url, quote.kind, market, id);
          const prefix = `${id}:${market}:`;
          if (!quote.matchKey?.startsWith(prefix) || quote.currency !== (market === 'ar' ? 'ARS' : 'USD')
              || quote.unit !== (market === 'ar' ? 'kg' : 'lb') || (quote.url !== null && !httpsUrl(quote.url))) {
            throw new Error(`Invalid stored price identity for ${id} (${market})`);
          }
          if (quote.window) addWindow(quote, quote.window.start, quote.window.end);
          if (quote.fx) addFx(quote, quote.fx.rate, quote.fx.date, quote.fx.source, quote.fx.url);
        }
      }
    }
    return archive;
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw error;
  }
}

function append(archive, id, market, candidates) {
  const identity = quote => `${quote.matchKey}:${quote.period}:${quote.window?.start || ''}:${quote.window?.end || ''}`;
  const entry = archive[id] ??= {ar: [], us: []};
  const byDate = new Map(entry[market].map(quote => [identity(quote), quote]));
  for (const {quote, replace} of candidates) {
    if (quote && (replace || !byDate.has(identity(quote)))) byDate.set(identity(quote), quote);
  }
  entry[market] = [...byDate.values()].sort((a, b) => {
    const date = (a.window?.end || a.period).localeCompare(b.window?.end || b.period);
    return date || identity(a).localeCompare(identity(b));
  });
}

function writeIfChanged(file, content) {
  const target = path.join(root, file);
  try {
    if (read(file) === content) return;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const temporary = `${target}.${randomUUID()}.tmp`;
  try {
    fs.writeFileSync(temporary, content, {flag: 'wx'});
    fs.renameSync(temporary, target);
  } finally {
    fs.rmSync(temporary, {force: true});
  }
}

function main() {
  const archive = readArchive();
  const spanish = translations();
  const beef = JSON.parse(read('data/prices.json'));
  const cuts = beefCuts().map(row => {
    const id = `beef:${row.id}`;
    const prices = {};
    for (const market of markets) {
      const record = beef[market]?.[row[`${market}Series`] || row.id];
      const current = beefQuote(id, market, record, spanish);
      const previous = beefQuote(id, market, record?.previous_observation, spanish);
      const matches = current && previous?.matchKey === current.matchKey && previous.period < current.period;
      append(archive, id, market, [
        {quote: matches ? previous : null},
        {quote: matches ? priorMonthlyQuote(id, market, record.previous_observation, spanish) : null},
        {quote: current ? priorMonthlyQuote(id, market, record, spanish) : null},
        {quote: current, replace: true}
      ]);
      prices[market] = current;
    }
    return {id, key: row.id, animal: 'beef', es: row.n, en: row.eq, methods: methodsFor(row.how), prices};
  });
  for (const [animal, globalSuffix] of Object.entries(animals)) {
    const file = `assets/${animal}-data.js`;
    const rows = runLocal(read(file), file, `globalThis.BeefChart${globalSuffix}`);
    if (!Array.isArray(rows) || !rows.length) throw new Error(`No cut data in ${file}`);
    for (const row of rows) {
      const id = `${animal}:${row.id}`;
      const prices = {};
      for (const market of markets) {
        prices[market] = animalQuote(id, market, row.prices?.[market]);
        append(archive, id, market, [{quote: prices[market], replace: true}]);
      }
      cuts.push({id, key: row.id, animal, es: row.es, en: row.en, methods: methodsFor(row.method?.en), prices});
    }
  }
  const ids = new Set();
  for (const cut of cuts) {
    if (!/^[a-z0-9-]+$/.test(cut.key) || !cut.es || !cut.en || ids.has(cut.id)) throw new Error(`Invalid or duplicate cut ${cut.id}`);
    ids.add(cut.id);
  }
  const history = Object.fromEntries(Object.entries(archive).sort(([a], [b]) => a.localeCompare(b)));
  writeIfChanged('data/atlas-history.json', JSON.stringify(history, null, 2) + '\n');
  writeIfChanged('data/atlas-compare.js',
    `// Generated by build-atlas-data.cjs.\nglobalThis.BeefAtlasCompareData = ${JSON.stringify({cuts, history})};\n`);
  console.log(`Atlas comparison bundle built for ${cuts.length} cuts.`);
}

main();
