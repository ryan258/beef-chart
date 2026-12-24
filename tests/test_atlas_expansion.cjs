const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function validPeriod(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}(-\d{2})?$/.test(value) || value.startsWith('0000')) return false;
  const full = value.length === 7 ? `${value}-01` : value;
  const date = new Date(`${full}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === full;
}

function isHttps(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password;
  } catch { return false; }
}

function makeFakeDom() {
  class FakeElement {
    constructor(tag) {
      this.tagName = tag.toUpperCase();
      this.className = '';
      this.children = [];
      this.attributes = {};
      this.dataset = {};
      this.style = {};
      this.listeners = new Map();
      this._textContent = '';
      this.value = '';
      this.disabled = false;
      this.hidden = false;
      this.required = false;
      this.type = '';
      this.id = '';
      this.href = '';
      this.tabIndex = 0;
      this.validity = {badInput: false};
      this.customValidity = '';
      this.focused = false;
    }
    get textContent() {
      if (this.children.length) {
        return this.children.map(c => typeof c === 'string' ? c : c.textContent).join('');
      }
      return this._textContent;
    }
    set textContent(v) {
      this.children = [];
      this._textContent = String(v ?? '');
    }
    append(...nodes) {
      for (const n of nodes) {
        if (n === null || n === undefined) continue;
        this.children.push(n);
      }
    }
    replaceChildren(...nodes) {
      this.children = [];
      this._textContent = '';
      this.append(...nodes);
    }
    setAttribute(k, v) { this.attributes[k] = String(v); }
    getAttribute(k) { return this.attributes[k]; }
    addEventListener(type, fn) {
      if (!this.listeners.has(type)) this.listeners.set(type, []);
      this.listeners.get(type).push(fn);
    }
    dispatch(type, event = {}) {
      event.preventDefault ??= () => {};
      for (const fn of this.listeners.get(type) ?? []) fn(event);
    }
    setCustomValidity(msg) { this.customValidity = msg; }
    reportValidity() { return !this.customValidity; }
    focus() { this.focused = true; }
    findAll(predicate, out = []) {
      if (predicate(this)) out.push(this);
      for (const c of this.children) {
        if (c && typeof c === 'object' && typeof c.findAll === 'function') c.findAll(predicate, out);
      }
      return out;
    }
  }
  const el = (tag, className, label) => {
    const node = new FakeElement(tag);
    if (className) node.className = className;
    if (label !== undefined) node.textContent = label;
    return node;
  };
  return {FakeElement, el};
}

function loadCompareViews() {
  const storage = new Map();
  const ctx = {
    console,
    Date,
    Number,
    Math,
    Object,
    Array,
    Map,
    Set,
    JSON,
    Intl,
    URL,
    Error,
    localStorage: {
      getItem: k => storage.has(k) ? storage.get(k) : null,
      setItem: (k, v) => storage.set(k, String(v)),
    },
  };
  ctx.globalThis = ctx;
  vm.runInNewContext(read('assets/compare-discovery.js'), ctx, {filename: 'assets/compare-discovery.js'});
  vm.runInNewContext(read('assets/compare-basket.js'), ctx, {filename: 'assets/compare-basket.js'});
  return {views: ctx.BeefAtlasCompareViews, storage};
}

function makeCompareApi(cuts, lang = 'en') {
  const {el} = makeFakeDom();
  const animals = {beef: ['Beef', 'La Vaca'], pork: ['Pork', 'El Cerdo'], duck: ['Duck', 'El Pato'], chicken: ['Chicken', 'El Pollo'], lamb: ['Lamb', 'El Cordero']};
  const methods = {grill: ['Grill', 'Parrilla'], roast: ['Roast', 'Horno'], braise: ['Braise', 'Braseado'], pan: ['Pan or griddle', 'Sartén o plancha'], stew: ['Stew', 'Guiso'], stock: ['Stock', 'Caldo'], 'air-fry': ['Air fryer', 'Freidora de aire']};
  const text = (en, es) => lang === 'es-AR' ? es : en;
  return {
    data: {cuts, history: {}},
    text,
    animalName: a => text(...animals[a]),
    methodName: m => text(...methods[m]),
    cutName: c => text(c.en, c.es),
    cutUrl: c => `https://example.test/${c.animal}?cut=${c.key}`,
    priceLabel: q => q ? `${q.kind === 'estimate' ? '≈ ' : ''}${q.amount} ${q.currency}/${q.unit}` : 'Price unavailable',
    quoteEvidence: q => el('div', 'compare-evidence', q?.source ?? ''),
    el,
  };
}

test('multi-species datasets and SVG maps satisfy bilingual, ID, map-region, and quote invariants', () => {
  const ctx = {};
  ctx.globalThis = ctx;
  vm.runInNewContext(read('assets/animal-maps.js'), ctx, {filename: 'assets/animal-maps.js'});
  const species = [
    ['pork', 'BeefChartPork', 16],
    ['duck', 'BeefChartDuck', 12],
    ['chicken', 'BeefChartChicken', 16],
    ['lamb', 'BeefChartLamb', 14],
  ];
  for (const [animal, globalName, expectedCount] of species) {
    const file = `assets/${animal}-data.js`;
    vm.runInNewContext(read(file), ctx, {filename: file});
    const rows = ctx[globalName];
    const diagram = ctx.BeefChartAnimalMaps[animal];
    assert.ok(diagram && diagram.viewBox && diagram.silhouette, `${animal} map missing`);
    assert.equal(rows.length, expectedCount, `${animal} cut count`);

    const ids = new Set();
    for (const row of rows) {
      assert.match(row.id, /^[a-z0-9-]+$/, `${animal}:${row.id} invalid id`);
      assert.ok(!ids.has(row.id), `duplicate id ${animal}:${row.id}`);
      ids.add(row.id);
      assert.ok(row.es && row.en, `${animal}:${row.id} missing bilingual names`);
      assert.ok(row.method?.es && row.method?.en, `${animal}:${row.id} missing bilingual method`);
      assert.ok(row.description?.es && row.description?.en, `${animal}:${row.id} missing bilingual description`);

      const direct = diagram.cuts[row.id];
      const related = diagram.related?.[row.id];
      if (related) {
        assert.ok(diagram.cuts[related], `${animal}:${row.id} related map key ${related} missing`);
      } else {
        assert.ok(direct || animal === 'duck' || animal === 'chicken' || animal === 'pork' || animal === 'lamb',
          `${animal}:${row.id} map check`);
      }

      for (const market of ['ar', 'us']) {
        const quote = row.prices?.[market];
        if (quote == null) continue;
        assert.ok(Number.isFinite(quote.amount) && quote.amount > 0, `${animal}:${row.id} (${market}) amount`);
        assert.ok(validPeriod(quote.period), `${animal}:${row.id} (${market}) period ${quote.period}`);
        assert.ok(typeof quote.source === 'string' && quote.source.trim(), `${animal}:${row.id} (${market}) source`);
        assert.ok(isHttps(quote.url), `${animal}:${row.id} (${market}) HTTPS url`);
        assert.ok(['observed', 'estimate', 'reference'].includes(quote.kind), `${animal}:${row.id} (${market}) kind`);
        if (quote.window) {
          assert.ok(validPeriod(quote.window.start) && validPeriod(quote.window.end), `${animal}:${row.id} window`);
          assert.ok(quote.window.end >= quote.window.start, `${animal}:${row.id} window order`);
        }
        if (market === 'ar' && quote.fx) {
          assert.ok(Number.isFinite(quote.fx.rate) && quote.fx.rate > 0, `${animal}:${row.id} FX rate`);
          assert.ok(validPeriod(quote.fx.date), `${animal}:${row.id} FX date`);
          assert.ok(quote.fx.date.slice(0, quote.period.length) <= quote.period, `${animal}:${row.id} FX date > period`);
        }
      }
    }
  }
});

test('atlas-compare.js and atlas-history.json stay in sync with data/prices.json and exclude withheld organs', () => {
  const compareCtx = {};
  compareCtx.globalThis = compareCtx;
  vm.runInNewContext(read('data/atlas-compare.js'), compareCtx, {filename: 'data/atlas-compare.js'});
  const compare = compareCtx.BeefAtlasCompareData;
  const history = JSON.parse(read('data/atlas-history.json'));
  const prices = JSON.parse(read('data/prices.json'));

  assert.equal(compare.cuts.length, 82);
  assert.equal(Object.keys(history).length, 82);

  // Extract ALL_CUTS from index.html to verify beef mapping parity.
  const html = read('index.html');
  const start = html.indexOf('const RETAIL_CUTS =');
  const end = html.indexOf('const CUT_RELATIONSHIPS =', start);
  const beefCuts = vm.runInNewContext(`${html.slice(start, end)}\nALL_CUTS`, {});
  assert.equal(beefCuts.length, 24);

  const byId = new Map(compare.cuts.map(c => [c.id, c]));
  for (const row of beefCuts) {
    const entry = byId.get(`beef:${row.id}`);
    assert.ok(entry, `missing beef:${row.id} in atlas-compare.js`);
    for (const market of ['ar', 'us']) {
      const record = prices[market]?.[row[`${market}Series`] || row.id];
      if (!record || record.unit_scale_unverified || record.adapter_status === 'unresolved_real_layout'
          || record.observation_status === 'unverified_layout') {
        assert.equal(entry.prices[market], null, `beef:${row.id} (${market}) should be excluded`);
      } else {
        const expectedAmount = market === 'ar' ? record.ars_kg : record.usd_lb;
        assert.equal(entry.prices[market]?.amount, expectedAmount, `beef:${row.id} (${market}) amount drift`);
        assert.equal(entry.prices[market]?.period, record.period, `beef:${row.id} (${market}) period drift`);
        assert.equal(entry.prices[market]?.source, record.source, `beef:${row.id} (${market}) source drift`);
      }
    }
  }
});

test('compare ladder defaults to beef:bife-ancho, computes ratios, and shortlist filters by market/method/ceiling', () => {
  const {views} = loadCompareViews();
  const sampleCuts = [
    {
      id: 'beef:bife-ancho', key: 'bife-ancho', animal: 'beef', es: 'Bife ancho', en: 'Ribeye', methods: ['grill'],
      prices: {
        ar: {amount: 20000, currency: 'ARS', unit: 'kg', kind: 'observed', source: 'IPCVA'},
        us: {amount: 16, currency: 'USD', unit: 'lb', kind: 'observed', source: 'USDA'},
      },
    },
    {
      id: 'beef:vacio', key: 'vacio', animal: 'beef', es: 'Vacío', en: 'Flank', methods: ['grill', 'roast'],
      prices: {
        ar: {amount: 10000, currency: 'ARS', unit: 'kg', kind: 'observed', source: 'IPCVA'},
        us: {amount: 8, currency: 'USD', unit: 'lb', kind: 'estimate', source: 'USDA'},
      },
    },
    {
      id: 'pork:carre', key: 'carre', animal: 'pork', es: 'Carré', en: 'Pork loin', methods: ['roast'],
      prices: {
        ar: {amount: 9000, currency: 'ARS', unit: 'kg', kind: 'observed', source: 'Reyes'},
        us: {amount: 4, currency: 'USD', unit: 'lb', kind: 'observed', source: 'USDA'},
      },
    },
  ];

  // Ladder
  const api = makeCompareApi(sampleCuts);
  const ladderRoot = api.el('div');
  const renderLadder = views.ladder(ladderRoot, api);
  renderLadder();
  const selects = ladderRoot.findAll(n => n.tagName === 'SELECT');
  assert.equal(selects[0].value, 'beef');
  assert.equal(selects[1].value, 'beef:bife-ancho');
  const strongs = ladderRoot.findAll(n => n.tagName === 'STRONG').map(n => n.textContent);
  assert.deepEqual(strongs, ['1×', '1×', '0.5×', '≈ 0.5×']);

  // Shortlist
  const shortlistRoot = api.el('div');
  const renderShortlist = views.shortlist(shortlistRoot, api);
  renderShortlist();
  const [marketSel, methodSel] = shortlistRoot.findAll(n => n.tagName === 'SELECT');
  const [ceilingInput] = shortlistRoot.findAll(n => n.tagName === 'INPUT');

  // Filter AR ceiling 10000 => pork:carre (9000) then beef:vacio (10000)
  ceilingInput.value = '10000';
  ceilingInput.dispatch('input');
  let links = shortlistRoot.findAll(n => n.className === 'compare-cut-link').map(n => n.textContent);
  assert.deepEqual(links, ['Pork loin', 'Flank']);

  // Narrow by method = grill => only Flank
  methodSel.value = 'grill';
  methodSel.dispatch('change');
  links = shortlistRoot.findAll(n => n.className === 'compare-cut-link').map(n => n.textContent);
  assert.deepEqual(links, ['Flank']);

  // Negative ceiling sets aria-invalid="true"
  ceilingInput.value = '-5';
  ceilingInput.dispatch('input');
  assert.equal(ceilingInput.getAttribute('aria-invalid'), 'true');
  assert.equal(shortlistRoot.findAll(n => n.tagName === 'TABLE').length, 0);

  // Switch to US with cleared ceiling
  marketSel.value = 'us';
  marketSel.dispatch('change');
  assert.equal(ceilingInput.getAttribute('aria-invalid'), 'false');
});

test('compare basket converts kg/lb accurately, handles partial quotes, and removes items cleanly', () => {
  const {views, storage} = loadCompareViews();
  const sampleCuts = [
    {
      id: 'beef:bife-ancho', key: 'bife-ancho', animal: 'beef', es: 'Bife ancho', en: 'Ribeye', methods: ['grill'],
      prices: {
        ar: {amount: 20000, currency: 'ARS', unit: 'kg', kind: 'observed', source: 'IPCVA'},
        us: {amount: 10, currency: 'USD', unit: 'lb', kind: 'observed', source: 'USDA'},
      },
    },
    {
      id: 'pork:chorizo', key: 'chorizo', animal: 'pork', es: 'Chorizo', en: 'Chorizo', methods: ['grill'],
      prices: {
        ar: {amount: 8000, currency: 'ARS', unit: 'kg', kind: 'estimate', source: 'Reyes'},
        us: null,
      },
    },
  ];

  const api = makeCompareApi(sampleCuts, 'en');
  const root = api.el('div');
  const renderBasket = views.basket(root, api);
  renderBasket();

  const form = root.findAll(n => n.tagName === 'FORM')[0];
  const [cutSelect, unitSelect] = form.findAll(n => n.tagName === 'SELECT');
  const [weightInput] = form.findAll(n => n.tagName === 'INPUT');

  // Switch to kg so math is exact: 1 kg Ribeye + 0.5 kg Chorizo
  unitSelect.value = 'kg';
  unitSelect.dispatch('change');

  cutSelect.value = 'beef:bife-ancho';
  weightInput.value = '1';
  form.dispatch('submit');

  cutSelect.value = 'pork:chorizo';
  weightInput.value = '0.5';
  form.dispatch('submit');

  const metrics = root.findAll(n => n.className === 'compare-metric').map(m => m.textContent);
  // AR: 20,000 + 4,000 = 24,000 ARS (with estimate marker); US: 1 kg * 2.2046226 * $10 = US$22.05 (Subtotal: 1 of 2 cuts priced)
  assert.ok(metrics[0].includes('≈ 24,000 ARS'), `unexpected AR metric: ${metrics[0]}`);
  assert.ok(metrics[0].includes('Includes estimates'), `missing estimate notice: ${metrics[0]}`);
  assert.ok(metrics[1].includes('Subtotal'), `missing US subtotal label: ${metrics[1]}`);
  assert.ok(metrics[1].includes('US$22.05'), `unexpected US metric: ${metrics[1]}`);
  assert.ok(metrics[1].includes('1 of 2 cuts priced'), `missing partial count: ${metrics[1]}`);

  // Persisted in localStorage
  const saved = JSON.parse(storage.get('beef-atlas-asado-basket-v1'));
  assert.equal(saved.unit, 'kg');
  assert.equal(saved.weights['beef:bife-ancho'], 1);
  assert.equal(saved.weights['pork:chorizo'], 0.5);

  // Remove Chorizo -> US becomes full total (no longer Subtotal)
  const removeButtons = root.findAll(n => n.tagName === 'BUTTON' && n.textContent === 'Remove');
  assert.equal(removeButtons.length, 2);
  removeButtons[1].dispatch('click');
  const updatedMetrics = root.findAll(n => n.className === 'compare-metric').map(m => m.textContent);
  assert.ok(!updatedMetrics[1].includes('Subtotal'), `US should no longer be subtotal: ${updatedMetrics[1]}`);
  assert.ok(updatedMetrics[0].includes('20,000 ARS'), `unexpected updated AR metric: ${updatedMetrics[0]}`);
});
