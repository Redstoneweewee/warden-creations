"""Simple Arsenal's press kit for creators: the files on wardenmods.com/press/simple-arsenal (src/pages/PressKit.jsx).
    python tools/build_press.py "<v0.7 page folder>" "<thumbnail folder>" "<the SA Footage folder>"
The first is the release's picture folder in the Simple Arsenal repo (gifs/, art/), the second has "thumbnail wide.png" and
"thumbnail square.png". Writes the downloads to public/press/simple-arsenal (the site's build zips them), a light preview clip of each GIF
to public/clips, and src/data/press-files.json with their sizes. Afterwards run build_variants.py.
GIFs and videos that are already there are skipped, so delete one to make it again.
"""
import json
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

import build_clips

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/press/simple-arsenal"
GIFS = ["eleven", "headshots", "full-auto", "shotgun", "zoom", "night", "lean", "drops", "workbench"]
GUNS = ["ak47", "akm", "m4a1", "ar15", "hk417", "p90", "ump45", "mk13", "awm", "remington870", "desert-eagle"]
EXTRAS, SHOTS, RAW = "Reloads/Extras/", "Reloads/Script shots/", "Reloads/raw/"
TAKES = "Press takes with sound/"  # the scenes behind the GIFs, filmed again at 1080p with the game's sound
SMOOTH = RAW + "v0.7 scope headshots smooth, no music.mp4"
FRONT = (1.7, .5, .66)  # closer to the player, which also leaves the hotbar out
# Every clip: its parts (file, from, to), and optionally a zoom (how much, and which side stays: 0 left or top, 1 right or bottom).
# All files are in the footage folder, and all of them have sound.
VIDEOS = {
    "gun-ak47": [(SHOTS + "4 AK-47 reload v0.7 - take 2 BEST.mp4", 1.8, 7.6)],
    "gun-akm": [(EXTRAS + "Reload from empty - AKM.mp4", 1.3, 9.8)],
    "gun-m4a1": [(EXTRAS + "Reload from empty - M4A1.mp4", 3.4, 10.8)],
    "gun-ar15": [(EXTRAS + "Reload - AR-15.mp4", 4.9, 14.6)],
    "gun-hk417": [(EXTRAS + "Reload - HK417.mp4", 1.9, 11.2)],
    "gun-p90": [(EXTRAS + "Reload - P90.mp4", 2.2, 9.3)],
    "gun-ump45": [(EXTRAS + "Reload - UMP45.mp4", 2, 10.8)],
    "gun-mk13": [(EXTRAS + "Bolt and reload - MK13.mp4", 4.4, 16)],
    "gun-awm": [(EXTRAS + "Bolt and reload - AWM.mp4", 2.1, 13.8)],
    "gun-remington870": [(EXTRAS + "Pump and reload - Remington 870.mp4", 2, 16)],
    "gun-desert-eagle": [(EXTRAS + "Reload - Desert Eagle.mp4", 1.8, 9.1)],

    "mk13-scope-headshots": [(SMOOTH, 19, 26.3), (SMOOTH, 29.2, 36.3), (SMOOTH, 39.2, 46.3)],
    "ak47-red-dot-headshots": [(SMOOTH, 62.2, 68), (SMOOTH, 70.8, 76.4), (SMOOTH, 78.8, 85.2)],
    "inspect": [(EXTRAS + f"Inspect - {gun}.mp4", a, b) for gun, a, b in (
        ("AK-47", 3, 8.7), ("M4A1", 3.7, 9.3), ("Desert Eagle", 3.6, 9.3), ("MK13", 2.9, 7.9), ("Remington 870", 3, 7.9))],
    "third-person": [(EXTRAS + f"Third person - {gun}.mp4", a, b) for gun, a, b in (
        ("AKM", 3.2, 11.5), ("M4A1", 3.2, 10.5), ("Remington 870", 1.4, 9.5))],
    "sprint": [(TAKES + "sprint_akm.mov", 1.9, 5.5), (TAKES + "sprint_m4a1.mov", 1.6, 4.8)],  # footsteps added to Extras/Sprint

    "headshots": [(TAKES + "heads_ar15.mov", .1, 6.2)],
    "desert-eagle-headshots": [(TAKES + "heads_deagle.mov", .1, 8.8)],
    "full-auto": [(TAKES + "spray_aim.mov", .1, 6.8)],
    "m4a1-full-auto": [(TAKES + "spray_ump.mov", .1, 6.8)],  # an M4A1, whatever the take is called
    "shotgun": [(TAKES + "shotgun.mov", .1, 8.8)],
    "zoom": [(TAKES + "zoom_mk13.mov", .2, 9.8)],
    "night-scope": [(TAKES + "night_glow_scope.mov", .3, 13.7)],
    "night-red-dot": [(TAKES + "night_glow_dot.mov", .3, 12.6)],
    "recoil": [(TAKES + "wall_ak47.mov", .1, 7.8)],
    "lean": [(TAKES + "lean_ak47.mov", .1, 8.8)],
    "drops": [(TAKES + "throw_all.mov", .4, 8.8)],
    "workbench": [(TAKES + "bench_tour.mov", .6, 2.6), (TAKES + "bench_tour.mov", 3.4, 5.2), (TAKES + "bench_tour.mov", 6.2, 7.8), (TAKES + "bench_tour.mov", 8.7, 10.3), (TAKES + "bench_tour.mov", 11.6, 13.8)],
    "eleven": [(TAKES + "swap_a.mov", .2, 8.2), (TAKES + "swap_b.mov", .2, 6.9)],
    "strafe": [(TAKES + "front_m4a1.mov", .2, 7.8)],
}
ZOOM = {"zoom": (1.14, .5, 1), "third-person": FRONT, "strafe": (1.5, .5, .64)}
LOUDER = {"ak47-red-dot-headshots": 12, "mk13-scope-headshots": 10, "inspect": 10}  # dB, for recordings that are quieter than the rest

STILLS = {  # the second each clip's still is from: guns at their brightest muzzle flash
    "gun-ak47": 1.3, "gun-akm": 3.59, "gun-m4a1": 2.71, "gun-ar15": 2.52, "gun-hk417": 1.94, "gun-p90": 2.04, "gun-ump45": 3.54,
    "gun-mk13": 3.72, "gun-awm": .97, "gun-remington870": 3.87, "gun-desert-eagle": 1.97,
    "mk13-scope-headshots": 8.6, "ak47-red-dot-headshots": 1.3, "inspect": 6.7, "third-person": 15.4, "sprint": 2.4, "headshots": 1.5,
    "desert-eagle-headshots": 2.7, "full-auto": 1.7, "m4a1-full-auto": 2.3, "shotgun": 2.2, "zoom": 3.3, "night-scope": 10, "night-red-dot": 1.3,
    "recoil": 1.9, "lean": 3.9, "drops": 3.8, "workbench": 1.4, "eleven": 2.2, "strafe": 3.4, "key-art-square": 0, "all-11-guns": 0,
}


def gif(name):
    if (ROOT / f"public/clips/press-{name}-small.mp4").exists() and (OUT / f"gifs/{name}.gif").exists():
        return
    shutil.copyfile(PAGE / f"gifs/{name}.gif", OUT / f"gifs/{name}.gif")
    size, pictures, due = (640, 360), [], 0
    with Image.open(PAGE / f"gifs/{name}.gif") as im:
        for i in range(im.n_frames):
            im.seek(i)
            frame = cv2.resize(np.array(im.convert("RGB"))[:, :, ::-1], size, interpolation=cv2.INTER_AREA)
            due += im.info.get("duration", 100) / 1000 * build_clips.FPS
            while len(pictures) < round(due):
                pictures.append(frame)
    build_clips.write(f"press-{name}", pictures, len(pictures) * .45 / build_clips.FPS, size, (480, 270))


def gun(name):
    with Image.open(ROOT / f"public/img/arsenal/gun-{name}.webp") as im:
        im.convert("RGBA").save(OUT / f"pictures/gun-{name}.png", optimize=True)


def still(name, at):
    """A video's poster, or a smaller copy of a picture, for the page itself."""
    (ROOT / "public/img/press").mkdir(exist_ok=True)
    if name in VIDEOS:
        clip = cv2.VideoCapture(str(OUT / f"videos/{name}.mp4"))
        clip.set(cv2.CAP_PROP_POS_MSEC, at * 1000)
        im = Image.fromarray(clip.read()[1][:, :, ::-1])
    else:
        im = Image.open(OUT / f"pictures/{name}.jpg")
    im.thumbnail((960, 960))
    im.save(ROOT / f"public/img/press/{name}.webp", "WEBP", quality=80, method=6)


def video(item):
    name, parts = item
    done, part = OUT / f"videos/{name}.mp4", OUT / f"videos/{name}.part.mp4"
    if done.exists():
        return
    zoom, x, y = ZOOM.get(name, (1, 0, 0))
    picture = f"crop=iw/{zoom}:ih/{zoom}:(iw-ow)*{x}:(ih-oh)*{y},scale=1920:1080:flags=lanczos,setsar=1,fps=60,format=yuv420p,setpts=PTS-STARTPTS"
    inputs, chains, joined = [], [], ""
    for i, (file, start, end) in enumerate(parts):
        inputs += ["-ss", str(start), "-t", str(round(end - start, 3)), "-i", str(FOOTAGE / file)]
        chains.append(f"[{i}:v:0]{picture}[v{i}]")
        length = end - start  # 20 ms fades, so a cut doesn't click
        chains.append(f"[{i}:a:0]aresample=48000,asetpts=PTS-STARTPTS,volume={LOUDER.get(name, 0)}dB,afade=t=in:d=0.02,afade=t=out:st={length - .02:.3f}:d=0.02[a{i}]")
        joined += f"[v{i}][a{i}]"
    chains.append(f"{joined}concat=n={len(parts)}:v=1:a=1[v][a]")
    subprocess.run([build_clips.FF, "-v", "error", "-y", *inputs, "-filter_complex", ";".join(chains), "-map", "[v]", "-map", "[a]", "-c:a", "aac", "-b:a", "160k",
                    "-c:v", "libx264", "-crf", "23", "-preset", "fast", "-threads", "4", "-movflags", "+faststart", str(part)], check=True)
    part.replace(done)
    print(name, f"{done.stat().st_size / 1e6:.1f} MB", flush=True)


if __name__ == "__main__":
    PAGE, THUMBNAILS, FOOTAGE = map(Path, sys.argv[1:4])
    for folder in ("gifs", "pictures", "videos"):
        (OUT / folder).mkdir(parents=True, exist_ok=True)
    for shape in ("wide", "square"):
        with Image.open(THUMBNAILS / f"thumbnail {shape}.png") as im:
            im.convert("RGB").save(OUT / f"pictures/key-art-{shape}.jpg", quality=92, optimize=True)
    with Image.open(PAGE / "art/guns.png") as im:
        im.convert("RGB").save(OUT / "pictures/all-11-guns.jpg", quality=90, optimize=True)
    with ThreadPoolExecutor(4) as pool:
        jobs = [*(pool.submit(gif, n) for n in GIFS), *(pool.submit(gun, n) for n in GUNS), *(pool.submit(video, v) for v in VIDEOS.items())]
        for job in jobs:
            job.result()

    for name, at in STILLS.items():
        still(name, at)

    sizes = {f.relative_to(OUT).as_posix(): f.stat().st_size for f in sorted(OUT.rglob("*")) if f.is_file()}
    sizes["simple-arsenal-press-kit.zip"] = sum(sizes.values())  # made with the site (press-zip.js), without compression
    (ROOT / "src/data/press-files.json").write_text(json.dumps(sizes, indent=2) + "\n", encoding="utf-8", newline="\n")
    print(f"{len(sizes) - 1} files, {sizes['simple-arsenal-press-kit.zip'] / 1e6:.1f} MB")
