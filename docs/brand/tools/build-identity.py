#!/usr/bin/env python3
"""Regenerate the identity masters. Use --exports for PNG, ICO, and PDF."""

import argparse
from html import escape
from pathlib import Path
import subprocess


ASSETS = Path(__file__).resolve().parents[1] / "assets"
INK = "#1B2923"
PAPER = "#F5EFDF"
OXIDE = "#9E3F2E"
CORAL = "#E5A188"
BLACK = "#000000"

# Original lettering, with a 36-unit cap height and hand-set positions.
LETTERS = {
    "B": "M0 0h13C20.4 0 24.6 3.5 24.6 9.1c0 4.3-2.8 6.8-6.5 7.9 4.9.8 8.1 4 8.1 9.2 0 6.4-5 9.8-13 9.8H0v-2.1l4.2-1.2V3.3L0 2.1Zm10.1 3.3v12.3h2.5c4 0 6.1-2.1 6.1-6.3 0-3.8-1.9-6-6.1-6Zm0 15.6v13.8h3.2c4.7 0 6.8-2.4 6.8-6.8 0-4.7-2.4-7-7.1-7Z",
    "E": "M0 0h24l.8 8.1h-2.6L19.9 3.4h-9.8v12.4h7.2l1.4-3.4H21v10.3h-2.3l-1.4-3.5h-7.2v13.4h10.3l3-5.4H26L24.8 36H0v-2.1l4.2-1.2V3.3L0 2.1Z",
    "F": "M0 0h24l.8 8.1h-2.6L20 3.4h-9.9v12.8h7.5l1.4-3.5h2.3v10.6H19l-1.4-3.7h-7.5v13.1l5 1.2V36H0v-2.1l4.2-1.2V3.3L0 2.1Z",
    "C": "M28.5 10.5h-2.8l-2.6-5.7c-1.4-1-3.2-1.5-5.6-1.5-6.4 0-10.8 5.6-10.8 14.6 0 9.4 4.5 14.8 11.5 14.8 3.3 0 6.2-1.2 9.1-3.5l1.5 2.5c-3.6 3.1-7.5 4.8-12.2 4.8C6.7 36.5.4 29.4.4 18.4.4 7.6 7.5-.5 17.5-.5c4.2 0 7.9 1 10.5 2.6Z",
    "H": "M0 0h14.1v2.1l-4 1.2v12.3h12.7V3.3l-4.1-1.2V0h14.1v2.1l-4.1 1.2v29.4l4.1 1.2V36H18.7v-2.1l4.1-1.2V19.2H10.1v13.5l4 1.2V36H0v-2.1l4.2-1.2V3.3L0 2.1Z",
    "A": "M13.5 0h4.6l12.5 32.8 3.2 1.1V36H19.5v-2.1l4.4-1.1-3.1-8.2H9.2l-3 8.2 4.1 1.1V36H0v-2.1l2.9-1.1ZM10.4 21.2h9.2l-4.7-12.4Z",
    "R": "M0 0h13.7c7.8 0 12.2 3.8 12.2 9.7 0 4.8-2.9 8.4-7.5 9.5l8.3 13.5 3.7 1.2V36h-8.5l-9.8-16h-2v12.7l4.1 1.2V36H0v-2.1l4.2-1.2V3.3L0 2.1Zm10.1 3.4v13.2h3.3c4.1 0 6.4-2.4 6.4-6.7 0-4.2-2.1-6.5-6.4-6.5Z",
    "T": "M.9 0h29.3l.9 8.8h-2.5l-2.4-5.4h-7.6v29.3l4.7 1.2V36H7.8v-2.1l4.8-1.2V3.4H5L2.5 8.8H0Z",
}
WORDMARK_POSITIONS = (0, 28.5, 56, 83, 117, 148.5, 182, 216, 244.2)


def outline_wordmark(x, y, color):
    lettering = "\n".join(
        f'    <path transform="translate({offset})" d="{LETTERS[letter]}"/>'
        for letter, offset in zip("BEEFCHART", WORDMARK_POSITIONS, strict=True)
    )
    return f'  <g transform="translate({x} {y})" fill="{color}" fill-rule="evenodd">\n{lettering}\n  </g>'


def mark(main, accent, x=0, y=0, scale=1):
    return f'''  <g transform="translate({x} {y}) scale({scale})">
    <path d="M5 10.5 15 8l9 4.5L33 8l10 2.5v25.2L33 33l-9 5-9-5-10 2.7Zm19 2V38" fill="none" stroke="{main}" stroke-width="3" stroke-linejoin="round"/>
    <path d="m10.8 23.9 4.2-5.6 4.5 2.2m9 6 4.5-2.8 4.3 1.3" fill="none" stroke="{accent}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="34.3" cy="17.1" r="2.1" fill="{accent}"/>
  </g>'''


def svg(width, height, title, body):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title">
  <title id="title">{escape(title)}</title>
{body}
</svg>
'''


def horizontal(main, accent):
    return svg(342, 64, "Beef Chart", "\n".join((mark(main, accent, 4, 9), outline_wordmark(61, 14, main))))


def stacked(main, accent):
    return svg(304, 128, "Beef Chart", "\n".join((mark(main, accent, 118.4, 7, 1.4), outline_wordmark(14.4, 80, main))))


def logo_files():
    return {
        "beef-chart-horizontal": horizontal(INK, OXIDE),
        "beef-chart-horizontal-ink": horizontal(INK, INK),
        "beef-chart-horizontal-black": horizontal(BLACK, BLACK),
        "beef-chart-horizontal-reverse": horizontal(PAPER, PAPER),
        "beef-chart-stacked": stacked(INK, OXIDE),
        "beef-chart-stacked-ink": stacked(INK, INK),
        "beef-chart-stacked-black": stacked(BLACK, BLACK),
        "beef-chart-stacked-reverse": stacked(PAPER, PAPER),
        "beef-chart-mark": svg(48, 48, "Beef Chart atlas mark", mark(INK, OXIDE)),
        "beef-chart-mark-ink": svg(48, 48, "Beef Chart atlas mark", mark(INK, INK)),
        "beef-chart-mark-black": svg(48, 48, "Beef Chart atlas mark", mark(BLACK, BLACK)),
        "beef-chart-mark-reverse": svg(48, 48, "Beef Chart atlas mark", mark(PAPER, PAPER)),
        "beef-chart-avatar": svg(128, 128, "Beef Chart", f'  <path d="M0 0h128v128H0Z" fill="{INK}"/>\n{mark(PAPER, CORAL, 13.6, 15.7, 2.1)}'),
        "beef-chart-favicon": svg(32, 32, "Beef Chart", f'''  <rect width="32" height="32" rx="5" fill="{INK}"/>
  <path d="M5.5 8.5 11 7l5 2.8L21 7l5.5 1.5v14L21 21l-5 2.8-5-2.8-5.5 1.5Zm10.5 1.3v14" fill="none" stroke="{PAPER}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="m8.9 16.4 2.3-3 2.2 1.1" fill="none" stroke="{CORAL}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="21.1" cy="13.7" r="1.25" fill="{CORAL}"/>'''),
    }


# Original glyphs. Each path stays on the shared 24-unit grid.
GLYPHS = {
    "beef": ("Beef · La Vaca", OXIDE,
             '<path d="M7.4 9.5C6.3 7 3.5 8.6 3 5c2.2 1.2 4.2 1.5 6.3 2.6a6 6 0 0 1 5.4 0C16.8 6.5 18.8 6.2 21 5c-.5 3.6-3.3 2-4.4 4.5l-.8 4.2 1.1 2.7c.9 2.1-1.3 3.6-4.9 3.6s-5.8-1.5-4.9-3.6l1.1-2.7Z"/><path d="M8.2 13.7c1-.7 2.2-1 3.8-1s2.8.3 3.8 1m-6 2.8h.1m4.2 0h.1"/>'),
    "pork": ("Pork · El Cerdo", "#794B5C",
             '<path d="M7 8 4.8 4.7 3.7 6.2c-1.3 2.2-1 4.2.7 5.8-.1 4.9 3.1 7.5 7.6 7.5s7.7-2.6 7.6-7.5c1.7-1.6 2-3.6.7-5.8l-1.1-1.5L17 8a9.2 9.2 0 0 0-10 0Z"/><ellipse cx="12" cy="15" rx="4.3" ry="2.4"/><path d="M10.5 15h.1m2.8 0h.1"/>'),
    "duck": ("Duck · El Pato", "#28536B",
             '<path d="M3 13.4c2.2.1 3.5 1.1 5.1 1.1 2.4 0 4-1.2 4-3.3V8.8a3.8 3.8 0 0 1 7.4-1.2l2.4 1.6-3 1v2.2c0 4.4-3 7.1-7.8 7.1-3.4 0-6.8-1.8-8.1-6.1Z"/><path d="M8.3 16c1.8.9 3.8.7 5.1-.3m3.4-8.1h.1"/>'),
    "chicken": ("Chicken · El Pollo", "#6B531C",
                '<path d="M3.2 11.8c1.8.2 3 1.2 4 2.3 1.5-.6 2.5-1.7 2.7-3.2l.6-2.4a3.8 3.8 0 0 1 7.2-.8l2.6 1.7-2.6 1.2-.6 3.8c-.6 2.9-3 4.3-6.3 4.3-4 0-6.8-2.2-7.6-6.9Z"/><path d="M11.1 6.5 11.7 3.7l1.8 1.5 1.4-2 1.5 2.4m-4.5 13.2v2m-2.1 0h4.2m.7-12.4h.1"/>'),
    "lamb": ("Lamb · El Cordero", "#416045",
             '<path d="M7.5 10.3 5.8 9.1C4.6 8.3 3.1 8.8 2.5 10c.8 2.3 2.7 3.1 4.7 2.8l1.1 4.3c.5 1.7 1.8 2.9 3.7 2.9s3.2-1.2 3.7-2.9l1.1-4.3c2 .3 3.9-.5 4.7-2.8-.6-1.2-2.1-1.7-3.3-.9l-1.7 1.2M6.8 9.8c-.4-1.8.6-3.3 2.5-3.2.4-2.7 4.8-2.7 5.2 0 1.9-.1 2.9 1.4 2.5 3.2m-6.1 6.5h2.2m-1.1 0v1.5"/>'),
    "map": ("Cut map", INK, '<path d="m3.5 5.6 5.6-1.4 5.8 2.1 5.6-1.4v13.6l-5.6 1.4-5.8-2.1-5.6 1.4ZM9.1 4.2v13.6m5.8-11.5v13.6"/>'),
    "search": ("Search", INK, '<circle cx="10.6" cy="10.6" r="5.8"/><path d="m15 15 4.8 4.8"/>'),
    "compare": ("Compare", INK, '<rect x="3.5" y="5" width="6.8" height="14" rx="1.2"/><rect x="13.7" y="5" width="6.8" height="14" rx="1.2"/><path d="M6 10.5h1.8m8.4 0H18m-12 4h1.8m8.4 0H18"/>'),
    "tag": ("Cut name or alias", INK, '<path d="M4 4h7.1l8.9 8.9a1.7 1.7 0 0 1 0 2.4L15.3 20a1.7 1.7 0 0 1-2.4 0L4 11.1Z"/><circle cx="8.3" cy="8.3" r=".8"/>'),
    "source": ("Source details", INK, '<path d="M6 3.5h8.5L19 8v12.5H6Zm8.5 0V8H19M9 12h7m-7 4h5"/>'),
    "language": ("Language", INK, '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c4.7 4.4 4.7 12.6 0 17-4.7-4.4-4.7-12.6 0-17Z"/>'),
    "link": ("Copy link", INK, '<path d="m9.7 14.3 4.6-4.6m-5.8 8.7-.7.7a3 3 0 0 1-4.2-4.2l4.7-4.7a3 3 0 0 1 4.2 0m3-4.6.7-.7a3 3 0 0 1 4.2 4.2l-4.7 4.7a3 3 0 0 1-4.2 0"/>'),
    "print": ("Print", INK, '<path d="M7 8V4h10v4M7 17H4V9h16v8h-3m-10-3h10v6H7Zm-1-2.5h.1"/>'),
    "download": ("Download", INK, '<path d="M12 4v11m-3.8-3.9 3.8 4 3.8-4M4 15v4.5h16V15"/>'),
    "external": ("External link", INK, '<path d="M14 4h6v6m0-6-9 9m7.5 0v6.5h-14v-14H11"/>'),
    "info": ("About or help", INK, '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8.5h.1"/>'),
    "price": ("Price snapshot", INK, '<path d="M6 4.5h12v15l-3-1.5-3 1.5L9 18l-3 1.5Zm3 4.5h6m-6 4h6"/>'),
    "check": ("Confirmation", INK, '<path d="m5.5 12 4.2 4.2 8.8-8.8"/>'),
    "arrow-right": ("Continue", INK, '<path d="M4.5 12h14.7m-5.5-5.5 5.5 5.5-5.5 5.5"/>'),
}


def glyph_ink(color, paths):
    return f'<g fill="none" stroke="{color}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">{paths}</g>'


def glyph_files():
    files = {
        name: svg(24, 24, label, f"  {glyph_ink(color, paths)}")
        for name, (label, color, paths) in GLYPHS.items()
    }
    symbols = "\n".join(
        f'  <symbol id="bc-{name}" viewBox="0 0 24 24">{glyph_ink("currentColor", paths)}</symbol>'
        for name, (_, _, paths) in GLYPHS.items()
    )
    files["sprite"] = f'<svg xmlns="http://www.w3.org/2000/svg">\n{symbols}\n</svg>\n'
    return files


RASTER_WIDTHS = {
    "beef-chart-horizontal": 1026,
    "beef-chart-horizontal-ink": 1026,
    "beef-chart-horizontal-black": 1026,
    "beef-chart-horizontal-reverse": 1026,
    "beef-chart-stacked": 912,
    "beef-chart-stacked-ink": 912,
    "beef-chart-stacked-black": 912,
    "beef-chart-stacked-reverse": 912,
    "beef-chart-mark": 192,
    "beef-chart-mark-ink": 192,
    "beef-chart-mark-black": 192,
    "beef-chart-mark-reverse": 192,
    "beef-chart-avatar": 512,
    "beef-chart-favicon": 32,
}


def export_print_pdf(pdf, target):
    # Remove ReportLab's unused default font resource while retaining vector paths.
    subprocess.run([
        "gs", "-q", "-dNOPAUSE", "-dBATCH", "-dSAFER", "-sDEVICE=pdfwrite",
        "-dCompatibilityLevel=1.4", "-sColorConversionStrategy=LeaveColorUnchanged",
        "-dOmitInfoDate", "-dOmitID", "-dOmitXMP", f"-sOutputFile={target}", "-",
    ], input=pdf, check=True)


def export_logos():
    from PIL import Image
    from pypdfium2 import PdfDocument
    from reportlab import rl_config
    from reportlab.graphics import renderPDF
    from reportlab.lib.colors import CMYKColor
    from svglib.svglib import svg2rlg

    rl_config.invariant = True

    for name, width in RASTER_WIDTHS.items():
        source = ASSETS / "logos" / f"{name}.svg"
        drawing = svg2rlg(str(source))
        pdf = renderPDF.drawToString(drawing)
        if name in {"beef-chart-horizontal", "beef-chart-stacked"}:
            export_print_pdf(pdf, source.with_suffix(".pdf"))
        if name.endswith("-black"):
            print_pdf = renderPDF.drawToString(
                drawing,
                enforceColorSpace=lambda _: CMYKColor(0, 0, 0, 1),
            )
            export_print_pdf(print_pdf, source.with_suffix(".pdf"))
        with PdfDocument(pdf) as document:
            page = document[0]
            bitmap = page.render(scale=width / drawing.width, fill_color=(0, 0, 0, 0))
            bitmap.to_pil().save(source.with_suffix(".png"), optimize=True)
            bitmap.close()
            page.close()

    favicon = ASSETS / "logos" / "beef-chart-favicon.png"
    with Image.open(favicon) as icon:
        icon.save(favicon.with_suffix(".ico"), sizes=[(16, 16), (32, 32)])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="check generated SVGs without modifying them")
    mode.add_argument("--exports", action="store_true", help="also regenerate PNG, ICO, and PDF exports")
    args = parser.parse_args()

    mismatches = []
    for kind, files in (("logos", logo_files()), ("glyphs", glyph_files())):
        folder = ASSETS / kind
        if not args.check:
            folder.mkdir(parents=True, exist_ok=True)
        for name, markup in files.items():
            target = folder / f"{name}.svg"
            if args.check:
                if not target.is_file() or target.read_text() != markup:
                    mismatches.append(str(target.relative_to(ASSETS)))
            else:
                target.write_text(markup)
    if mismatches:
        parser.exit(1, "Out of date: " + ", ".join(mismatches) + "\n")
    if args.exports:
        export_logos()


if __name__ == "__main__":
    main()
