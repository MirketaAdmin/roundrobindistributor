"""
Build the favicon set from the client's RRD app-icon PNG (569x569: white rounded tile r50 with a soft drop shadow).

  python -I scripts/make-favicons.py <rrd-icon.png>

Outputs go to public/ (served at the site root and copied to dist/ by Vite):
- favicon.ico (16/32/48) and favicon-32x32.png — the tile without its shadow, rounded corners transparent
- apple-touch-icon.png (180) — square on white (iOS applies its own rounding)
- icon-192.png, icon-512.png — for site.webmanifest (Android / "Add to Home Screen")
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

SRC = Image.open(sys.argv[1]).convert('RGBA')
OUT = Path(__file__).resolve().parent.parent / 'public'
OUT.mkdir(parents=True, exist_ok=True)

TILE = (17, 17, 552, 552)  # opaque tile bounds (shadow outside)
RADIUS = 50                # measured corner radius of the tile

tile = SRC.crop(TILE)
size = tile.width

# Rounded mask, 4x supersampled for smooth edges; drops the drop shadow that bleeds into the corners.
big = Image.new('L', (size * 4, size * 4), 0)
ImageDraw.Draw(big).rounded_rectangle((0, 0, size * 4 - 1, size * 4 - 1), radius=RADIUS * 4, fill=255)
mask = big.resize((size, size), Image.LANCZOS)
rounded = Image.new('RGBA', (size, size), (0, 0, 0, 0))
rounded.paste(tile.convert('RGB'), (0, 0), mask)

def save(img, name, **kw):
    img.save(OUT / name, **kw)
    print(f'{name:24} {img.size[0]}x{img.size[1]}')

save(rounded, 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
save(rounded.resize((32, 32), Image.LANCZOS), 'favicon-32x32.png', optimize=True)
for px in (192, 512):
    save(rounded.resize((px, px), Image.LANCZOS), f'icon-{px}.png', optimize=True)

# Apple touch icon: full-bleed square on white (no transparency, iOS rounds it)
square = Image.new('RGB', (size, size), (255, 255, 255))
square.paste(tile.convert('RGB'), (0, 0), mask)
save(square.resize((180, 180), Image.LANCZOS), 'apple-touch-icon.png', optimize=True)
