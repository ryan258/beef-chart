(() => {
  const words = {
    en: {
      skip: 'Skip to the cut guide', brandDescriptor: 'Meat Cut Atlas', guides: 'Animal guides', language: 'Language', tools: 'Price tools',
      markets: 'Argentina ↔ United States', jump: 'Compare prices ↓', map: 'Cut map',
      mapHelp: 'Pick a cut on the map, or look it up by the name you’d use at either counter.', compare: 'Compare retail prices',
      findCut: 'Find a cut', searchHint: 'Name, region, or butcher’s term', noMatches: 'No matching cuts',
      region: 'Anatomy', buying: 'How to order it', cooking: 'How to cook it', sources: 'Cut references',
      history: 'Price history', emptyPrices: 'No prices are saved for this guide yet.',
      found: count => count === 1 ? '1 cut found' : `${count} cuts found`,
      coverage: (priced, total, ar, us) => `${priced} of ${total} cuts priced · Argentina ${ar} · United States ${us}`,
      scale: 'Bars use the same US dollars per pound scale. Argentine prices also show pesos per kilo.',
      cut: 'Cut', ar: 'Argentina', us: 'United States', estimate: 'Estimate', reference: 'Reference price',
      details: 'Price details', fx: 'Exchange rate', ads: 'Ads ending', published: 'Report published', missing: 'No verified price',
      loadError: 'The cut guide could not load. Reload this page to try again.',
      porkIntro: 'Tell me how you’re cooking it and I’ll tell you what to buy. A collar roast can take all afternoon. A thin matambrito needs a hot grate and your attention.',
      duckIntro: 'Here’s a little thing worth knowing about duck. Save the rendered fat and use a spoonful when you roast potatoes. Now let’s talk about the bird.',
      chickenIntro: 'Grilling the bird flat? Have the butcher take out the backbone and wrap it up for you. That’s tomorrow’s stock.',
      lambIntro: 'For stew, ask me for the neck. Give it a slow simmer and the broth will tell you why. If you’re firing up the grill, let’s talk chops.'
    },
    'es-AR': {
      skip: 'Saltá a la guía de cortes', brandDescriptor: 'Atlas de cortes', guides: 'Guías por animal', language: 'Idioma', tools: 'Precios',
      markets: 'Argentina ↔ Estados Unidos', jump: 'Compará los precios ↓', map: 'Mapa de cortes',
      mapHelp: 'Marcá un corte en el mapa o buscalo por el nombre que usarías en la carnicería, acá o allá.', compare: 'Compará los precios minoristas',
      findCut: 'Buscá un corte', searchHint: 'Nombre, zona o término de carnicería', noMatches: 'No se encontraron cortes',
      region: 'Anatomía', buying: 'Cómo pedirlo', cooking: 'Cómo cocinarlo', sources: 'Fuentes sobre el corte',
      history: 'Historial de precios', emptyPrices: 'Todavía no hay precios guardados en esta guía.',
      found: count => count === 1 ? '1 corte encontrado' : `${count} cortes encontrados`,
      coverage: (priced, total, ar, us) => `${priced} de ${total} cortes con precio · Argentina ${ar} · Estados Unidos ${us}`,
      scale: 'Las barras usan la misma escala en dólares por libra. Los precios argentinos también figuran en pesos por kilo.',
      cut: 'Corte', ar: 'Argentina', us: 'Estados Unidos', estimate: 'Estimación', reference: 'Precio de referencia',
      details: 'Detalles del precio', fx: 'Tipo de cambio', ads: 'Fin de las ofertas', published: 'Informe publicado', missing: 'Sin precio verificado',
      loadError: 'No se pudo cargar la guía de cortes. Recargá la página para intentar de nuevo.',
      porkIntro: 'Vení, arrimate. A la bondiola dale tiempo y el matambrito pedilo finito. Acá va cómo comprar cada corte y cuánto te sale.',
      duckIntro: 'Los gringos se quedan mirando el magret. Vos guardate la grasa para las papas y después me contás. Acá tenés los cortes y sus precios.',
      chickenIntro: 'Che, si llevás el pollo entero, guardate la carcasa. Ese caldo es la yapa. Mirá cómo pedir cada corte y cuánto sale.',
      lambIntro: 'La fija para un guiso con cuerpo es el cogote. Queda entre nosotros, ¿eh? Para la parrilla, mirá los cortes y cuánto salen.'
    }
  };
  const config = {
    pork: {title: 'El Cerdo', intro: 'porkIntro', cuts: globalThis.BeefChartPork},
    duck: {title: 'El Pato', intro: 'duckIntro', cuts: globalThis.BeefChartDuck},
    chicken: {title: 'El Pollo', intro: 'chickenIntro', cuts: globalThis.BeefChartChicken},
    lamb: {title: 'El Cordero', intro: 'lambIntro', cuts: globalThis.BeefChartLamb}
  };
  const pageUrl = new URL(location.href);
  const requestedAnimal = pageUrl.searchParams.get('animal');
  const animal = Object.hasOwn(config, requestedAnimal) ? requestedAnimal : 'pork';
  const {title, intro, cuts = []} = config[animal];
  const diagram = globalThis.BeefChartAnimalMaps?.[animal];
  const find = id => document.getElementById(id);
  const text = key => words[language][key];
  const localized = value => value?.[language === 'es-AR' ? 'es' : 'en'];
  const svgNS = 'http://www.w3.org/2000/svg';
  const regionColors = ['#54827d', '#a19b90', '#c98671', '#778897', '#d29857', '#788178', '#aab9b2', '#9b6b69'];
  const markets = ['ar', 'us'];
  const validAmount = n => Number.isFinite(n) && n > 0;
  const byId = new Map(cuts.map(cut => [cut.id, cut]));
  const mapRegion = cut => diagram?.cuts[cut.id] ? cut.id : diagram?.related?.[cut.id];
  const colorByRegion = new Map(cuts.map((cut, index) => [cut.id, regionColors[index % regionColors.length]]));
  const pricedCuts = cuts.filter(cut => markets.some(market => validAmount(cut.prices?.[market]?.amount)));
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const cutSearch = find('animal-cut-search');
  const searchIndex = cuts.map(cut => ({cut, terms: normalize([
    cut.es, cut.en, ...(cut.aliases ?? []), cut.reference?.region?.es, cut.reference?.region?.en
  ].filter(Boolean).join(' '))}));
  let selected = byId.get(pageUrl.searchParams.get('cut')) || cuts[0];

  function html(tag, classes, value) {
    const node = document.createElement(tag);
    if (classes) node.className = classes;
    if (value) node.textContent = value;
    return node;
  }

  function svg(tag, attributes) {
    const node = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  function dateLabel(period) {
    const monthly = /^\d{4}-\d{2}$/.test(period);
    const date = new Date(`${monthly ? `${period}-01` : period}T12:00:00Z`);
    if (!Number.isFinite(date.getTime())) return period;
    return new Intl.DateTimeFormat(locale(), {
      month: 'short', year: 'numeric', ...(!monthly && {day: 'numeric'}), timeZone: 'UTC'
    }).format(date);
  }

  function marketDollars(quote, market) {
    if (!validAmount(quote?.amount)) return null;
    if (market === 'us') return quote.amount;
    return validAmount(quote.fx?.rate) ? quote.amount / quote.fx.rate / 2.2046226 : null;
  }

  const maxDollars = Math.max(1, ...cuts.flatMap(cut => markets.map(market => marketDollars(cut.prices?.[market], market) || 0)));
  const dollarLabel = value => `US$${formatNumber(value, {minimumFractionDigits: 2, maximumFractionDigits: 2})}/lb`;

  function sourceLink(label, href) {
    const link = html('a', '', label);
    if (typeof href === 'string' && /^https:\/\//i.test(href)) {
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    return link;
  }

  function renderQuote(quote, market, compact) {
    const panel = html(compact ? 'div' : 'article', compact ? '' : 'animal-market');
    panel.dataset.market = market;
    if (!compact) panel.append(html('h3', '', text(market)));
    if (!validAmount(quote?.amount)) {
      if (compact) {
        const dash = html('span', 'animal-equivalent', '—');
        dash.setAttribute('aria-hidden', 'true');
        panel.append(dash, html('span', 'sr-only', text('missing')));
      } else panel.append(html('span', 'animal-equivalent', text('missing')));
      return panel;
    }

    const estimate = quote.kind === 'estimate' ? '≈ ' : '';
    const native = market === 'ar' ? `${formatNumber(quote.amount, {maximumFractionDigits: 2})} ARS/kg` : dollarLabel(quote.amount);
    panel.append(html('strong', 'animal-amount', estimate + native));
    const dollars = marketDollars(quote, market);
    if (market === 'ar' && dollars !== null) panel.append(html('p', 'animal-equivalent', `≈ ${dollarLabel(dollars)}`));
    const basis = quote.window ? `${text('ads')} ${dateLabel(quote.window.start)} – ${dateLabel(quote.window.end)}` : dateLabel(quote.period);
    const status = quote.kind === 'estimate' || quote.kind === 'reference' ? ` · ${text(quote.kind)}` : '';
    const source = html('p', 'animal-source');
    source.append(sourceLink(quote.source, quote.url), ` · ${basis}${status}`);
    panel.append(source);

    if (compact && dollars !== null) {
      const bar = html('span', 'animal-bar');
      bar.dataset.market = market;
      bar.setAttribute('aria-hidden', 'true');
      const fill = html('span');
      fill.style.setProperty('--price-width', `${100 * dollars / maxDollars}%`);
      bar.append(fill);
      panel.append(bar);
    }

    if (!compact && (quote.detail || quote.fx || quote.window || quote.evidence?.length)) {
      const details = html('details', 'animal-evidence');
      details.append(html('summary', '', text('details')));
      if (quote.detail) details.append(html('p', '', localized(quote.detail)));
      if (quote.window) details.append(html('p', '', `${text('published')} · ${dateLabel(quote.period)}`));
      for (const {label, url} of quote.evidence || []) {
        const row = html('p');
        row.append(sourceLink(typeof label === 'string' ? label : localized(label), url));
        details.append(row);
      }
      if (quote.fx) {
        const fx = html('p');
        fx.append(`${text('fx')} · ${formatNumber(quote.fx.rate)} ARS/USD · ${dateLabel(quote.fx.date)} · `,
          sourceLink(quote.fx.source, quote.fx.url));
        details.append(fx);
      }
      panel.append(details);
    }
    if (!compact && quote.kind === 'observed') {
      const link = html('a', 'animal-history-link', text('history'));
      const url = atlasGuideUrl('compare');
      url.searchParams.set('cut', `${animal}:${selected.id}`);
      url.searchParams.set('market', market);
      url.hash = 'history';
      link.href = url.href;
      link.setAttribute('aria-label', `${text('history')} · ${localized(selected)} · ${text(market)}`);
      panel.append(link);
    }
    return panel;
  }

  function syncUrl() {
    const url = new URL(location.href);
    url.searchParams.set('animal', animal);
    url.searchParams.set('lang', language);
    if (selected) url.searchParams.set('cut', selected.id);
    try { history.replaceState(null, '', url); } catch { /* Local file views may restrict history. */ }
  }

  function renderSelection(announce = false) {
    if (!selected) return;
    const primary = localized(selected);
    const secondary = language === 'es-AR' ? selected.en : selected.es;
    find('animal-cut-name').textContent = primary;
    const otherName = find('animal-cut-other-name');
    otherName.textContent = primary === secondary ? '' : secondary;
    otherName.lang = language === 'es-AR' ? 'en' : 'es-AR';
    find('animal-cut-method').textContent = localized(selected.method);
    find('animal-cut-description').textContent = localized(selected.description);
    renderCutReference(selected.reference);
    find('animal-cut-prices').replaceChildren(...markets.map(market => renderQuote(selected.prices?.[market], market, false)));
    for (const control of document.querySelectorAll('[data-animal-cut]')) {
      control.setAttribute('aria-pressed', String(control.dataset.animalCut === selected.id));
      if (control.classList.contains('animal-map-region')) {
        control.dataset.related = String(control.dataset.animalCut !== selected.id && control.dataset.animalCut === mapRegion(selected));
      }
    }
    if (announce) find('animal-selection-status').textContent = primary;
  }

  function renderCutReference(reference) {
    const facts = find('animal-cut-reference');
    facts.replaceChildren();
    for (const key of ['region', 'buying', 'cooking']) {
      const value = localized(reference?.[key]);
      if (!value) continue;
      const fact = html('div');
      fact.append(html('dt', '', text(key)), html('dd', '', value));
      facts.append(fact);
    }
    const target = find('animal-cut-sources');
    target.replaceChildren();
    if (!reference?.sources?.length) return;
    const details = html('details');
    const links = html('ul');
    for (const {name, url} of reference.sources) {
      const item = html('li');
      item.append(sourceLink(typeof name === 'string' ? name : localized(name), url));
      links.append(item);
    }
    details.append(html('summary', '', text('sources')), links);
    target.append(details);
  }

  function select(cut, showDetails = false) {
    selected = cut;
    renderSelection(!showDetails);
    syncUrl();
    if (showDetails) find('animal-cut-name').focus();
  }

  function renderMap() {
    const drawing = diagram ? svg('svg', {viewBox: diagram.viewBox, role: 'group', 'aria-label': text('map')}) : null;
    if (drawing) drawing.append(svg('path', {d: diagram.silhouette, class: 'animal-map-outline', 'aria-hidden': 'true'}));
    const small = window.matchMedia('(max-width: 880px)');
    cuts.forEach(cut => {
      const path = diagram?.cuts[cut.id];
      if (!path) return;
      const shape = svg('path', {d: path, class: 'animal-map-region', role: 'button', tabindex: '0', 'aria-label': localized(cut), 'data-animal-cut': cut.id});
      shape.style.setProperty('--region-fill', colorByRegion.get(cut.id));
      shape.addEventListener('click', () => select(cut, small.matches));
      shape.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(cut, small.matches);
        }
      });
      drawing.append(shape);
    });
    if (drawing) {
      for (const d of diagram.accents || []) drawing.append(svg('path', {d, class: 'animal-map-decor', 'aria-hidden': 'true'}));
      find('animal-map').replaceChildren(drawing);
    } else find('animal-map').hidden = true;
  }

  function renderDirectory() {
    const tokens = normalize(cutSearch.value).split(' ').filter(Boolean);
    const matching = searchIndex.filter(({terms}) => tokens.every(token => terms.includes(token))).map(({cut}) => cut);
    const buttons = matching.map(cut => {
      const button = html('button', '', localized(cut));
      button.type = 'button';
      button.dataset.animalCut = cut.id;
      button.setAttribute('aria-pressed', String(selected?.id === cut.id));
      const color = colorByRegion.get(mapRegion(cut));
      if (color) {
        const dot = html('span', 'animal-cut-dot');
        dot.style.setProperty('--region-fill', color);
        dot.setAttribute('aria-hidden', 'true');
        button.prepend(dot);
      }
      button.addEventListener('click', () => select(cut, true));
      return button;
    });
    find('animal-cut-list').replaceChildren(...buttons);
    find('animal-cut-search-status').textContent = matching.length ? text('found')(matching.length) : text('noMatches');
  }

  function renderTable() {
    const rows = pricedCuts.map(cut => {
      const row = html('tr');
      const name = html('th');
      name.scope = 'row';
      const link = html('a', '', localized(cut));
      const url = atlasGuideUrl(animal);
      url.searchParams.set('cut', cut.id);
      url.hash = 'animal-cut';
      link.href = url;
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        select(cut, true);
      });
      name.append(link);
      row.append(name);
      for (const market of markets) {
        const cell = html('td');
        cell.append(renderQuote(cut.prices?.[market], market, true));
        row.append(cell);
      }
      return row;
    });
    const coverage = markets.map(market => pricedCuts.filter(cut => validAmount(cut.prices?.[market]?.amount)).length);
    find('animal-price-coverage').textContent = pricedCuts.length ? text('coverage')(pricedCuts.length, cuts.length, ...coverage) : text('emptyPrices');
    find('animal-price-rows').replaceChildren(...rows);
  }

  function render() {
    document.documentElement.lang = language;
    document.title = `${title} · Beef Chart`;
    find('animal-title').textContent = title;
    find('animal-intro').textContent = text(cuts.length ? intro : 'loadError');
    document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = text(node.dataset.copy); });
    document.querySelector('.species-links').setAttribute('aria-label', text('guides'));
    find('animal-language').setAttribute('aria-label', text('language'));
    syncAtlasGuideLinks(animal, '#animal-title');
    for (const button of document.querySelectorAll('[data-animal-language]')) {
      button.setAttribute('aria-pressed', String(button.dataset.animalLanguage === language));
    }
    document.querySelector('.animal-workspace').hidden = !cuts.length;
    find('animal-prices').hidden = !cuts.length;
    document.querySelector('.animal-jumps').hidden = !cuts.length;
    cutSearch.placeholder = text('searchHint');
    if (cuts.length) {
      renderMap();
      renderDirectory();
      renderSelection();
      renderTable();
    }
  }

  document.body.dataset.animal = animal;
  cutSearch.addEventListener('input', renderDirectory);
  cutSearch.addEventListener('keydown', event => {
    if (event.key !== 'Enter') return;
    const buttons = find('animal-cut-list').querySelectorAll('button');
    if (buttons.length === 1) {
      event.preventDefault();
      select(byId.get(buttons[0].dataset.animalCut), true);
    }
  });
  document.querySelectorAll('[data-animal-language]').forEach(button => {
    button.addEventListener('click', () => {
      language = button.dataset.animalLanguage;
      try { localStorage.setItem('beef-chart-language', language); } catch { /* File storage is optional. */ }
      syncUrl();
      render();
    });
  });
  const header = document.querySelector('.site-header');
  const updateOffset = () => document.documentElement.style.setProperty('--header-offset', `${header.offsetHeight + 12}px`);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateOffset).observe(header);
  else window.addEventListener('resize', updateOffset);
  updateOffset();
  render();
})();
