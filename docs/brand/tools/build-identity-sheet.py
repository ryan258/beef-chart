#!/usr/bin/env python3
"""Render a visual specimen using the checked-in logo and glyph masters."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from pypdfium2 import PdfDocument
from reportlab.graphics import renderPDF
from svglib.svglib import svg2rlg

assets = Path(__file__).resolve().parents[1] / "assets"
canvas = Image.new('RGB', (1400, 1170), '#F5EFDF')
draw = ImageDraw.Draw(canvas)
ink = '#1B2923'
paper = '#F5EFDF'
light = '#FAF6EB'
line = '#C8BC9E'
oxide = '#9E3F2E'

def font(name, size):
    return ImageFont.truetype(str(assets / 'fonts' / name), size)

body = font('dm-sans-400.ttf', 22)
small = font('dm-sans-400.ttf', 17)
label = font('dm-sans-600.ttf', 18)
medium = font('dm-sans-600.ttf', 20)
title = font('cormorant-garamond-latin.woff2', 85)
title.set_variation_by_axes([600])


def image(asset, x, y, width):
    with Image.open(assets / 'logos' / f'beef-chart-{asset}.png') as raster:
        height = round(raster.height * width / raster.width)
        raster = raster.resize((width, height), Image.Resampling.LANCZOS)
        canvas.paste(raster, (x, y), raster)


def glyph(name, x, y, width):
    drawing = svg2rlg(str(assets / 'glyphs' / f'{name}.svg'))
    with PdfDocument(renderPDF.drawToString(drawing)) as doc:
        page = doc[0]
        bitmap = page.render(scale=width / drawing.width, fill_color=(0, 0, 0, 0))
        raster = bitmap.to_pil()
        canvas.paste(raster, (x, y), raster)
        bitmap.close()
        page.close()


draw.line((72, 54, 1328, 54), fill=ink, width=2)
draw.text((72, 73), 'BEEF CHART  /  FIELD GUIDE IDENTITY', fill=oxide, font=label)
draw.text((72, 103), 'Logo & glyph masters', fill=ink, font=title)
draw.text((1328, 80), 'Argentina · United States', fill=ink, font=small, anchor='ra')

draw.rectangle((72, 218, 922, 429), fill=light, outline=line)
draw.rectangle((944, 218, 1328, 429), fill=ink)
image('horizontal', 141, 254, 660)
image('stacked-reverse', 1002, 237, 264)
draw.text((96, 395), 'HORIZONTAL SIGNATURE', fill=ink, font=label)
draw.text((968, 395), 'STACKED / REVERSE', fill=paper, font=label)

draw.rectangle((72, 451, 1328, 576), fill=light, outline=line)
for x in (536, 827, 1085):
    draw.line((x, 451, x, 576), fill=line)
image('horizontal-ink', 96, 464, 322)
image('mark', 562, 466, 65)
image('avatar', 852, 465, 62)
image('favicon', 1110, 480, 32)
draw.text((96, 544), 'ONE INK', fill=ink, font=label)
draw.text((560, 544), 'ATLAS MARK', fill=ink, font=label)
draw.text((850, 544), 'AVATAR', fill=ink, font=label)
draw.text((1108, 544), 'FAVICON', fill=ink, font=label)

draw.text((72, 618), 'Guide glyphs', fill=ink, font=medium)
draw.text((1328, 618), '24-unit grid  /  category ink', fill=ink, font=small, anchor='ra')
draw.line((72, 649, 1328, 649), fill=line)
for index, (key, es, en) in enumerate((('beef', 'La Vaca', 'Beef'), ('pork', 'El Cerdo', 'Pork'), ('duck', 'El Pato', 'Duck'), ('chicken', 'El Pollo', 'Chicken'), ('lamb', 'El Cordero', 'Lamb'))):
    x = 72 + index * 253
    glyph(key, x + 8, 664, 63)
    draw.text((x + 8, 736), es, fill=ink, font=medium)
    draw.text((x + 8, 764), en, fill=ink, font=small)

draw.text((72, 835), 'Interface glyphs', fill=ink, font=medium)
draw.text((1328, 835), '24-unit grid  /  1.65-unit stroke', fill=ink, font=small, anchor='ra')
draw.line((72, 866, 1328, 866), fill=line)
items = (('map', 'Map'), ('search', 'Search'), ('compare', 'Compare'), ('tag', 'Name / alias'), ('source', 'Source'), ('language', 'Language'), ('link', 'Copy link'), ('print', 'Print'), ('download', 'Download'), ('external', 'External'), ('info', 'Info'), ('price', 'Price'), ('check', 'Confirmed'), ('arrow-right', 'Continue'))
for index, (key, name) in enumerate(items):
    x = 72 + index % 7 * 181
    y = 892 + index // 7 * 103
    glyph(key, x + 5, y, 39)
    draw.text((x + 8, y + 48), name, fill=ink, font=small)

draw.line((72, 1120, 1328, 1120), fill=ink, width=2)
draw.text((72, 1134), 'Editable SVG masters  /  PNG and print PDF exports', fill=ink, font=small)
canvas.save(assets / 'logos' / 'identity-proof.webp', quality=93, method=6)
