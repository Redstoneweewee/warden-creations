"""Simple Arsenal's Premium and Base Pack cards and its install steps, drawn by the same code as the ones on its CurseForge page.
    python tools/build_packs.py "<the Simple Arsenal project folder>"
Writes public/img/arsenal/pack-<premium|base>.webp and steps-install.webp (needs Pillow, Playwright, and Chrome). Afterwards run build_variants.py.
"""
import io
import sys
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

sys.dont_write_bytecode = True  # leave the project folder as it is
sys.path.insert(0, str(Path(sys.argv[1]) / "tools"))
import release_gif  # noqa: E402
import release_page  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / "public/img/arsenal"

style = (release_page.ASSETS / "art.css").read_text(encoding="utf-8").replace("FONT", release_gif.FONT.as_uri())
with tempfile.TemporaryDirectory() as folder, sync_playwright() as tool:
    browser = tool.chromium.launch(channel="chrome")
    page = browser.new_page(viewport={"width": 900, "height": 1200}, device_scale_factor=2)
    for name in ("pack-premium", "pack-base", "steps-install"):
        shell = Path(folder) / f"{name}.html"
        # Turned arrows: here the Premium downloads are further up, and the Base Pack is on another site
        shell.write_text(f'<meta charset="utf-8"><style>{style} .go svg {{ transform: rotate(-90deg); }}</style>'
                         f'<div id="art">{release_page.artwork()[name]}</div>', encoding="utf-8")
        page.goto(shell.as_uri())
        page.evaluate("async () => { await document.fonts.load('20px Ten'); await Promise.all([...document.images].map(i => i.decode())); }")
        picture = Image.open(io.BytesIO(page.locator("#art").screenshot(omit_background=True)))
        picture.save(OUT / f"{name}.webp", "WEBP", quality=88, method=6)
        print(name, picture.size, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")
    browser.close()
