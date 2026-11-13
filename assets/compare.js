(() => {
  const text = (en, es) => language === 'es-AR' ? es : en;
  const copy = {
    skip: ['Skip to price tools', 'Ir a las herramientas de precios'],
    brandDescriptor: ['Meat Cut Atlas', 'Atlas de cortes'],
    tools: ['Price tools', 'Precios'],
    markets: ['Argentina ↔ United States', 'Argentina ↔ Estados Unidos'],
    heading: ['Compare prices', 'Compará precios'],
    unavailable: ['The price data could not load. Reload the page to try again.', 'No se pudieron cargar los precios. Volvé a cargar la página.'],
    ladder: ['Local price ladder', 'Precios relativos'],
    basket: ['Build an asado', 'Armá el asado'],
    shortlist: ['Cook on a budget', 'Cociná con un presupuesto'],
    history: ['Price history', 'Historial de precios'],
    ladderIntro: ['Pick one cut as your yardstick. It’s 1× in each market, so you can see what costs more or less at either counter.', 'Elegí el corte que te sirve de vara. Vale 1× en cada mercado y de ahí sacás cuánto más o menos sale el resto.'],
    basketIntro: ['Decide how much of each cut you’re taking home. Use the same weights on both sides and see what each bill comes to.', 'Armá la compra y hacé la cuenta de los dos lados con el mismo peso de cada corte.'],
    shortlistIntro: ['Tell me where you’re shopping, how you’re cooking, and what you’ll pay per pound or kilo. That’ll narrow it down.', 'Si la guita manda, elegí el mercado, cómo vas a cocinar y cuánto querés gastar por kilo o por libra.'],
    historyIntro: ['Want to see whether a price moved? Each line follows the same cut, seller, and product form over time.', 'Mirá cómo se movió el precio de un corte. Cada línea sigue al mismo vendedor y la misma presentación.'],
  };
  const animals = {
    beef: ['Beef', 'La Vaca'],
    pork: ['Pork', 'El Cerdo'],
    duck: ['Duck', 'El Pato'],
    chicken: ['Chicken', 'El Pollo'],
    lamb: ['Lamb', 'El Cordero'],
  };
  const methods = {
    grill: ['Grill', 'Parrilla'],
    roast: ['Roast', 'Horno'],
    braise: ['Braise', 'Braseado'],
    pan: ['Pan or griddle', 'Sartén o plancha'],
    stew: ['Stew', 'Guiso'],
    stock: ['Stock', 'Caldo'],
    'air-fry': ['Air fryer', 'Freidora de aire'],
  };
  const data = globalThis.BeefAtlasCompareData;
  const animalName = animal => text(...animals[animal]);
  const methodName = method => text(...methods[method]);
  const cutName = cut => text(cut.en, cut.es);

  function el(tag, className, label) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (label !== undefined) element.textContent = label;
    return element;
  }

  function cutUrl(cut) {
    const url = atlasGuideUrl(cut.animal);
    url.searchParams.set('cut', cut.key);
    if (cut.animal !== 'beef') url.hash = 'animal-cut';
    return url.href;
  }

  function priceLabel(quote) {
    if (!quote) return text('Price unavailable', 'Sin precio');
    const amount = formatNumber(quote.amount, {minimumFractionDigits: quote.currency === 'USD' ? 2 : 0, maximumFractionDigits: 2});
    const price = quote.currency === 'ARS' ? `${amount} ARS/${quote.unit}` : `US$${amount}/${quote.unit}`;
    return quote.kind === 'estimate' ? `≈ ${price}` : price;
  }

  function usdPerLb(quote) {
    if (!quote || !Number.isFinite(quote.amount)) return null;
    if (quote.currency === 'USD' && quote.unit === 'lb') return quote.amount;
    if (quote.currency === 'ARS' && quote.unit === 'kg' && quote.fx?.rate > 0) {
      return quote.amount / quote.fx.rate / 2.2046226;
    }
    return null;
  }

  function dateLabel(period) {
    if (!/^\d{4}-\d{2}(?:-\d{2})?$/.test(period)) return period ?? '';
    const date = new Date(period.length === 7 ? `${period}-01T00:00:00Z` : `${period}T00:00:00Z`);
    if (!Number.isFinite(date.getTime())) return period;
    const options = {year: 'numeric', month: 'short', timeZone: 'UTC'};
    if (period.length === 10) options.day = 'numeric';
    return new Intl.DateTimeFormat(locale(), options).format(date);
  }

  function evidenceLink(label, url) {
    const link = el('a', null, label);
    try {
      const destination = new URL(url);
      if (destination.protocol === 'https:' && !destination.username && !destination.password) {
        link.href = destination.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        return link;
      }
    } catch { /* Sources can include a publisher name without a public URL. */ }
    return el('span', null, label);
  }

  function quoteEvidence(quote, {showPeriod = true} = {}) {
    const evidence = el('div', 'compare-evidence');
    if (!quote) return evidence;
    const status = {
      estimate: text('Estimate', 'Estimación'),
      reference: text('Reference price', 'Precio de referencia'),
    }[quote.kind];
    evidence.append(evidenceLink(quote.source, quote.url));
    if (showPeriod && quote.period) evidence.append(` · ${dateLabel(quote.window?.end || quote.period)}`);
    if (status) evidence.append(` · ${status}`);
    const note = text(quote.detail?.en, quote.detail?.es);
    if (note || quote.evidence?.length || quote.window || quote.fx) {
      const details = el('details');
      details.append(el('summary', null, text('Price details', 'Detalles del precio')));
      if (quote.window) {
        details.append(el('p', null, `${text('Ad dates', 'Vigencia de la oferta')} · ${dateLabel(quote.window.start)} – ${dateLabel(quote.window.end)}`));
        if (quote.period && quote.period !== quote.window.end) {
          details.append(el('p', null, `${text('Published', 'Publicación')} · ${dateLabel(quote.period)}`));
        }
      }
      if (note) details.append(el('p', null, note));
      if (quote.evidence?.length) {
        const links = el('ul');
        for (const item of quote.evidence) {
          const label = item.label && typeof item.label === 'object' ? text(item.label.en, item.label.es) : item.label;
          const row = el('li');
          row.append(evidenceLink(label ?? item.source, item.url));
          if (item.period) row.append(` · ${dateLabel(item.period)}`);
          links.append(row);
        }
        details.append(links);
      }
      if (quote.fx) {
        const fx = el('p', null, `${formatNumber(quote.fx.rate)} ARS/USD · ${dateLabel(quote.fx.date)} · `);
        fx.append(evidenceLink(quote.fx.source, quote.fx.url));
        details.append(fx);
      }
      evidence.append(details);
    }
    return evidence;
  }

  const api = {data, text, animalName, methodName, cutName, cutUrl, priceLabel, quoteEvidence, usdPerLb, el};

  function observedSeries(cut, market) {
    const groups = new Map();
    for (const quote of data.history?.[cut.id]?.[market] ?? []) {
      if (quote.kind !== 'observed' || !quote.matchKey || !Number.isFinite(quote.amount) || quote.amount <= 0) continue;
      const time = Date.parse(quote.window?.end || quote.period);
      if (!Number.isFinite(time)) continue;
      if (!groups.has(quote.matchKey)) groups.set(quote.matchKey, new Map());
      groups.get(quote.matchKey).set(time, {time, quote});
    }
    return [...groups].map(([key, points]) => ({
      key, points: [...points.values()].sort((a, b) => a.time - b.time),
    })).sort((a, b) => b.points.length - a.points.length || b.points.at(-1).time - a.points.at(-1).time);
  }

  function historyChart(points) {
    const figure = el('figure', 'compare-history-chart');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 600 150');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const first = points[0];
    const last = points.at(-1);
    const peak = points.reduce((highest, {quote}) => quote.amount > highest.amount ? quote : highest, first.quote);
    const coordinates = points.map(({time, quote}) => [
      10 + 580 * (time - first.time) / (last.time - first.time),
      134 - 120 * quote.amount / peak.amount,
    ]);

    function mark(tag, className, attributes) {
      const element = document.createElementNS(svg.namespaceURI, tag);
      element.setAttribute('class', className);
      for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
      svg.append(element);
    }

    for (const y of [14, 134]) mark('line', 'compare-history-axis', {x1: 10, y1: y, x2: 590, y2: y});
    mark('polyline', 'compare-history-line', {
      points: coordinates.map(([x, y]) => `${x},${y}`).join(' '), 'vector-effect': 'non-scaling-stroke',
    });
    for (const [x, y] of coordinates) mark('circle', 'compare-history-point', {cx: x, cy: y, r: 4});
    const dates = el('figcaption', 'compare-history-dates');
    dates.append(
      el('span', null, dateLabel(first.quote.window?.end || first.quote.period)),
      el('span', null, dateLabel(last.quote.window?.end || last.quote.period)),
    );
    const plot = el('div', 'compare-history-plot');
    const axis = el('div', 'compare-history-scale');
    axis.setAttribute('aria-hidden', 'true');
    axis.append(el('span', null, priceLabel(peak)), el('span', null, '0'));
    plot.append(axis, svg);
    figure.append(plot, dates);
    return figure;
  }

  function mountHistory(root) {
    const all = data.cuts;
    const params = new URL(location.href).searchParams;
    const requested = all.find(cut => cut.id === params.get('cut'));
    const requestedMarket = params.get('market');
    const initial = all.flatMap(cut => ['ar', 'us'].map(market => ({
      cut, market, series: observedSeries(cut, market)[0],
    }))).filter(item => item.series?.points.length > 1)
      .sort((a, b) => b.series.points.length - a.series.points.length)[0];
    let cut = requested ?? initial?.cut ?? all[0];
    let market = requested && ['ar', 'us'].includes(requestedMarket) ? requestedMarket : initial?.market ?? 'ar';
    let seriesKey = requested ? requested.prices[market]?.matchKey : initial?.series.key;
    const controls = el('div', 'compare-controls');
    const cutSelect = el('select');
    const marketSelect = el('select');
    const seriesSelect = el('select');
    const cutLabel = el('span');
    const marketLabel = el('span');
    const seriesLabel = el('span');
    const results = el('div', 'compare-results');
    const status = el('p', 'sr-only');
    status.setAttribute('role', 'status');
    const fields = [cutLabel, marketLabel, seriesLabel].map((label, index) => {
      const field = el('label', 'compare-field');
      field.append(label, [cutSelect, marketSelect, seriesSelect][index]);
      controls.append(field);
      return field;
    });
    root.append(controls, status, results);

    function renderResults(rebuildSeries = true) {
      const series = observedSeries(cut, market);
      const selected = series.find(item => item.key === seriesKey) ?? series[0];
      seriesKey = selected?.key;
      fields[2].hidden = series.length < 2;
      if (rebuildSeries) {
        seriesSelect.replaceChildren(...series.map(item => {
          const latest = item.points.at(-1).quote;
          const name = latest.seriesLabel;
          const form = name && typeof name === 'object' ? text(name.en, name.es) : name;
          const label = `${latest.source} · ${form || priceLabel(latest)} · ${dateLabel(latest.window?.end || latest.period)}`;
          const option = el('option', null, label);
          option.value = item.key;
          return option;
        }));
        seriesSelect.value = seriesKey ?? '';
      }
      results.replaceChildren();
      if (!selected) {
        status.textContent = text('No observations', 'Sin observaciones');
        results.append(el('p', 'compare-note', text('No dated observations for this cut and market yet.', 'Todavía no hay observaciones fechadas para este corte y mercado.')));
        return;
      }
      const {points} = selected;
      status.textContent = points.length === 1 ? text('One observation', 'Una observación')
        : `${points.length} ${text('observations', 'observaciones')}`;
      if (points.length > 1) results.append(historyChart(points));
      else results.append(el('p', 'compare-note', text('One dated observation so far. A line appears when another is saved for this series.', 'Hay una observación fechada. El gráfico aparece cuando se guarda otra para esta serie.')));
      const table = el('table', 'compare-table');
      const caption = el('caption', 'sr-only', `${cutName(cut)} · ${text(...copy.history)}`);
      const head = el('thead');
      const headings = el('tr');
      for (const label of [text('Observation', 'Observación'), text('Price', 'Precio'), text('Source', 'Fuente')]) {
        const column = el('th', null, label);
        column.scope = 'col';
        headings.append(column);
      }
      head.append(headings);
      const body = el('tbody');
      for (const {quote} of [...points].reverse()) {
        const row = el('tr');
        const period = el('th', null, dateLabel(quote.window?.end || quote.period));
        period.scope = 'row';
        const source = el('td');
        source.append(quoteEvidence(quote, {showPeriod: false}));
        row.append(period, el('td', null, priceLabel(quote)), source);
        body.append(row);
      }
      table.append(caption, head, body);
      results.append(table);
    }

    cutSelect.addEventListener('change', () => {
      cut = all.find(item => item.id === cutSelect.value) ?? cut;
      seriesKey = undefined;
      renderResults();
    });
    marketSelect.addEventListener('change', () => {
      market = marketSelect.value;
      seriesKey = undefined;
      renderResults();
    });
    seriesSelect.addEventListener('change', () => {
      seriesKey = seriesSelect.value;
      renderResults(false);
    });

    return () => {
      cutLabel.textContent = text('Cut', 'Corte');
      marketLabel.textContent = text('Market', 'Mercado');
      seriesLabel.textContent = text('Price series', 'Serie de precios');
      cutSelect.replaceChildren(...Object.keys(animals).map(animal => {
        const group = el('optgroup');
        group.label = animalName(animal);
        for (const entry of all.filter(item => item.animal === animal)) {
          const option = el('option', null, cutName(entry));
          option.value = entry.id;
          group.append(option);
        }
        return group;
      }));
      cutSelect.value = cut.id;
      marketSelect.replaceChildren(...[
        ['ar', 'Argentina'], ['us', text('United States', 'Estados Unidos')],
      ].map(([key, label]) => {
        const option = el('option', null, label);
        option.value = key;
        return option;
      }));
      marketSelect.value = market;
      renderResults();
    };
  }

  const tabs = [...document.querySelectorAll('[data-view]')];
  const panels = [...document.querySelectorAll('[data-view-panel]')];
  const languageButtons = [...document.querySelectorAll('[data-compare-language]')];
  const unavailable = document.getElementById('compare-unavailable');
  const views = {...globalThis.BeefAtlasCompareViews, history: mountHistory};
  const mounted = new Map();
  const hasPrices = Array.isArray(data?.cuts) && data.cuts.length > 0;

  function showView() {
    const requested = location.hash.slice(1);
    const current = Object.hasOwn(views, requested) ? requested : 'ladder';
    unavailable.hidden = hasPrices && typeof views[current] === 'function';
    for (const tab of tabs) {
      if (tab.dataset.view === current) tab.setAttribute('aria-current', 'location');
      else tab.removeAttribute('aria-current');
    }
    for (const panel of panels) {
      const active = panel.dataset.viewPanel === current;
      panel.hidden = !active || !unavailable.hidden;
      if (!active || !unavailable.hidden) continue;
      if (!mounted.has(current)) mounted.set(current, views[current](panel.querySelector('[data-view-content]'), api));
      mounted.get(current)();
    }
  }

  function renderPage() {
    document.documentElement.lang = language;
    document.title = `${text(...copy.tools)} · Beef Chart`;
    for (const node of document.querySelectorAll('[data-copy]')) node.textContent = text(...copy[node.dataset.copy]);
    document.getElementById('compare-guides').setAttribute('aria-label', text('Animal guides', 'Guías por animal'));
    document.getElementById('compare-tabs').setAttribute('aria-label', text(...copy.tools));
    document.getElementById('compare-language').setAttribute('aria-label', text('Language', 'Idioma'));
    for (const button of languageButtons) button.setAttribute('aria-pressed', String(button.dataset.compareLanguage === language));
    syncAtlasGuideLinks('compare', '#compare-heading');
    showView();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const hash = `#${tab.dataset.view}`;
      if (location.hash !== hash) {
        try { history.pushState(null, '', hash); } catch { location.hash = hash; }
      }
      showView();
    });
  }
  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      language = button.dataset.compareLanguage;
      try { localStorage.setItem('beef-chart-language', language); } catch { /* Optional preference storage. */ }
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      try { history.replaceState(history.state, '', url.href); } catch { /* The toggle also works in restricted previews. */ }
      renderPage();
    });
  }
  window.addEventListener('popstate', showView);
  window.addEventListener('hashchange', showView);
  const header = document.querySelector('.site-header');
  const updateOffset = () => document.documentElement.style.setProperty('--header-offset', `${header.offsetHeight + 12}px`);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateOffset).observe(header);
  else window.addEventListener('resize', updateOffset);
  renderPage();
  updateOffset();
})();
