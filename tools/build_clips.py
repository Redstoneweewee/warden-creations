"""Simple Arsenal's short looping clips, cut from the recorded footage (needs OpenCV, Pillow, and imageio-ffmpeg).
    python tools/build_clips.py "<the SA Footage folder>" [clip names]
Writes public/clips/<name>.av1.mp4 (small, for browsers that can play it), <name>.mp4 (for the rest), and the still
public/img/clips/<name>.webp. Afterwards run build_variants.py. The crafting clip was recorded on
its own (an AK-47 made at the Firearms Workbench), so it isn't rebuilt here.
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
FPS, SIZE = 30, (960, 540)
LEAN = "GIF v0.7/AK-47 lean, headshots, reload - clean take.mp4"

# name: footage, crop (x, y, w, h), parts (from, to, speed), when the still is taken (seconds into the clip)
CLIPS = {
    "headshot": ("Reloads/Script shots/7 AK-47 headshot v0.7 no music - take 2.mp4", (560, 180, 1440, 810), [(2.15, 3.15, 1), (3.15, 3.75, .4), (3.75, 4.3, 1)], 1.45),
    "recoil": ("Reloads/Extras/Reload from empty - M4A1.mp4", (320, 180, 1920, 1080), [(4.0, 6.6, 1)], .9),
    "reload": ("Reloads/Script shots/4 AK-47 reload v0.7 - take 2 BEST.mp4", (0, 0, 2560, 1440), [(3.45, 6.8, 1)], 1.15),
    "flash": (LEAN, (137, 0, 1426, 802), [(1.0, 2.95, .5)], 2.7),
    "sound": ("Reloads/Extras/Third person - AKM.mp4", (320, 200, 1920, 1080), [(4.3, 7.3, 1)], 1.1),
    "scope": ("Reloads/Script shots/7 MK13 headshot v0.7 no music - take 2.mp4", (320, 180, 1920, 1080), [(2.05, 4.75, 1)], .95),
}


def frames(path, parts):
    """The footage at FPS, with each part at its own speed. Also gives each frame's time in the footage."""
    video = cv2.VideoCapture(str(path))
    rate = video.get(cv2.CAP_PROP_FPS)
    times = [a + i * speed / FPS for a, b, speed in parts for i in range(round((b - a) * FPS / speed))]
    at, frame = -1, None
    video.set(cv2.CAP_PROP_POS_FRAMES, start := round(times[0] * rate))
    at = start - 1
    for t in times:
        while at < round(t * rate):
            ok, new = video.read()
            at += 1
            if ok:
                frame = new
        yield t, frame.copy()


# Sound waves: low-poly rings that spread over the ground from the shooter, fainter the farther they get.
# The camera stands 4 blocks in front of the shooter at eye height, looking level.
EYE, AWAY, FOCAL, CENTER, SIDES = 1.62, 4.0, 1163.0, (1290, 720), 12
SHOTS, WAVE_SPEED, REACH = [4.55 + .2 * i for i in range(6)], 7.0, 15.0


def sound_waves(frame, t):
    body = np.zeros(frame.shape[:2], np.uint8)  # the shooter stays in front of the far half
    b, g, r = (frame[640:1196, 1180:1420, i].astype(int) for i in range(3))
    body[640:1196, 1180:1420] = ((r > g * 1.18) | (b > g * 1.12)) * 255
    body[640:780, 1222:1380] = body[780:1196, 1222:1352] = 255
    body = cv2.morphologyEx(body, cv2.MORPH_CLOSE, np.ones((9, 9)))

    def point(radius, angle, up):
        z = AWAY - radius * math.cos(angle)
        return z, (CENTER[0] + FOCAL * radius * math.sin(angle) / z, CENTER[1] + FOCAL * (EYE - up) / z) if z > .35 else None

    color, alpha = np.zeros_like(frame), np.zeros(frame.shape[:2], np.uint8)
    for far in (True, False):
        for shot in SHOTS:
            radius = .5 + (t - shot) * WAVE_SPEED
            if t < shot or radius > REACH:
                continue
            strength = round(205 * (1 - radius / REACH) ** 1.3)
            for k in range(SIDES):
                a, b = (2 * math.pi * (k + i) / SIDES for i in (0, 1))
                if (math.cos((a + b) / 2) < 0) != far:
                    continue
                # A band that stands on the ground: flat sides in two tones
                corners = [point(radius, a, .04), point(radius, b, .04), point(radius, b, .34), point(radius, a, .34)]
                if any(p is None for _, p in corners):
                    continue
                shape = [np.array([(round(x * 16), round(y * 16)) for _, (x, y) in corners], np.int32)]
                cv2.fillPoly(color, shape, (255, 255, 255) if k % 2 else (196, 226, 255), cv2.LINE_8, 4)
                cv2.fillPoly(alpha, shape, strength, cv2.LINE_8, 4)
        if far:
            alpha[body > 0] = 0
    top, left = (int(i.min()) for i in np.nonzero(alpha)) if alpha.any() else (0, 0)
    part = alpha[top:, left:, None].astype(np.uint16)
    frame[top:, left:] = (frame[top:, left:] * (255 - part) + color[top:, left:] * part) // 255
    return frame


def write(name, pictures, still, size=SIZE, crf=(44, 29)):
    """Encodes the pictures (BGR) in both formats, plus the still."""
    pictures = list(pictures)
    (PUBLIC / "clips").mkdir(exist_ok=True)
    (PUBLIC / "img/clips").mkdir(exist_ok=True)
    Image.fromarray(pictures[round(still * FPS)][:, :, ::-1]).save(PUBLIC / f"img/clips/{name}.webp", "WEBP", quality=80, method=6)
    data = b"".join(p.tobytes() for p in pictures)
    source = [FF, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "{}x{}".format(*size), "-r", str(FPS), "-i", "-",
              "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart"]
    jobs = {
        f"{name}.av1.mp4": ["-c:v", "libaom-av1", "-crf", str(crf[0]), "-b:v", "0", "-cpu-used", "5", "-row-mt", "1", "-threads", "6", "-g", "300"],
        f"{name}.mp4": ["-c:v", "libx264", "-crf", str(crf[1]), "-preset", "slower", "-profile:v", "high"],
    }
    for file, options in jobs.items():
        subprocess.run([*source, *options, str(PUBLIC / "clips" / file)], input=data, check=True)
    print(name, f"{len(pictures) / FPS:.1f} s", {f: f"{(PUBLIC / 'clips' / f).stat().st_size // 1024} KB" for f in jobs}, flush=True)


def build(name):
    path, (x, y, w, h), parts, still = CLIPS[name]
    draw = sound_waves if name == "sound" else lambda frame, t: frame
    write(name, (cv2.resize(draw(f, t)[y:y + h, x:x + w], SIZE, interpolation=cv2.INTER_AREA) for t, f in frames(FOOTAGE / path, parts)), still)


if __name__ == "__main__":
    FOOTAGE = Path(sys.argv[1])
    with ThreadPoolExecutor(3) as pool:
        list(pool.map(build, sys.argv[2:] or CLIPS))
