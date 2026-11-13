// Run with a local Playwright installation. No network access is used.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.BEEF_BRAND_PLAYWRIGHT || 'playwright');

const brand = path.resolve(__dirname, '..');
const exportsDir = path.join(brand, 'assets', 'exports');
const template = pathToFileURL(path.join(brand, 'assets', 'templates', 'index.html'));
const book = pathToFileURL(path.join(brand, 'index.html'));
const sizes = {
  share: [1200, 630], square: [1080, 1080], 'cut-card': [1080, 1350],
  story: [1080, 1920], banner: [1200, 480], letter: [816, 1056], a4: [794, 1123]
};
const variants = Object.entries(sizes).map(([format, size]) => ({ format, size }));
for (const guide of ['beef', 'pork', 'duck', 'chicken', 'lamb']) {
  variants.push({ format: 'spotlight', size: [1080, 1080], guide });
}

async function load(page, url) {
  const errors = [];
  const record = error => errors.push(String(error));
  page.on('pageerror', record);
  try {
    await page.goto(url.href);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(image => image.decode()));
    });
    assert.deepEqual(errors, [], url.href);
  } finally {
    page.off('pageerror', record);
  }
}

async function main() {
  const browser = await chromium.launch(process.env.BEEF_BRAND_BROWSER
    ? { executablePath: process.env.BEEF_BRAND_BROWSER } : {});
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    for (const { format, size: [width, height], guide } of variants) {
      for (const lang of ['en', 'es-ar']) {
        await page.setViewportSize({ width, height });
        template.search = new URLSearchParams({ format, lang, render: '1' });
        if (guide) template.searchParams.set('guide', guide);
        await load(page, template);
        const artboard = page.locator('#artboard');
        const { width: actualWidth, height: actualHeight } = await artboard.boundingBox();
        assert.equal(actualWidth, width);
        assert.equal(actualHeight, height);
        const fits = await artboard.evaluate(el => [...el.querySelectorAll('.message, .footer-copy')].every(part => {
          const bounds = part.getBoundingClientRect();
          const frame = el.getBoundingClientRect();
          return bounds.bottom <= frame.bottom && bounds.right <= frame.right
            && part.scrollWidth <= Math.ceil(bounds.width);
        }));
        assert(fits, `Template content overflow: ${format} ${lang}`);
        const name = path.join(exportsDir, `${format}${guide ? `-${guide}` : ''}-${lang}`);
        if (format === 'letter' || format === 'a4') {
          await page.pdf({ path: `${name}.pdf`, printBackground: true, preferCSSPageSize: true, tagged: true });
        } else {
          await artboard.screenshot({ path: `${name}.png` });
        }
      }
    }
    await page.setViewportSize({ width: 1200, height: 900 });
    await load(page, book);
    for (const board of ['atlas', 'counter', 'kitchen']) {
      await page.locator(`#board-${board}`).screenshot({ path: path.join(exportsDir, `mood-${board}.png`) });
    }
    await page.pdf({ path: path.join(brand, 'Beef Chart Brand Standards.pdf'), printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
