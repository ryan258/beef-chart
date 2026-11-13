(() => {
  const poundsPerKg = 2.2046226;
  const storageKey = 'beef-atlas-asado-basket-v1';

  globalThis.BeefAtlasCompareViews ??= {};
  globalThis.BeefAtlasCompareViews.basket = (root, api) => {
    const {data, text, animalName, cutName, cutUrl, priceLabel, quoteEvidence, el} = api;
    const cutsById = new Map(data.cuts.map(cut => [cut.id, cut]));
    const animals = [...new Set(data.cuts.map(cut => cut.animal))];
    const basket = new Map();
    let unit = text('lb', 'kg');
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.unit === 'lb' || saved?.unit === 'kg') unit = saved.unit;
      for (const [id, kg] of Object.entries(saved?.weights ?? {})) {
        if (cutsById.has(id) && validWeight(kg)) basket.set(id, kg);
      }
    } catch { /* The current page still keeps the basket in memory. */ }

    const markets = [
      {key: 'ar', currency: 'ARS', unit: 'kg', name: () => 'Argentina'},
      {key: 'us', currency: 'USD', unit: 'lb', name: () => text('United States', 'Estados Unidos')},
    ];
    const controls = el('form', 'compare-controls');
    const cutSelect = el('select');
    const unitSelect = el('select');
    const addWeight = weightInput(1);
    const addButton = el('button');
    const note = el('p', 'compare-note');
    const status = el('p', 'sr-only');
    const totals = el('dl', 'compare-metrics');
    const results = el('div', 'compare-results');
    const rows = new Map();
    addWeight.id = 'asado-add-weight';
    cutSelect.required = true;
    addButton.type = 'submit';
    status.setAttribute('role', 'status');
    results.tabIndex = 0;
    results.setAttribute('role', 'region');

    const [cutLabel, unitLabel, weightLabel] = [cutSelect, unitSelect, addWeight].map(control => {
      const label = el('label', 'compare-field');
      const caption = el('span');
      label.append(caption, control);
      controls.append(label);
      return caption;
    });
    controls.append(addButton);
    root.append(controls, status, note, totals, results);

    function validWeight(value) {
      return Number.isFinite(value) && value > 0;
    }

    function save() {
      try {
        localStorage.setItem(storageKey, JSON.stringify({unit, weights: Object.fromEntries(basket)}));
      } catch { /* Storage is optional. */ }
    }

    function weightInput(value) {
      const input = el('input', 'compare-basket-weight');
      input.type = 'number';
      input.inputMode = 'decimal';
      input.step = 'any';
      input.min = '0';
      input.required = true;
      input.value = String(value);
      return input;
    }

    function toKg(value) {
      return unit === 'lb' ? value / poundsPerKg : value;
    }

    function displayWeight(kg) {
      const value = unit === 'lb' ? kg * poundsPerKg : kg;
      return Number(value.toPrecision(8));
    }

    function checkWeight(input) {
      const valid = validWeight(toKg(Number(input.value)));
      input.setCustomValidity(valid ? '' : text('Enter a weight greater than zero.', 'Ingresá un peso mayor a cero.'));
      return valid;
    }

    function money(amount, currency) {
      const value = new Intl.NumberFormat(text('en-US', 'es-AR'), {
        minimumFractionDigits: currency === 'USD' ? 2 : 0,
        maximumFractionDigits: 2,
      }).format(amount);
      return currency === 'USD' ? `US$${value}` : `${value} ARS`;
    }

    function nativeQuote(cut, market) {
      const quote = cut.prices[market.key];
      return quote?.currency === market.currency && quote.unit === market.unit && validWeight(quote.amount) ? quote : null;
    }

    function updateTotals() {
      totals.replaceChildren();
      for (const market of markets) {
        let amount = 0;
        let count = 0;
        let estimated = false;
        let reference = false;
        for (const [id, kg] of basket) {
          const quote = nativeQuote(cutsById.get(id), market);
          const extended = quote ? quote.amount * (market.unit === 'lb' ? kg * poundsPerKg : kg) : null;
          const row = rows.get(id).quotes[market.key];
          const line = extended !== null && Number.isFinite(extended);
          row.textContent = line ? `${quote.kind === 'estimate' ? '≈ ' : ''}${money(extended, market.currency)}` : text('Price unavailable', 'Sin precio');
          if (!line) continue;
          amount += extended;
          count += 1;
          estimated ||= quote.kind === 'estimate';
          reference ||= quote.kind === 'reference';
        }
        const metric = el('div', 'compare-metric');
        const label = count === basket.size ? market.name() : `${market.name()} · ${text('Subtotal', 'Subtotal')}`;
        const value = count && Number.isFinite(amount) ? `${estimated ? '≈ ' : ''}${money(amount, market.currency)}` : text('Price unavailable', 'Sin precio');
        metric.append(el('dt', null, label), el('dd', null, value));
        const details = [];
        if (count < basket.size) details.push(text(`${count} of ${basket.size} cuts priced`, `${count} de ${basket.size} cortes con precio`));
        if (estimated) details.push(text('Includes estimates', 'Incluye estimaciones'));
        if (reference) details.push(text('Includes reference prices', 'Incluye precios de referencia'));
        if (details.length) metric.append(el('dd', 'compare-basket-total-detail', details.join(' · ')));
        totals.append(metric);
      }
    }

    function renderBasket() {
      note.hidden = basket.size > 0;
      note.textContent = text('Choose a cut and a weight to start your asado basket.', 'Elegí un corte y un peso para empezar tu compra para el asado.');
      totals.hidden = results.hidden = basket.size === 0;
      rows.clear();
      results.replaceChildren();
      if (!basket.size) return;

      const table = el('table', 'compare-table');
      const head = el('thead');
      const headers = el('tr');
      for (const name of [text('Cut', 'Corte'), `${text('Weight', 'Peso')} (${unit})`, ...markets.map(market => market.name())]) {
        const column = el('th', null, name);
        column.scope = 'col';
        headers.append(column);
      }
      head.append(headers);
      const body = el('tbody');

      for (const [id, kg] of basket) {
        const cut = cutsById.get(id);
        const name = cutName(cut);
        const row = el('tr');
        const heading = el('th');
        heading.scope = 'row';
        const link = el('a', 'compare-cut-link', name);
        link.href = cutUrl(cut);
        heading.append(link);
        const quantity = el('td');
        const field = el('div', 'compare-basket-quantity');
        const input = weightInput(displayWeight(kg));
        input.setAttribute('aria-label', text(`${name} weight (${unit})`, `Peso de ${name} (${unit})`));
        input.addEventListener('input', () => {
          if (!checkWeight(input)) return;
          basket.set(id, toKg(Number(input.value)));
          save();
          updateTotals();
        });
        input.addEventListener('change', () => {
          if (checkWeight(input)) {
            status.textContent = text(`Updated ${name}.`, `Actualizaste ${name}.`);
            return;
          }
          input.value = String(displayWeight(basket.get(id)));
          input.setCustomValidity('');
          status.textContent = text(`Weight kept for ${name}. Enter a value greater than zero.`, `Se conservó el peso de ${name}. Ingresá un valor mayor a cero.`);
        });
        const remove = el('button', null, text('Remove', 'Quitar'));
        remove.type = 'button';
        remove.setAttribute('aria-label', text(`Remove ${name}`, `Quitar ${name}`));
        remove.addEventListener('click', () => {
          const position = [...basket.keys()].indexOf(id);
          basket.delete(id);
          save();
          renderBasket();
          const next = [...rows.values()][Math.min(position, rows.size - 1)];
          (next?.remove ?? cutSelect).focus();
          status.textContent = text(`Removed ${name}.`, `Quitaste ${name}.`);
        });
        field.append(input, remove);
        quantity.append(field);
        row.append(heading, quantity);
        const quotes = {};
        for (const market of markets) {
          const cell = el('td');
          const quote = nativeQuote(cut, market);
          quotes[market.key] = el('strong');
          cell.append(quotes[market.key]);
          if (quote) cell.append(el('div', 'compare-evidence', priceLabel(quote)), quoteEvidence(quote));
          row.append(cell);
        }
        rows.set(id, {quotes, remove});
        body.append(row);
      }
      table.append(head, body);
      results.append(table);
      updateTotals();
    }

    function setWeightLabel() {
      weightLabel.textContent = `${text('Weight to add', 'Peso para agregar')} (${unit})`;
    }

    unitSelect.addEventListener('change', () => {
      const kg = toKg(Number(addWeight.value));
      unit = unitSelect.value;
      if (validWeight(kg)) addWeight.value = String(displayWeight(kg));
      setWeightLabel();
      save();
      renderBasket();
    });
    addWeight.addEventListener('input', () => checkWeight(addWeight));
    controls.addEventListener('submit', event => {
      event.preventDefault();
      const cut = cutsById.get(cutSelect.value);
      if (!cut) return;
      if (!checkWeight(addWeight)) {
        addWeight.reportValidity();
        return;
      }
      const kg = (basket.get(cut.id) ?? 0) + toKg(Number(addWeight.value));
      if (!validWeight(kg)) return;
      basket.set(cut.id, kg);
      save();
      renderBasket();
      status.textContent = text(`Added ${cutName(cut)}.`, `Agregaste ${cutName(cut)}.`);
    });

    return () => {
      const selected = cutSelect.value;
      cutLabel.textContent = text('Cut', 'Corte');
      unitLabel.textContent = text('Weight unit', 'Unidad de peso');
      setWeightLabel();
      if (addWeight.value) checkWeight(addWeight);
      addButton.textContent = text('Add to basket', 'Agregar a la compra');
      results.setAttribute('aria-label', text('Basket prices by cut', 'Precios de la compra por corte'));
      const placeholder = el('option', null, text('Choose a cut', 'Elegí un corte'));
      placeholder.value = '';
      cutSelect.replaceChildren(placeholder);
      for (const animal of animals) {
        const group = el('optgroup');
        group.label = animalName(animal);
        for (const cut of data.cuts.filter(item => item.animal === animal)) {
          const option = el('option', null, cutName(cut));
          option.value = cut.id;
          group.append(option);
        }
        cutSelect.append(group);
      }
      cutSelect.value = selected || '';
      unitSelect.replaceChildren(...[['kg', text('Kilograms (kg)', 'Kilos (kg)')], ['lb', text('Pounds (lb)', 'Libras (lb)')]].map(([key, label]) => {
        const option = el('option', null, label);
        option.value = key;
        return option;
      }));
      unitSelect.value = unit;
      renderBasket();
    };
  };
})();
