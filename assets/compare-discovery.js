(() => {
  const views = globalThis.BeefAtlasCompareViews ??= {};
  const markets = {
    ar: {name: ['Argentina', 'Argentina'], currency: 'ARS', unit: 'kg'},
    us: {name: ['United States', 'Estados Unidos'], currency: 'USD', unit: 'lb'},
  };

  function localQuote(cut, market) {
    const quote = cut?.prices?.[market];
    const {currency, unit} = markets[market];
    return quote?.currency === currency && quote.unit === unit &&
      Number.isFinite(quote.amount) && quote.amount > 0 ? quote : null;
  }

  function field(el, tag) {
    const label = el('label', 'compare-field');
    const caption = el('span');
    const control = el(tag);
    label.append(caption, control);
    return {label, caption, control};
  }

  function options(el, select, choices, selected) {
    select.replaceChildren(...choices.map(([key, label]) => {
      const option = el('option', null, label);
      option.value = key;
      return option;
    }));
    select.value = selected;
  }

  function tableWithHeaders(el, headings) {
    const table = el('table', 'compare-table');
    const head = el('thead');
    const row = el('tr');
    for (const heading of headings) {
      const cell = el('th', null, heading);
      cell.scope = 'col';
      row.append(cell);
    }
    head.append(row);
    const body = el('tbody');
    table.append(head, body);
    return {table, body};
  }

  function cutCell(api, cut) {
    const cell = api.el('th');
    cell.scope = 'row';
    const link = api.el('a', 'compare-cut-link', api.cutName(cut));
    link.href = api.cutUrl(cut);
    cell.append(link);
    return cell;
  }

  function resultStatus(el) {
    const status = el('p', 'compare-note');
    status.setAttribute('role', 'status');
    return status;
  }

  views.ladder = (root, api) => {
    const {data, text, animalName, cutName, priceLabel, quoteEvidence, el} = api;
    const animals = [...new Set(data.cuts.map(cut => cut.animal))];
    const references = new Map();
    let animal = animals.includes('beef') ? 'beef' : animals[0];
    let sortMarket = '';
    const controls = el('div', 'compare-controls');
    const animalField = field(el, 'select');
    const referenceField = field(el, 'select');
    const sortField = field(el, 'select');
    controls.append(animalField.label, referenceField.label, sortField.label);
    const status = resultStatus(el);
    const note = el('p', 'compare-note');
    const results = el('div', 'compare-results');
    root.append(controls, status, note, results);

    animalField.control.addEventListener('change', () => {
      animal = animalField.control.value;
      render();
    });
    referenceField.control.addEventListener('change', () => {
      references.set(animal, referenceField.control.value);
      render();
    });
    sortField.control.addEventListener('change', () => {
      sortMarket = sortField.control.value;
      render();
    });

    function render() {
      const cuts = data.cuts.filter(cut => cut.animal === animal);
      const preferred = references.get(animal) ?? {beef: 'beef:bife-ancho', pork: 'pork:carre'}[animal] ?? null;
      const reference = cuts.find(cut => cut.id === preferred) ??
        cuts.find(cut => localQuote(cut, 'ar') && localQuote(cut, 'us')) ?? cuts[0];
      animalField.caption.textContent = text('Animal', 'Animal');
      referenceField.caption.textContent = text('Reference cut', 'Corte de referencia');
      sortField.caption.textContent = text('Sort by', 'Ordená por');
      animalField.control.disabled = !animals.length;
      referenceField.control.disabled = !reference;
      sortField.control.disabled = !reference;
      options(el, animalField.control, animals.map(key => [key, animalName(key)]), animal);
      options(el, referenceField.control, cuts.map(cut => [cut.id, cutName(cut)]), reference?.id);
      options(el, sortField.control, [
        ['', text('Guide order', 'Orden de la guía')],
        ['ar', text('Argentina · lowest price', 'Argentina · menor precio')],
        ['us', text('United States · lowest price', 'Estados Unidos · menor precio')],
      ], sortMarket);
      results.replaceChildren();
      if (!reference) {
        status.textContent = text('No cuts available.', 'No hay cortes disponibles.');
        note.textContent = '';
        return;
      }

      const marketKeys = Object.keys(markets);
      const baselines = Object.fromEntries(marketKeys.map(market => [market, localQuote(reference, market)]));
      const missing = marketKeys.filter(market => !baselines[market]).map(market => text(...markets[market].name));
      const referenceName = cutName(reference);
      status.textContent = missing.length
        ? text(`${referenceName} has no reference quote for ${missing.join(' / ')}.`, `No hay precio de referencia para ${referenceName} en ${missing.join(' / ')}.`)
        : text(`${referenceName} is the reference (1×) in both markets.`, `${referenceName} es la referencia (1×) en los dos mercados.`);
      note.textContent = text(
        'Each ratio uses the price of the reference cut in the same market. Product forms, sources, and dates vary.',
        'Cada relación usa el precio del corte de referencia en el mismo mercado. La presentación, la fuente y la fecha pueden variar.'
      );

      const others = cuts.filter(cut => cut !== reference);
      if (sortMarket) {
        const sortAmount = cut => localQuote(cut, sortMarket)?.amount ?? Number.MAX_VALUE;
        others.sort((a, b) => sortAmount(a) - sortAmount(b));
      }
      const rows = [reference, ...others].map(cut => ({
        cut,
        prices: marketKeys.map(market => {
          const quote = localQuote(cut, market);
          const baseline = baselines[market];
          const ratio = quote && baseline ? quote.amount / baseline.amount : null;
          const estimated = quote?.kind === 'estimate' || baseline?.kind === 'estimate';
          return {quote, ratio, estimated, market};
        }),
      }));
      const maxRatio = rows.reduce((max, {prices}) => Math.max(max, ...prices.map(({ratio}) => ratio ?? 0)), 1);
      const format = new Intl.NumberFormat(text('en-US', 'es-AR'), {maximumFractionDigits: 2});
      const {table, body} = tableWithHeaders(el, [text('Cut', 'Corte'), ...marketKeys.map(market => text(...markets[market].name))]);
      for (const {cut, prices} of rows) {
        const row = el('tr');
        row.append(cutCell(api, cut));
        for (const {quote, ratio, estimated, market} of prices) {
          const cell = el('td', `compare-market-${market}`);
          if (!quote) {
            cell.textContent = text('Price unavailable', 'Sin precio');
          } else {
            if (ratio !== null) {
              const ratioLabel = ratio < 0.01 ? `<${format.format(0.01)}` : format.format(ratio);
              cell.append(el('strong', null, `${estimated ? '≈ ' : ''}${ratioLabel}×`), ` · ${priceLabel(quote)}`);
              const bar = el('span', 'compare-bar');
              bar.setAttribute('aria-hidden', 'true');
              const fill = el('span', 'compare-bar-fill');
              fill.style.width = `${100 * ratio / maxRatio}%`;
              bar.append(fill);
              cell.append(bar);
            } else {
              cell.append(priceLabel(quote));
            }
            cell.append(quoteEvidence(quote));
          }
          row.append(cell);
        }
        body.append(row);
      }
      results.append(table);
    }

    return render;
  };

  views.shortlist = (root, api) => {
    const {data, text, animalName, methodName, cutName, priceLabel, quoteEvidence, el} = api;
    const methods = [...new Set(data.cuts.flatMap(cut => cut.methods ?? []))];
    const ceilings = {ar: '', us: ''};
    let market = 'ar';
    let method = '';
    const controls = el('div', 'compare-controls');
    const marketField = field(el, 'select');
    const methodField = field(el, 'select');
    const ceilingField = field(el, 'input');
    ceilingField.control.type = 'number';
    ceilingField.control.inputMode = 'decimal';
    ceilingField.control.min = '0';
    ceilingField.control.step = 'any';
    controls.append(marketField.label, methodField.label, ceilingField.label);
    const status = resultStatus(el);
    const note = el('p', 'compare-note');
    const results = el('div', 'compare-results');
    root.append(controls, status, note, results);

    marketField.control.addEventListener('change', () => {
      market = marketField.control.value;
      ceilingField.control.value = ceilings[market];
      render();
    });
    methodField.control.addEventListener('change', () => {
      method = methodField.control.value;
      renderResults();
    });
    ceilingField.control.addEventListener('input', () => {
      ceilings[market] = ceilingField.control.value;
      renderResults();
    });

    function renderResults() {
      const raw = ceilingField.control.value;
      const ceiling = raw === '' ? Infinity : Number(raw);
      const invalid = ceilingField.control.validity.badInput || Number.isNaN(ceiling) || ceiling < 0;
      ceilingField.control.setAttribute('aria-invalid', String(invalid));
      results.replaceChildren();
      if (invalid) {
        status.textContent = text('Enter a price of zero or more, or clear the limit.', 'Ingresá un precio de cero o más, o borrá el límite.');
        return;
      }
      const locale = text('en-US', 'es-AR');
      const rows = data.cuts
        .filter(cut => !method || cut.methods?.includes(method))
        .map(cut => ({cut, quote: localQuote(cut, market)}))
        .filter(({quote}) => quote && quote.amount <= ceiling)
        .sort((a, b) => a.quote.amount - b.quote.amount || cutName(a.cut).localeCompare(cutName(b.cut), locale));
      if (!rows.length) {
        status.textContent = text('No saved prices match these filters.', 'No hay precios guardados que coincidan con esos filtros.');
        return;
      }
      status.textContent = rows.length === 1
        ? text('1 matching cut.', '1 corte coincide.')
        : text(`${rows.length} matching cuts, lowest price first.`, `${rows.length} cortes, del menor precio al mayor.`);
      const {table, body} = tableWithHeaders(el, [
        text('Cut', 'Corte'), text('Price', 'Precio'), text('Observation', 'Observación'),
      ]);
      for (const {cut, quote} of rows) {
        const row = el('tr');
        const cutHeader = cutCell(api, cut);
        const matchingMethods = method ? [method] : cut.methods ?? [];
        const metadata = [animalName(cut.animal), ...matchingMethods.map(methodName)];
        cutHeader.append(el('div', 'compare-evidence', metadata.join(' · ')));
        const evidence = el('td');
        evidence.append(quoteEvidence(quote));
        row.append(cutHeader, el('td', null, priceLabel(quote)), evidence);
        body.append(row);
      }
      results.append(table);
    }

    function render() {
      marketField.caption.textContent = text('Market', 'Mercado');
      methodField.caption.textContent = text('Cooking method', 'Tipo de cocción');
      const {currency, unit} = markets[market];
      ceilingField.caption.textContent = text(`Price ceiling (${currency}/${unit})`, `Precio máximo (${currency}/${unit})`);
      ceilingField.control.placeholder = text('No limit', 'Sin límite');
      options(el, marketField.control, Object.entries(markets).map(([key, {name}]) => [key, text(...name)]), market);
      options(el, methodField.control, [['', text('Any method', 'Cualquier método')], ...methods.map(key => [key, methodName(key)])], method);
      note.textContent = text(
        'Prices are per purchased weight. Open Price details to check the form, trim, and package behind each quote.',
        'Los precios se calculan por peso de compra. Abrí Detalles del precio para ver la presentación, el recorte y el envase de cada precio.'
      );
      renderResults();
    }

    return render;
  };
})();
