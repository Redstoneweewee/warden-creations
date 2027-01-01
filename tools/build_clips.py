"""Simple Arsenal's looping clips, cut from the recorded footage (needs OpenCV, Pillow, and imageio-ffmpeg).
    python tools/build_clips.py "<the SA Footage folder>" [clip names]
Writes to public/clips, each in AV1 (.av1.mp4, the smallest) and H.264 (.mp4, plays everywhere): <name>, and <name>-small
for phones and slow connections. <name>.webp is a light animated picture for when a browser won't start videos by itself
(battery saver). The still goes to public/img/clips/<name>.webp.
Afterwards run build_variants.py. The crafting clip was recorded on its own (an AK-47 made at the Firearms Workbench),
so it isn't rebuilt here.
"""
import math
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image

FF = imageio_ffmpeg.get_ffmpeg_exe()
PUBLIC = Path(__file__).resolve().parent.parent / "public"
FPS, SIZE, SMALL, FADE = 30, (960, 540), (704, 396), 7  # FADE: how many pictures the end takes to blend into the start
NEW, GAME = "Website clips/{}.mp4", (0, 0, 1530, 860)

# name: footage, crop (x, y, w, h), from and to in seconds (starting with the FADE), when the still is taken (seconds into the clip)
CLIPS = {
    "headshot": ("Reloads/Script shots/7 AK-47 headshot v0.7 no music - take 2.mp4", (560, 180, 1440, 810), 2.12, 4.45, 1),
    "flash": ("GIF v0.7/AK-47 lean, headshots, reload - clean take.mp4", (137, 0, 1426, 802), .6, 3.35, 1.25),
    "spread": (NEW.format("spread"), GAME, 0, 6.4, 5.5),
    "reload": (NEW.format("reload"), GAME, 0, 6.6, 2.6),
    "scopes": (NEW.format("scopes"), GAME, 0, 9.4, 6.9),
    "sound": (NEW.format("sound"), (150, 84, 1344, 756), 0, 4.6, 1.75),
    "premium": (PUBLIC / "clips/crafting.mp4", (480, 255, 800, 450), 7.5, 13.5, 2.8),  # the crafting clip's key moment, up close
    # One per gun, for the gun guide
    **{f"gun-{gun}": (NEW.format(f"gun-{gun}"), GAME, 0, end, still) for gun, end, still in [
        ("ak47", 3.5, 1.5), ("akm", 3.5, 1.5), ("m4a1", 3.4, 1.5), ("ar15", 3.8, 1.25), ("hk417", 3.8, .8), ("p90", 3.4, 1.5),
        ("ump45", 3.6, 1.5), ("mk13", 4.0, .9), ("awm", 4.0, .9), ("remington870", 4.5, 1.05), ("desert-eagle", 3.8, .85),
    ]},
}


def frames(path, start, end):
    """The footage at FPS, with each frame's time."""
    video = cv2.VideoCapture(str(path))
    rate = video.get(cv2.CAP_PROP_FPS)
    at, frame = round(start * rate) - 1, None
    video.set(cv2.CAP_PROP_POS_FRAMES, at + 1)
    for t in np.arange(start, end, 1 / FPS):
        while at < round(t * rate):
            ok, new = video.read()
            at += 1
            if ok:
                frame = new
        yield t, frame.copy()


# Sound waves: low-poly rings that spread over the ground from the shooter to the second player, fainter the farther they
# get. The camera was placed by command, so a spot in the world has an exact spot in the picture.
CAMERA, LOOKS_AT, FOCAL = np.array([-1004.6, 73.7, -6.5]), np.array([-1011.5, 72, -6.5]), 450 / math.tan(math.radians(30))
SHOOTER, GROUND, SIDES = (-1012, -2.2), 71, 14
SHOTS, WAVE_SPEED, REACH = [1.18 + .2 * i for i in range(5)], 9.0, 13.0
AHEAD = (LOOKS_AT - CAMERA) / np.linalg.norm(LOOKS_AT - CAMERA)
RIGHT = np.cross(AHEAD, [0, 1, 0]) / np.linalg.norm(np.cross(AHEAD, [0, 1, 0]))
UP = np.cross(RIGHT, AHEAD)


def sound_waves(frame, t, empty):
    # The players stay in front of the waves: whatever differs from the empty field and isn't grass (their shadows)
    b, g, r = (frame[:, :, i].astype(int) for i in range(3))
    body = (np.abs(frame.astype(int) - empty).max(axis=2) > 26) & (g - np.maximum(r, b) < 14)
    body = cv2.morphologyEx(body.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5))) > 0
    body[545:] = False  # nobody stands this close

    def point(radius, angle, height):
        spot = np.array([SHOOTER[0] + radius * math.cos(angle), GROUND + height, SHOOTER[1] + radius * math.sin(angle)]) - CAMERA
        depth = spot @ AHEAD
        return depth, (800 + FOCAL * (spot @ RIGHT) / max(depth, .1), 450 - FOCAL * (spot @ UP) / max(depth, .1))

    color, alpha = np.zeros_like(frame), np.zeros(frame.shape[:2], np.uint8)
    for shot in SHOTS:
        radius = .6 + (t - shot) * WAVE_SPEED
        if t < shot or radius > REACH:
            continue
        for k in range(SIDES):
            a, c = (2 * math.pi * (k + i) / SIDES for i in (0, 1))
            # A band that stands on the ground: flat sides in two tones
            corners = [point(radius, a, .03), point(radius, c, .03), point(radius, c, .4), point(radius, a, .4)]
            near = min(depth for depth, _ in corners)
            if near < 2.2:
                continue
            strength = round(225 * (1 - radius / REACH) ** .8 * min(1, (near - 2.2) / 2.5))
            shape = [np.array([(round(x * 16), round(y * 16)) for _, (x, y) in corners], np.int32)]
            cv2.fillPoly(color, shape, (255, 255, 255) if k % 2 else (255, 232, 205), cv2.LINE_8, 4)
            cv2.fillPoly(alpha, shape, strength, cv2.LINE_8, 4)
    alpha[body] = 0
    part = alpha[:, :, None].astype(np.uint16)
    return ((frame * (255 - part) + color * part) // 255).astype(np.uint8)


def ammo_up_close(frame):
    """The game's own ammo counter, magnified in the corner, so it's plain that there's ammo left."""
    counter = cv2.resize(frame[768:858, 1052:1344], None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
    counter = cv2.copyMakeBorder(counter, 5, 5, 5, 5, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    h, w = counter.shape[:2]
    frame[36:36 + h, -36 - w:-36] = counter
    return frame


def loop(pictures):
    """Blends the end into the lead-in, so the clip starts over without a jump."""
    lead, clip = pictures[:FADE], pictures[FADE:]
    for i, first in enumerate(lead):
        part = (i + 1) / (FADE + 1)
        clip[i - FADE] = cv2.addWeighted(clip[i - FADE], 1 - part, first, part, 0)
    return clip


def write(name, pictures, still, size=SIZE, small=SMALL):
    """Encodes the pictures (BGR) in every format, plus the still."""
    (PUBLIC / "clips").mkdir(exist_ok=True)
    (PUBLIC / "img/clips").mkdir(exist_ok=True)
    Image.fromarray(pictures[round(still * FPS)][:, :, ::-1]).save(PUBLIC / f"img/clips/{name}.webp", "WEBP", quality=80, method=6)
    data = b"".join(p.tobytes() for p in pictures)
    source = [FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "{}x{}".format(*size), "-r", str(FPS), "-i", "-"]
    video = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", "-g", "300"]
    jobs = {f"{name}.webp": ["-vf", "fps=15,scale=480:-2:flags=area", "-c:v", "libwebp_anim", "-quality", "45", "-compression_level", "5", "-loop", "0"]}
    for end, (w, h), av1, h264 in [("", size, 42, 27), ("-small", small, 40, 27)]:
        scale = ["-vf", f"scale={w}:{h}:flags=area:out_color_matrix=bt709:out_range=tv,format=yuv420p", *video]
        jobs[f"{name}{end}.av1.mp4"] = [*scale, "-c:v", "libaom-av1", "-crf", str(av1), "-b:v", "0", "-cpu-used", "5", "-row-mt", "1", "-threads", "4"]
        jobs[f"{name}{end}.mp4"] = [*scale, "-c:v", "libx264", "-crf", str(h264), "-preset", "veryslow", "-profile:v", "high", "-threads", "4"]
    for file, options in jobs.items():
        subprocess.run([*source, *options, str(PUBLIC / "clips" / file)], input=data, check=True)
    print(name, f"{len(pictures) / FPS:.1f} s", *(f"{f[len(name):]} {(PUBLIC / 'clips' / f).stat().st_size // 1024} KB" for f in jobs), flush=True)


def build(name):
    path, (x, y, w, h), start, end, still = CLIPS[name]
    pictures = []
    if name == "sound":
        empty = next(frames(FOOTAGE / NEW.format("plate"), .2, 1))[1].astype(int)
    for t, frame in frames(FOOTAGE / path, start, end):
        if name == "sound":
            frame = sound_waves(frame, t, empty)
        if name == "reload":
            frame = ammo_up_close(frame)
        pictures.append(cv2.resize(frame[y:y + h, x:x + w], SIZE, interpolation=cv2.INTER_AREA))
    write(name, loop(pictures), still)


if __name__ == "__main__":
    FOOTAGE = Path(sys.argv[1])
    with ThreadPoolExecutor(5) as pool:
        list(pool.map(build, sys.argv[2:] or CLIPS))
