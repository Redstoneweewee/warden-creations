"""Simple Arsenal's crafting pictures: the ore blocks as Minecraft draws them in the inventory, with their ingot, and the
workbench's own model shot in Blockbench (needs what build_guns.py needs, and NumPy). Afterwards run build_variants.py.
    python tools/build_materials.py "<the Simple Arsenal project folder>"
Writes public/img/arsenal/material-<name>.webp and premium-<name>.webp.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

from build_guns import SHOOT, blockbench, picture_of

TEXTURES = Path(sys.argv[1]) / "packs/RP/textures"
OUT = Path(__file__).resolve().parent.parent / "public/img/arsenal"
S, SIDE = 2, 148  # drawn at twice the size; the length of a block's edge in the picture


def texture(name):
    return Image.open(TEXTURES / f"{name}.png").convert("RGBA")


def face(tile, origin, right, down, light, size):
    """One side of a block: the tile slanted so that it starts at `origin` and runs along `right` and `down`."""
    to_tile = np.linalg.inv(np.array([right, down], float).T / 16)
    shift = -to_tile @ np.array(origin, float)
    shaded = Image.merge("RGBA", [c.point(lambda v: round(v * light)) for c in tile.split()[:3]] + [tile.getchannel("A")])
    return shaded.transform(size, Image.AFFINE, (*to_tile[0], shift[0], *to_tile[1], shift[1]), Image.NEAREST)


def block(tile):
    e = SIDE * S
    w, h = e * np.cos(np.pi / 6), e / 2
    size = (round(2 * w), round(2 * h + e))
    picture = Image.new("RGBA", size)
    for origin, right, down, light in [((0, h), (w, h), (0, e), .8), ((w, 2 * h), (w, -h), (0, e), .6), ((w, 0), (w, h), (-w, h), 1)]:
        picture.alpha_composite(face(tile, origin, right, down, light, size))
    return picture


def save(name, picture):
    picture = picture.resize((picture.width // S, picture.height // S), Image.LANCZOS)
    picture.save(OUT / f"material-{name}.webp", "WEBP", quality=90, method=6)
    print(name, picture.size)


for name, ore in [("aluminum", "aluminum_ore"), ("titanium", "deepslate_titanium_ore")]:
    cube = block(texture(f"blocks/{ore}"))
    ingot = texture(f"items/{name}_ingot").resize((160 * S, 160 * S), Image.NEAREST)
    canvas = Image.new("RGBA", (360 * S, 300 * S))
    canvas.alpha_composite(cube, (0, 0))
    canvas.alpha_composite(ingot, (200 * S, 150 * S))
    save(name, canvas)
# What only the Premium Pack can craft, besides guns, from the game's own icons
for name, icons in [("magazines", ["magazines/rifle_30", "magazines/pistol_8"]), ("ammo", ["ammunition/bullet", "ammunition/shotgun_shell"])]:
    icons = [icon.crop(icon.getbbox()) for icon in map(texture, (f"scripting_ui/{i}" for i in icons))]
    pair = Image.new("RGBA", (icons[0].width + 10 + icons[1].width, 122))
    for icon, x in zip(icons, (0, icons[0].width + 10)):
        pair.alpha_composite(icon, (x, 0))
    pair.save(OUT / f"premium-{name}.webp", "WEBP", lossless=True)
with blockbench() as page:
    source = (TEXTURES.parent / "models/blocks/geometry.firearms_workbench.bbmodel").read_text(encoding="utf-8")
    bench = picture_of(page.evaluate(SHOOT, ["workbench", source, 1600, True])[0])
bench = bench.crop(bench.getbbox())
save("workbench", bench.resize((round(bench.width * 300 * S / bench.height), 300 * S), Image.LANCZOS))
