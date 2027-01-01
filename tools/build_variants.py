"""Smaller copies of the site's big pictures, so phones and slow connections download less (needs Pillow).
Writes public/img/sized/<name>-<width>.webp and src/data/images.json, which components/Img.jsx reads:
    w, h    the picture's size, so its space is reserved before it loads
    sizes   the widths of its smaller copies
    blur    a tiny copy (base64 WebP), shown blurred until the real one arrives
Run it after adding or changing any picture in public/img.
    python tools/build_variants.py
"""
import base64
import io
import json
import shutil
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public" / "img"
SIZED = IMG / "sized"
WIDTHS = {480: 66, 800: 70, 1200: 74, 1600: 76}  # width: WebP quality
LOGO = {"brand/logo": {96: 82}}  # the header shows it at 32px


def encode(im, width, quality):
    out = io.BytesIO()
    im.resize((width, round(im.height * width / im.width)), Image.LANCZOS).save(out, "WEBP", quality=quality, method=6)
    return out.getvalue()


def build(path):
    name = path.relative_to(IMG).with_suffix("").as_posix()
    with Image.open(path) as im:
        im.load()
        entry = {"w": im.width, "h": im.height}
        # See-through art (items, renders, pixel-art screenshots) is small already, and a blurred copy would show behind it
        solid = "A" not in im.getbands() or im.getchannel("A").getextrema()[0] > 0
        widths = LOGO.get(name) or (WIDTHS if solid and im.width > 640 else {})
        for width, quality in widths.items():
            data = encode(im, width, quality) if width < im.width else None
            if data and len(data) < path.stat().st_size * 0.85:
                target = SIZED / f"{name}-{width}.webp"
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(data)
                entry.setdefault("sizes", []).append(width)
        if solid and im.width > 640:
            entry["blur"] = base64.b64encode(encode(im.convert("RGB"), 20, 30)).decode()
        return name, entry


shutil.rmtree(SIZED, ignore_errors=True)
with ThreadPoolExecutor() as pool:
    manifest = dict(pool.map(build, sorted(IMG.rglob("*.webp"))))

lines = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in manifest.items())
(ROOT / "src" / "data" / "images.json").write_text("{\n" + lines + "\n}\n", encoding="utf-8", newline="\n")
print(f"{len(manifest)} pictures, {sum(len(v.get('sizes', [])) for v in manifest.values())} smaller copies")
