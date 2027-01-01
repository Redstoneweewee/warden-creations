"""Simple Arsenal's gun pictures: the pack's own models, shot in Blockbench from its true isometric camera.
Writes public/img/arsenal/gun-<name>.webp (needs Blockbench, Pillow, and Playwright). Afterwards run build_variants.py.
    python tools/build_guns.py "<the Simple Arsenal project folder>"
Blockbench opens with a temporary profile, so your own settings and open projects aren't touched.
"""
import base64
import io
import os
import subprocess
import sys
import tempfile
import time
from contextlib import contextmanager
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

GUNS = ["ak47", "akm", "ar15", "m4a1", "hk417", "p90", "ump45", "mk13", "awm", "remington870", "desert_eagle"]
MODELS = Path(sys.argv[1]) / "packs/RP/models/entity/firearm"
OUT = Path(__file__).resolve().parent.parent / "public/img/arsenal"
BLOCKBENCH = Path(os.environ["LOCALAPPDATA"]) / "Programs/Blockbench/Blockbench.exe"
PORT = 9334
SIZE, FILL = (720, 480), 0.86  # the picture, and how much of it the gun may fill

SHOOT = r"""async ([name, content, W, block = false]) => {
  while (ModelProject.all.length) await ModelProject.all[0].close(true);
  Codecs.project.load(JSON.parse(content), { path: name + '.bbmodel', name: name + '.bbmodel', no_file: true });
  await new Promise(r => setTimeout(r, 900));

  // Keep the gun itself. Out: the player's arms, spare magazines, and what only shows while aiming
  const parents = c => { const o = []; for (let g = c.parent; g && g !== 'root'; g = g.parent) o.push(g.name); return o; };
  Cube.all.forEach(c => {
    const o = parents(c); if (block) { c.visibility = true; return; }
    c.visibility = o.includes('firearm') && !/arm$/i.test(o[0]) && !o.some(x => /spare|hologram|^dot\d*$|scope_ads_ring/i.test(x));
  });
  Canvas.updateVisibility(); Canvas.updateAll();
  const p = Preview.selected;
  p.loadAnglePreset(DefaultCameraPresets.find(x => x.id === 'true_isometric_right')); p.setProjectionMode(true);
  Project.view_mode = 'textured'; Canvas.updateViewMode();
  await new Promise(r => setTimeout(r, 300));

  // The held models point down with the sights toward -Z: lay them level, muzzle away from the camera, right side facing it
  const V = (x, y, z) => new THREE.Vector3(x, y, z), F = V(0, -1, 0), U = V(0, 0, -1), model = Project.model_3d;
  const from = new THREE.Matrix4().makeBasis(F.clone().cross(U), U, F.clone().negate());
  const to = new THREE.Matrix4().makeBasis(V(-1, 0, 0), V(0, 1, 0), V(0, 0, -1));
  model.position.set(0, 0, 0); if (!block) model.quaternion.setFromRotationMatrix(to.multiply(from.transpose()));
  scene.updateMatrixWorld(true);

  // Frame the gun
  const cam = p.camera, axes = [V(), V(), V()], lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], v = V(); let cubes = 0;
  cam.updateMatrixWorld(true); cam.matrixWorld.extractBasis(...axes);
  Cube.all.filter(c => c.visibility).forEach(c => {
    cubes++; const q = c.mesh.geometry.attributes.position;
    for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).applyMatrix4(c.mesh.matrixWorld); axes.forEach((a, k) => { const d = v.dot(a); lo[k] = Math.min(lo[k], d); hi[k] = Math.max(hi[k], d); }); }
  });
  const mid = V(); axes.forEach((a, k) => mid.addScaledVector(a, (lo[k] + hi[k]) / 2));
  const w = hi[0] - lo[0], h = hi[1] - lo[1], H = Math.round(W * h / w), half = w / 2 * 1.01;
  cam.position.copy(mid).addScaledVector(axes[2], 400); Object.assign(cam, { far: 4000, zoom: 1, left: -half, right: half, top: half * h / w, bottom: -half * h / w });
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);

  // Blockbench's scene, lights, and materials, without its grid, on a transparent background
  const R = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  R.setSize(W, H); R.setClearColor(0, 0); R.outputColorSpace = p.renderer.outputColorSpace; R.toneMapping = p.renderer.toneMapping;
  const off = scene.children.filter(o => o !== model && !o.isLight && o.name !== 'lights' && o.visible && !o.children.some(c => c.isLight));
  off.forEach(o => { o.visible = false; });
  Canvas.withoutGizmos(() => R.render(scene, cam));
  const url = R.domElement.toDataURL('image/png');
  off.forEach(o => { o.visible = true; }); R.dispose(); R.forceContextLoss();
  return [url, cubes];
}"""


@contextmanager
def blockbench():
    """A page of a fresh Blockbench, closed again at the end."""
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile, sync_playwright() as play:
        app = subprocess.Popen([BLOCKBENCH, f"--remote-debugging-port={PORT}", "--userData", profile, f"--user-data-dir={profile}"],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            for _ in range(40):
                try:
                    page = play.chromium.connect_over_cdp(f"http://127.0.0.1:{PORT}").contexts[0].pages[0]
                    page.wait_for_function("typeof Codecs !== 'undefined' && Preview.selected", timeout=20000)
                    break
                except Exception:
                    time.sleep(0.5)
            yield page
        finally:
            app.kill()


def model(gun):
    return (MODELS / gun / f"geometry.weeweejuice.{gun}.bbmodel").read_text(encoding="utf-8")


def picture_of(url):
    return Image.open(io.BytesIO(base64.b64decode(url.split(",")[1]))).convert("RGBA")


if __name__ == "__main__":
    with blockbench() as page:
        for gun in GUNS:
            url, cubes = page.evaluate(SHOOT, [gun, model(gun), 2000])
            shot = picture_of(url)
            shot = shot.crop(shot.getbbox())
            k = min(SIZE[0] * FILL / shot.width, SIZE[1] * FILL / shot.height)
            shot = shot.resize((round(shot.width * k), round(shot.height * k)), Image.LANCZOS)
            picture = Image.new("RGBA", SIZE)
            picture.paste(shot, ((SIZE[0] - shot.width) // 2, (SIZE[1] - shot.height) // 2))
            target = OUT / f"gun-{gun.replace('_', '-')}.webp"
            picture.save(target, "WEBP", quality=84, method=6)
            print(f"{target.name:26} {cubes} cubes, {target.stat().st_size // 1024} KB")
