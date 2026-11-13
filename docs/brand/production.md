# Beef Chart production standards

Use [the visual brandbook](index.html) to choose the visual treatment and the [asset reference](asset-reference.md) for exact logo and glyph sizing. Keep the atlas’s cut, locale, market, and evidence semantics intact when adopting this identity.

## Digital product

| Element | Specification | Check |
| --- | --- | --- |
| Masthead | Horizontal mark and localized descriptor. Below the minimum logo width, use the symbol with a visible Beef Chart name and descriptor. | Keep the guide title distinct from the masthead. Preserve the deep-link route and selected locale. |
| Guide navigation | Glyph, endorsed Spanish guide name, optional localized species gloss. Use the guide hue as a supporting accent. | Name the current guide in text and expose the state programmatically. Preserve language switch context. |
| Search | Visible label, example in the current locale, query support for both vocabularies, and a clear results state. | Verify accents, aliases, keyboard selection, and that a direct cut URL can reopen the intended entry. |
| Maps | Use the product schematic, adjacent legend, labels on focus and activation, and the full cut directory as a text path. | Keep overlap hatching and labels visible. Test map, directory, and cut detail together. |
| Cut details | Local name, market reference, qualification, buying or prep action, and any source-qualified price evidence. | Preserve bone, trim, location, and form distinctions. Make copy and link feedback visible and programmatic. |
| Price and comparison | Set tabular figures in DM Sans where supported. Show date range, geography, source, native unit, and evidence status. Label any conversion with its basis. | Verify at least one observed, retained, estimated, missing, or withheld case wherever each state can occur. Identify data series by text and shape or pattern as well as hue. |
| Contrast and focus | Ink and Muted are preferred on Paper or Stock for text and essential boundaries. River Blue works for links and focus on light surfaces. Use Paper focus on Ink. | Minimum 4.5:1 for ordinary text and 3:1 for required non-text graphics. Run a separate check when adding a surface or accent. |
| Input and reflow | Prefer a 44 CSS px tap area, visible focus, logical reading order, and controls usable without hover. Offer a text path and preserve browser zoom. | Check 320 CSS px width and 200% text sizing. Exercise keyboard, reduced motion, forced colors, and the actual screen readers and devices in scope. |

The five guides and price tools load [the shared production brand styles](../../assets/atlas-brand.css), based on the [brandbook tokens](assets/tokens.css). The site uses local copies of the approved mark, glyphs, and licensed fonts. Species accents identify guides. Map layers, market labels, and price evidence keep their own encodings. The source for the accessibility criteria is [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## Campaign production

| Export | Size | Use | Composition |
| --- | --- | --- | --- |
| `share-*.png` | 1200 × 630 | Website metadata and link shares | One headline and a counter image. Test the thumbnail crop on the chosen service. |
| `square-*.png` | 1080 × 1080 | General social launch | Introductory brand message with an atlas detail. Repeat the message in the caption. |
| `cut-card-*.png` | 1080 × 1350 | One cut and one action | Colita/tri-tip example. Pair the card with the appropriate localized deep link and alt text. |
| `story-*.png` | 1080 × 1920 | Vertical story | Kitchen photo supports a general atlas introduction. Add the live link in the placement. Keep words and interactive elements clear of interface overlays. |
| `banner-*.png` | 1200 × 480 | Email or newsletter header | Atlas image on a solid headline field. Repeat essential text in HTML and supply a live text link. |
| `spotlight-*.png` | 1080 × 1080 | Guide introductions and series covers | Species glyph, endorsed guide name, local species label and a short lookup promise. Link to the selected guide. |
| `letter-*.pdf` | 8.5 × 11 in | One-sheet for a U.S. counter, educator, or media packet | Print at actual size. Use a visible destination beside a QR code when the final URL is available. |
| `a4-*.pdf` | 210 × 297 mm | One-sheet for Argentina or international use | Same story with A4 margins. Review a printer proof before wider distribution. |
| `mood-*.png` | 1152 px wide | Creative review and art direction | Field guide, counter, and kitchen boards. Each includes a use case and palette. |

Files use `en` and `es-ar` suffixes. The HTML renders use the language attributes `en-US` and `es-AR`. Target the caption and click destination to the same locale. Platform overlay and cropping behavior depend on placement, so preview the uploaded image when preparing a release.

## Print and fonts

The one-sheets are RGB, with white margins and no bleed, designed for office and countertop proofs. Use the supplied one-color vectors for single-ink or low-cost production. For commercial printing, ask the printer for its ICC profile, trim, bleed and PDF requirements. Convert with that profile and confirm a physical proof before ordering. Use 300 ppi at placed size for raster assets when the printer calls for it, and inspect small labels and thin rules at the actual size.

Digital and campaign fonts are included for offline use. Cormorant Garamond supplies display headings. DM Sans supplies body and controls. The masters are distributed with the [Cormorant Garamond OFL](assets/fonts/Cormorant-Garamond-OFL.txt) and the [DM Sans OFL](assets/fonts/OFL-DM-Sans.txt). Keep license files with font distributions and use the outlined wordmarks from the vector kit.

## Re-export

1. Open the [campaign template viewer](assets/templates/index.html), select a format and locale, and open **Edit preview copy**. The preview edits are temporary. For a custom print sheet, choose **Print this one-sheet** and save a PDF.
2. To keep a change or create new PNGs, edit [copy.js](assets/templates/copy.js) and preserve one decision per card. Use the supplied caption bank or write a matching caption. Check the preview before exporting.
3. Run the following with Node and a local Playwright/Chromium installation. If Playwright is outside Node’s usual module search, set `BEEF_BRAND_PLAYWRIGHT` to its directory. If using an existing Chrome binary, set `BEEF_BRAND_BROWSER` to that executable. The exporter uses local files and replaces the package exports.

```sh
node docs/brand/tools/export.cjs
```

Review any new files at actual size, in a small thumbnail, and in the final placement. Keep one resume note with the locale, exact art file, copy, alt text, verified destination, and the next action. See the [marketing playbook](marketing.md) for the first campaign.

## Public review

Use the project’s selected release build to check localized routes, product and press names, and the source behind each concrete claim. Replace the media credit, contact, and URL tokens in the [press kit](press-kit.md). Check the [artwork register](artwork.md) before distributing any files. A published rollout, formal naming clearance, professional anatomy review, human accessibility acceptance, and a physical print proof each require their own evidence.
