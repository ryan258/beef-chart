# Logo and glyph usage

![Logo variants and glyph specimen](assets/logos/identity-proof.webp)

The Beef Chart signature pairs a folded atlas mark with original serif lettering. The fold and locator describe the act of looking up a cut across the two market guides. The full signature always reads **Beef Chart** in English and Spanish. Pair it with Cormorant Garamond headings and DM Sans for labels, copy, and controls. Use the outlined master wherever the signature appears.

## Choose a logo

| Asset | Recommended placement | Minimum artboard width |
| --- | --- | --- |
| [Horizontal](assets/logos/beef-chart-horizontal.svg) · [PNG](assets/logos/beef-chart-horizontal.png) · [vector PDF](assets/logos/beef-chart-horizontal.pdf) | Site header, slide footer, partner strip, landscape field card | 160 CSS px / 44 mm |
| [Stacked](assets/logos/beef-chart-stacked.svg) · [PNG](assets/logos/beef-chart-stacked.png) · [vector PDF](assets/logos/beef-chart-stacked.pdf) | Covers, centered columns, portrait handouts | 144 CSS px / 40 mm |
| [Atlas mark](assets/logos/beef-chart-mark.svg) · [PNG](assets/logos/beef-chart-mark.png) | Compact brand sign-off with Beef Chart named nearby | 32 CSS px / 10 mm |
| [Avatar](assets/logos/beef-chart-avatar.svg) · [512 px PNG](assets/logos/beef-chart-avatar.png) | Social profile and account image. Center-crop the square into a circle when required. | Upload at full size |
| [Favicon](assets/logos/beef-chart-favicon.svg) · [ICO](assets/logos/beef-chart-favicon.ico) · [32 px PNG](assets/logos/beef-chart-favicon.png) | Browser tab. ICO contains 16 and 32 px frames. | 16 CSS px |

The horizontal and stacked artboards are 342 × 64 and 304 × 128 units. Keep clear space around the visible silhouette equal to one quarter of the 36-unit letter height, including the area around the folded-map mark. Allow six units of surrounding clearance for the standalone 48-unit mark. Preserve the aspect ratio and use a quiet solid field when placing the signature over photography.

| Surface | Files | How to use |
| --- | --- | --- |
| Paper `#F5EFDF` or clean white | Full-color masters above | Ink `#1B2923` lettering and outline with oxide `#9E3F2E` locator |
| Light stock, one brand ink | [Horizontal](assets/logos/beef-chart-horizontal-ink.svg) · [Stacked](assets/logos/beef-chart-stacked-ink.svg) · [Mark](assets/logos/beef-chart-mark-ink.svg) | Match the single ink to the application |
| Ink, blue, or another dark field | [Horizontal](assets/logos/beef-chart-horizontal-reverse.svg) · [Stacked](assets/logos/beef-chart-stacked-reverse.svg) · [Mark](assets/logos/beef-chart-mark-reverse.svg) | Use the paper-color reverse and check contrast on the actual field |
| One black process plate | [Horizontal PDF](assets/logos/beef-chart-horizontal-black.pdf) · [Stacked PDF](assets/logos/beef-chart-stacked-black.pdf) · [Mark PDF](assets/logos/beef-chart-mark-black.pdf) | Send the vector artwork with C0 M0 Y0 K100. Matching SVG and PNG files carry the `-black` suffix. |

Use SVG for responsive screens and editable layouts, transparent PNG for tools that require a bitmap, and vector PDF for print placement. The color PDFs carry RGB artwork. Confirm stock, color conversion, and legibility with a printer’s proof before production. Lead with the full signature when introducing the atlas. Pair the avatar or emblem with the project name in nearby profile or page text.

For a brand link, set the link name to `Beef Chart` or `Beef Chart home` in English and `Inicio de Beef Chart` in Spanish. If the image is the link’s only content, put that label on the image’s `alt`. If the adjacent text already names the same link, use `alt=""`.

## Choose a species glyph

Each 24 × 24 SVG uses a 1.65-unit stroke with rounded caps and joins. Use a 24 px glyph for guide cards and navigation, a 32–48 px glyph for a category cover, and a 6 mm minimum for print. Pair the silhouette with the localized name in navigation, chart keys, and comparison cards. The guide colors mark editorial categories. Label anatomy, market, and evidence states independently.

| Glyph | English name | Nombre en castellano | Guide color |
| --- | --- | --- | --- |
| [Beef](assets/glyphs/beef.svg) | Beef | La Vaca | `#9E3F2E` |
| [Pork](assets/glyphs/pork.svg) | Pork | El Cerdo | `#794B5C` |
| [Duck](assets/glyphs/duck.svg) | Duck | El Pato | `#28536B` |
| [Chicken](assets/glyphs/chicken.svg) | Chicken | El Pollo | `#6B531C` |
| [Lamb](assets/glyphs/lamb.svg) | Lamb | El Cordero | `#416045` |

## Choose an interface glyph

Use a 20–24 px icon with text in navigation, controls and data labels. Give interactive controls a comfortable 44 px target where the layout allows. In a tight repeated toolbar, give an icon-only action a localized accessible name and a visible tooltip on focus and hover. Use a text state alongside a check or receipt glyph.

| SVG | Job | Example English label | Ejemplo en castellano |
| --- | --- | --- | --- |
| [Map](assets/glyphs/map.svg) | Opens a schematic | View cut map | Ver mapa de cortes |
| [Search](assets/glyphs/search.svg) | Finds a cut or name | Search cuts | Buscar cortes |
| [Compare](assets/glyphs/compare.svg) | Opens or adds to a comparison | Compare cuts | Comparar cortes |
| [Tag](assets/glyphs/tag.svg) | Labels names and aliases | Also sold as | También se vende como |
| [Source](assets/glyphs/source.svg) | Opens a citation or provenance detail | View source | Ver fuente |
| [Language](assets/glyphs/language.svg) | Changes interface language | Choose language | Elegir idioma |
| [Link](assets/glyphs/link.svg) | Copies a share link | Copy cut link | Copiar enlace del corte |
| [Print](assets/glyphs/print.svg) | Opens print | Print this card | Imprimir esta ficha |
| [Download](assets/glyphs/download.svg) | Saves a file | Download field card | Descargar ficha |
| [External](assets/glyphs/external.svg) | Marks a link to another site | Open source | Abrir la fuente |
| [Info](assets/glyphs/info.svg) | Provides context | About this comparison | Sobre esta comparación |
| [Price](assets/glyphs/price.svg) | Identifies a dated snapshot | Price snapshot | Registro de precios |
| [Check](assets/glyphs/check.svg) | Confirms an action | Link copied | Enlace copiado |
| [Arrow right](assets/glyphs/arrow-right.svg) | Points toward a next step | Explore the atlas | Explorar el atlas |

## Import into a layout or website

Import individual SVGs into a design tool or use them as image files. Use [sprite.svg](assets/glyphs/sprite.svg) for web components. Every symbol uses `currentColor`, allowing the control to supply its own verified ink and contrast. Symbol IDs take the filename with a `bc-` prefix, including `bc-arrow-right`. Serve the sprite from the same origin as the page. The label examples describe intended uses. Use the live feature’s localized wording when implementing a control.

```html
<button type="button">
  <svg width="24" height="24" aria-hidden="true" focusable="false">
    <use href="/assets/brand/sprite.svg#bc-link"></use>
  </svg>
  Copy cut link
</button>
```

When inlining multiple standalone masters in one document, assign unique IDs to their `<title>` elements and matching `aria-labelledby` attributes. For a text-labeled control, use the sprite example or load the SVG as `<img alt="">`.

## Reproduce the masters

[build-identity.py](tools/build-identity.py) holds the original outlines and shared icon geometry. Run `python3 docs/brand/tools/build-identity.py --check` from the project root to verify the SVGs. Run it without an option to regenerate SVG files. Use `--exports` to regenerate PNG, ICO, and PDF files with Pillow, pypdfium2, ReportLab, svglib, and Ghostscript available. Run `python3 docs/brand/tools/build-identity-sheet.py` with the four Python libraries to refresh the visual specimen. Use the packaged exports for everyday layout work.
