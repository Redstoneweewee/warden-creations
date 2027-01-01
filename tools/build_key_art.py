"""Simple Arsenal's key art, in the style of the original: its logo and sparks, an AK-47 firing, and the other guns in a stack.
Writes cover, tile, and banner to public/img/arsenal/. Afterwards run build_variants.py and build_og.py.
    python tools/build_key_art.py "<the Simple Arsenal project folder>" "<the Simple Arsenal art folder>" [folder for full-size PNGs]
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter
from build_guns import OUT, SHOOT, blockbench, model, picture_of

PARTICLES = Path(sys.argv[1]) / "packs/RP/textures/particle"
ART = Path(sys.argv[2]) / "title generator"
FULL = Path(sys.argv[3]) if len(sys.argv) > 3 else None
STACK = ["awm", "mk13", "remington870", "hk417", "ar15", "akm", "m4a1", "ump45", "p90", "desert_eagle"]  # back to front

# build_guns.py's shot with a perspective camera: azimuth, elevation, and distance in gun lengths
start, end = SHOOT.index("  // Frame the gun"), SHOOT.index("  // Blockbench's scene")
CLOSE_UP = SHOOT[:start].replace("[name, content, W]", "[name, content, W, az, el, far]") + r"""
  const cam = new THREE.PerspectiveCamera(40, 1, 1, 20000), pts = [], v = V(); let cubes = 0;
  Cube.all.filter(c => c.visibility).forEach(c => {
    cubes++; const q = c.mesh.geometry.attributes.position;
    for (let i = 0; i < q.count; i++) pts.push(V().fromBufferAttribute(q, i).applyMatrix4(c.mesh.matrixWorld));
  });
  const box = new THREE.Box3().setFromPoints(pts), mid = box.getCenter(V()), A = az * Math.PI / 180, E = el * Math.PI / 180;
  cam.position.copy(mid).addScaledVector(V(Math.sin(A) * Math.cos(E), Math.sin(E), -Math.cos(A) * Math.cos(E)), (box.max.z - box.min.z) * far);
  cam.lookAt(mid); cam.updateMatrixWorld(true);
  const inv = cam.matrixWorld.clone().invert(); let l = 1e9, r = -1e9, t = -1e9, b = 1e9;
  pts.forEach(q => { v.copy(q).applyMatrix4(inv); const x = v.x / -v.z, y = v.y / -v.z; l = Math.min(l, x); r = Math.max(r, x); t = Math.max(t, y); b = Math.min(b, y); });
  const edge = (r - l) * .01; l -= edge; r += edge; t += edge; b -= edge;
  const H = Math.round(W * (t - b) / (r - l));
  cam.projectionMatrix.makePerspective(l, r, t, b, 1, 20000); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
""" + SHOOT[end:]


def resized(im, w):
    return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)


def gun(name, w, turn=0, bright=1.6):
    im = resized(shots[name], w)
    lit = ImageEnhance.Contrast(ImageEnhance.Brightness(im.convert("RGB")).enhance(bright)).enhance(1.12)
    lit.putalpha(im.getchannel("A"))
    return lit.rotate(turn, Image.BICUBIC, expand=True)


def over(art, im, x, y):
    """Paste, letting the picture hang over the edges."""
    x, y = round(x), round(y)
    l, t, r, b = max(0, -x), max(0, -y), min(im.width, art.width - x), min(im.height, art.height - y)
    if r > l and b > t:
        art.alpha_composite(im.crop((l, t, r, b)), (x + l, y + t))


def sticker(art, im, x, y, line, glow, color=(255, 232, 130)):
    """Paste with the original art's look: an outline, a glow, and a shadow."""
    p = glow * 3
    big = Image.new("RGBA", (im.width + 2 * p, im.height + 2 * p))
    big.paste(im, (p, p))
    fat = big.getchannel("A").filter(ImageFilter.GaussianBlur(line)).point(lambda v: min(255, max(0, (v - 30) * 6)))
    for tint, blur, strength, dx, dy in [((60, 10, 0), glow * .6, .55, 14, 18), ((255, 214, 90), glow, .8, 0, 0), (color, 0, 1, 0, 0)]:
        layer = Image.new("RGBA", big.size, tint)
        layer.putalpha(fat.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * strength)))
        over(art, layer, x - p + dx, y - p + dy)
    over(art, big, x - p, y - p)


def light(art, im, x, y, strength):
    """Add a picture as light (screen blend)."""
    layer = Image.new("RGBA", art.size)
    layer.paste(im, (round(x), round(y)))
    s, a = np.asarray(layer).astype(np.float32), np.asarray(art.convert("RGB")).astype(np.float32)
    add = np.clip(s[..., :3] * (s[..., 3:] / 255) * strength, 0, 255)
    art.paste(Image.fromarray((255 - (255 - a) * (255 - add) / 255).astype(np.uint8)))


def background(w, h, fx, fy):
    """Yellow to red, with rays bursting out of the muzzle."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    top, mid, bottom = np.array([255, 190, 24.]), np.array([255, 122, 0.]), np.array([236, 38, 4.])
    t = np.clip(y / h * 1.05, 0, 1)[..., None]
    c = np.where(t < .5, top + (mid - top) * t * 2, mid + (bottom - mid) * (t * 2 - 1))
    angle, d = np.arctan2(y - fy, x - fx), np.hypot(x - fx, y - fy) / w
    phases = np.random.default_rng(5).uniform(0, 6.3, 4)
    rays = sum(np.cos(angle * n + p) * k for n, p, k in zip([9, 14, 23, 31], phases, [.4, .35, .25, .2]))
    glow = np.clip(rays, 0, 1) ** 1.2 * np.exp(-d * 2.1) * .75 + np.exp(-(d * 4.2) ** 2) * .75
    c = c + (np.array([255, 238, 140.]) - c) * np.clip(glow, 0, 1)[..., None]
    c *= np.clip(1 - ((x / w - .5) ** 2 * 1.1 + (y / h - .45) ** 2 * .9), 0, 1)[..., None] ** .45
    return Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).convert("RGBA")


def sparks(art, strength, front=False):
    s = Image.open(ART / "assets/sparks2.png").convert("RGBA")
    s = resized(s, round(s.width * max(art.width / s.width, art.height / s.height)) + 2)
    a = np.asarray(s).astype(np.float32).copy()
    a[..., 3] *= np.clip((a[..., :3].max(-1) * a[..., 3] / 255 - 95) / 90, 0, 1)  # the sparks without their smoke
    s = Image.fromarray(a.astype(np.uint8))
    if front:
        s = ImageChops.offset(resized(s, round(s.width * 1.3)), round(s.width * .48), 0)
    light(art, s, 0, art.height - s.height, strength)


def flash(art, x, y, size):
    d = np.hypot(*np.mgrid[-1:1:size * 2j, -1:1:size * 2j])
    glow = np.zeros((size * 2, size * 2, 4), np.uint8)
    glow[..., :3], glow[..., 3] = (255, 150, 40), np.clip(1 - d, 0, 1) ** 2 * 255
    light(art, Image.fromarray(glow), x - size, y - size, .95)
    fire = Image.open(PARTICLES / "muzzle_flash.png").convert("RGBA").crop((0, 0, 256, 256)).resize((size, size), Image.LANCZOS).rotate(18, Image.BICUBIC)
    rim = Image.new("RGBA", (size, size), (255, 120, 10))
    rim.putalpha(fire.getchannel("A").filter(ImageFilter.GaussianBlur(size * .02)).point(lambda v: int(v * .8)))
    over(art, rim, x - size / 2, y - size / 2)
    over(art, fire, x - size / 2, y - size / 2)


def casing(art, x, y, size, turn):
    im = Image.open(PARTICLES / "bullet_casing.png").convert("RGBA")
    im = im.crop(im.getbbox())
    sticker(art, im.resize((round(im.width * size / im.height), size), Image.NEAREST).rotate(turn, Image.BICUBIC, expand=True), x, y, 3, 10)


def draw(size, hero, stack, blast, casings, logo=None, border=0, stack_in_front=False):
    """hero: width, x, y. stack: gun widths, first x, y, step x, y, and the nudges of the last two guns. logo: file, width, x, y."""
    hw, hx, hy = hero
    fx, fy = hx + hw * 1.045, hy + resized(shots["hero"], hw).height * .125  # where the muzzle points
    art = background(*size, fx, fy)
    sparks(art, .9)

    def draw_stack():
        widths, x, y, dx, dy, nudges = stack
        for i, (name, w) in enumerate(zip(STACK, widths)):
            im = gun(name, w, 47)
            nx, ny = nudges.get(i, (0, 0))
            sticker(art, im, x + i * dx + nx - im.width // 2, y + i * dy + ny - im.height // 2, 5, 16)

    if not stack_in_front:
        draw_stack()
    sticker(art, gun("hero", hw, bright=1.5), hx, hy, 9, 34)
    if stack_in_front:
        draw_stack()
    flash(art, fx, fy, blast)
    for c in casings:
        casing(art, *c)
    sparks(art, .5, front=True)
    if logo:
        sticker(art, resized(Image.open(ART / logo[0]).convert("RGBA"), logo[1]), *logo[2:], 1, 20, (40, 8, 0))
    if border:
        frame = Image.new("L", art.size, 255)
        ImageDraw.Draw(frame).rectangle((border, border, art.width - border - 1, art.height - border - 1), fill=0)
        y, x = np.mgrid[0:art.height, 0:art.width]
        t = ((x / art.width + y / art.height) / 2)[..., None]
        art.paste(Image.fromarray((np.array([255, 232, 120]) * (1 - t) + np.array([255, 196, 30]) * t).astype(np.uint8)).convert("RGBA"), (0, 0), frame)
    return art.convert("RGB")


with blockbench() as page:
    def shoot(name, width, az, el, far):
        return picture_of(page.evaluate(CLOSE_UP, [name, model(name), width, az, el, far])[0])
    shots = {"hero": shoot("ak47", 3000, -148, -6, .72)}
    shots |= {name: shoot(name, 1900, -62, 10, 2) for name in STACK}

pictures = {
    "cover": (1600, draw((2816, 1330), (1640, -70, 345), ([1250, 1200, 1120, 1030, 980, 960, 900, 720, 640, 420], 1530, 1020, 117, 13, {8: (26, -50), 9: (62, 50)}),
                         560, [(760, 372, 92, 35), (1000, 318, 66, -50), (505, 410, 70, 80)], ("title4.png", 2480, 168, 40), border=34)),
    "tile": (1000, draw((1600, 1600), (1400, -60, 530), ([760, 730, 690, 640, 610, 600, 570, 450, 400, 270], 760, 1420, 82, 9, {8: (14, -40), 9: (36, 22)}),
                        480, [(600, 610, 76, 35), (380, 650, 58, 80)], ("title3.png", 1380, 110, 30), stack_in_front=True)),
    "banner": (1920, draw((2560, 1000), (1560, -60, 70), ([1150, 1100, 1030, 950, 900, 880, 830, 660, 590, 390], 1440, 760, 108, 10, {8: (24, -46), 9: (56, 46)}),
                          520, [(730, 110, 86, 35), (950, 70, 62, -50), (480, 150, 66, 80)])),
}
for name, (width, art) in pictures.items():
    resized(art, width).save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
    if FULL:
        art.save(FULL / f"simple-arsenal-{name}.png")
    print(f"{name}.webp", art.size)
