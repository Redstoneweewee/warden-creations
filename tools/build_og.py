"""Link-preview images: each add-on's cover as a 1200x630 JPG in public/img/og/ (needs Pillow).
Covers are wider than that, and cropping them cuts into their titles, so a blurred copy fills the thin bands.
Run it after adding an add-on or changing a cover.
    python tools/build_og.py
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

IMG = Path(__file__).resolve().parent.parent / "public" / "img"
SOURCES = {
    "home": "fortify/banner", "minecraft-fortify": "fortify/cover", "simple-arsenal": "arsenal/cover",
    "warden-equipment": "warden/cover", "armor-trims": "trims/cover", "copper-golem": "golem/cover",
    "gilded-netherite": "gilded/cover", "glowing-obsidian": "glowing/cover", "phantom-equipment": "phantom/cover",
    "amethyst-equipment": "amethyst/cover", "emerald-equipment": "emerald/cover", "copper-equipment": "copper/cover",
}

(IMG / "og").mkdir(exist_ok=True)
for name, source in SOURCES.items():
    with Image.open(IMG / f"{source}.webp") as im:
        art = im.convert("RGB")
        card = ImageOps.fit(art, (1200, 630)).filter(ImageFilter.GaussianBlur(24))
        art = ImageOps.contain(art, (1200, 630), Image.LANCZOS)
        card.paste(art, ((1200 - art.width) // 2, (630 - art.height) // 2))
        card.save(
            IMG / "og" / f"{name}.jpg", quality=82, optimize=True, progressive=True)
