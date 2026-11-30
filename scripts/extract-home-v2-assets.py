"""
Recover the assets for the updated Home sections from the client's homepage PNG (1284x9890, 2px side borders):
the new "Fairness, Speed, and Control" cards (second occurrence in the frame, y2911–3619) and the new
"14+ Years" illustration.

  python -I scripts/extract-home-v2-assets.py <homepage-v2.png> [<heritage-section.png>]

The 14+ Years illustration comes from the later section PNG (1280x550) when it is given.

Outputs go to src/assets/icons/ and src/assets/images/.
- Card glyphs (tile, check, arrow) are single-colour on flat fills: alpha recovered (transparent PNG).
- The illustration is cropped whole, including its 1px edge (lossless WebP, square corners).
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

SRC = Image.open(sys.argv[1]).convert('RGB')
SRC = SRC.crop((2, 0, SRC.width - 2, SRC.height))  # drop the 2px frame border → 1280 wide
ARR = np.asarray(SRC).astype(float)
ROOT = Path(__file__).resolve().parent.parent / 'src' / 'assets'


def save(img, rel, **kw):
    out = ROOT / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, **kw)
    print(f'{rel:42} {img.size[0]}x{img.size[1]}')


def unmix(box, bg_box):
    x0, y0, x1, y1 = box
    a = ARR[y0:y1, x0:x1]
    bg = ARR[bg_box[1]:bg_box[3], bg_box[0]:bg_box[2]].reshape(-1, 3).mean(axis=0)
    flat = a.reshape(-1, 3)
    ink = flat[np.abs(flat - bg).sum(axis=1).argmax()]
    alpha = np.clip(((a - bg) @ (ink - bg)) / ((ink - bg) @ (ink - bg)), 0, 1)
    rgba = np.zeros(a.shape[:2] + (4,), np.uint8)
    rgba[..., :3] = ink.astype(np.uint8)
    rgba[..., 3] = (alpha * 255).round().astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')


# Pillar tiles (#e3f2fc) — glyph boxes + 2px margin
save(unmix((93, 3145, 117, 3169), (84, 3136, 86, 3138)), 'icons/pillar-fairness.png')
save(unmix((490, 3147, 515, 3167), (482, 3136, 484, 3138)), 'icons/pillar-speed.png')
save(unmix((889, 3146, 912, 3168), (880, 3136, 882, 3138)), 'icons/pillar-control.png')
# Check circle and "Read More" arrow on the card surface (#f2f9fe)
save(unmix((79, 3210, 100, 3231), (70, 3205, 72, 3207)), 'icons/pillar-check.png')
save(unmix((161, 3516, 177, 3532), (190, 3516, 192, 3518)), 'icons/pillar-read-more.png')

# "14+ Years" illustration: superseded by the client's section PNG (468x430 at x756, y60, square corners)
if len(sys.argv) > 2:
    SECTION = Image.open(sys.argv[2]).convert('RGB')
    save(SECTION.crop((756, 60, 1224, 490)), 'images/heritage-illustration.webp', lossless=True, quality=100)
