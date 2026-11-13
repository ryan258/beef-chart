const formatSelect = document.getElementById('format');
const localeSelect = document.getElementById('locale');
const guideSelect = document.getElementById('guide');
const artboard = document.getElementById('artboard');
const preview = document.getElementById('preview');
const art = document.getElementById('art');
const logo = document.getElementById('logo');
const species = document.getElementById('species');
const printButton = document.getElementById('print');
const download = document.getElementById('download');
const fields = ['kicker', 'title', 'body', 'footer'];
const drafts = new Map();
const params = new URLSearchParams(location.search);
const exporting = params.get('render') === '1';
const pageStyle = document.head.appendChild(document.createElement('style'));

function resizePreview() {
  const [width, height] = formats[formatSelect.value].size;
  const scale = exporting ? 1 : Math.min(1, preview.clientWidth / width);
  preview.style.height = `${height * scale}px`;
  artboard.style.setProperty('--scale', scale);
}

function updateCopy() {
  for (const field of fields) {
    const input = document.getElementById(field);
    artboard.querySelector(`[data-field="${field}"]`).textContent = input.value;
  }
  checkFit();
}

function checkFit() {
  const frame = artboard.getBoundingClientRect();
  const overflows = [...artboard.querySelectorAll('.message, .footer-copy')].some(part => {
    const bounds = part.getBoundingClientRect();
    return bounds.bottom > frame.bottom + 1 || part.scrollWidth > part.clientWidth + 1;
  });
  document.getElementById('fit-warning').hidden = !overflows;
  printButton.disabled = overflows;
}

function draftKey() {
  const format = formatSelect.value;
  return [format, localeSelect.value, format === 'spotlight' ? guideSelect.value : ''].join('/');
}

function loadTemplate() {
  const format = formatSelect.value;
  const locale = localeSelect.value;
  const { size, art: image, alt, copy, paper } = formats[format];
  const spotlight = format === 'spotlight';
  const guide = guideSelect.value;
  const [guideName, enLabel, esLabel, enDescription, esDescription] = guideSpotlights[guide];
  const isEnglish = locale === 'en';
  document.getElementById('guide-picker').hidden = !spotlight;
  artboard.className = `artboard format-${paper ? 'print' : format}`;
  artboard.lang = isEnglish ? 'en-US' : 'es-AR';
  artboard.style.setProperty('--species-ink', `var(--bc-${guide})`);
  artboard.style.width = `${size[0]}px`;
  artboard.style.height = `${size[1]}px`;
  art.src = spotlight ? `../glyphs/${guide}.svg` : `../art/${image}`;
  art.alt = spotlight ? '' : alt[isEnglish ? 0 : 1];
  logo.src = `../logos/beef-chart-horizontal${format === 'story' ? '-reverse' : ''}.svg`;
  species.hidden = !paper;
  species.setAttribute('aria-label', isEnglish ? 'Animal guides' : 'Guías por animal');
  printButton.hidden = !paper;
  download.href = `../exports/${format}${spotlight ? `-${guide}` : ''}-${locale}.${paper ? 'pdf' : 'png'}`;
  pageStyle.textContent = paper ? `@page { size: ${paper}; margin: 0; }` : '';
  const defaults = spotlight
    ? [isEnglish ? enLabel : esLabel, guideName, isEnglish ? enDescription : esDescription, launchCopy[locale][0]]
    : copy[locale];
  const text = drafts.get(draftKey()) || defaults;
  const headline = artboard.querySelector('[data-field="title"]');
  if (spotlight) headline.lang = 'es-AR';
  else headline.removeAttribute('lang');
  fields.forEach((field, index) => { document.getElementById(field).value = text[index]; });
  resizePreview();
  updateCopy();
}

if (Object.hasOwn(formats, params.get('format'))) formatSelect.value = params.get('format');
if (['en', 'es-ar'].includes(params.get('lang'))) localeSelect.value = params.get('lang');
if (Object.hasOwn(guideSpotlights, params.get('guide'))) guideSelect.value = params.get('guide');
document.body.classList.toggle('exporting', exporting);

formatSelect.addEventListener('change', loadTemplate);
localeSelect.addEventListener('change', loadTemplate);
guideSelect.addEventListener('change', loadTemplate);
fields.forEach(field => document.getElementById(field).addEventListener('input', () => {
  drafts.set(draftKey(), fields.map(id => document.getElementById(id).value));
  updateCopy();
}));
document.getElementById('reset').addEventListener('click', () => {
  drafts.delete(draftKey());
  loadTemplate();
});
printButton.addEventListener('click', () => window.print());
window.addEventListener('resize', resizePreview);
loadTemplate();
document.fonts.ready.then(checkFit);
