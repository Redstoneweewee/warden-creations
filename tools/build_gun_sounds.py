"""The guns' sound in the gun guide's clips (needs NumPy and imageio-ffmpeg). Run it after build_clips.py:
    python tools/build_gun_sounds.py "<the Simple Arsenal project folder>"
Mixes the add-on's own sound files the way the game plays them for the shooter (Shoot.js, SoundsUtil in Utilities.js) and
adds the mix to public/clips/gun-<gun>*.mp4. The picture isn't touched, and a clip that already has sound gets the new one.
"""
import json
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import imageio_ffmpeg
import numpy as np

FF = imageio_ffmpeg.get_ffmpeg_exe()
CLIPS = Path(__file__).resolve().parent.parent / "public/clips"
RATE, TICK = 48000, .05
FIRST = 1.3 - 7 / 30  # when the first shot goes off in every clip: in the footage, less build_clips.py's FADE
LOUDNESS, PEAK = .12, .62  # the loudest 0.4 s (RMS), and the highest sample (the encoding adds to it)

# Held down: the time between shots (ms), the tick the spray starts on (the second shot), and the tick the trigger is let go
AUTO = {"ak47": (100, 2, 26), "akm": (100, 2, 26), "m4a1": (62.5, 2, 24), "p90": (50, 1, 24), "ump45": (1000 / 9, 3, 28)}
# One shot per click: the ticks of the shots, and what follows each one [ticks later, sound]
BOLT, PUMP = "reload_bolt_pull_{}", "shotgun_reload_cock_{}"
SINGLE = {
    "ar15": ([0, 6, 12, 18], []), "hk417": ([0, 6, 12, 18], []), "desert_eagle": ([0, 9, 18], []),
    "mk13": ([0], [(8, "sniper_" + BOLT.format("toward")), (14, "sniper_" + BOLT.format("away"))]),
    "awm": ([0], [(6, "awm_" + BOLT.format("toward")), (11, "awm_" + BOLT.format("away"))]),
    "remington870": ([0, 26], [(6, PUMP.format("toward")), (12, PUMP.format("away"))]),
}


def sound(name, pick=0):
    """A sound of the pack at its volume and pitch. `pick`: which of its variants."""
    options = SOUNDS[f"firearm.{name}"]["sounds"]
    s = options[pick % len(options)]
    data = subprocess.run([FF, "-v", "error", "-i", str(RP / f"{s['name']}.ogg"), "-ac", "2", "-ar", str(RATE), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    wave, pitch = np.frombuffer(data, np.float32).reshape(-1, 2), s.get("pitch", 1)
    at = np.arange(0, len(wave) - 1, pitch)
    return np.stack([np.interp(at, np.arange(len(wave)), wave[:, c]) for c in (0, 1)], 1) * s.get("volume", 1)


def mix(gun, seconds):
    track = np.zeros((round(seconds * RATE), 2))

    def play(wave, tick):
        start = round((FIRST + tick * TICK) * RATE)
        part = wave[:max(0, len(track) - start)]
        track[start:start + len(part)] += part

    if gun in AUTO:
        period, second, stop = AUTO[gun]
        play(sound(f"{gun}_shoot_fp", 1), 0)
        length = (stop - second) * 50  # ms of spray
        ages = ENDS[gun]
        age = length % period
        if min(age, period - age) < .5:
            age = 0
        spray = sound(f"{gun}_spray_fp")[:round(length / 1000 * RATE)]
        spray[-96:] *= np.linspace(1, 0, 96)[:, None]
        play(spray, second)
        play(sound(f"{gun}_end_{min(range(len(ages)), key=lambda k: abs(ages[k] - age))}_fp"), stop)
    else:
        shots, after = SINGLE[gun]
        for i, tick in enumerate(shots):
            play(sound(f"{gun}_shoot_fp", i + 1), tick)
            for later, name in after:
                play(sound(f"{name}_fp"), tick + later)

    fade = round(.3 * RATE)  # silent where the clip starts over
    track[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 2
    power = np.cumsum((track ** 2).mean(1))
    window = round(.4 * RATE)
    track *= LOUDNESS / np.sqrt((power[window:] - power[:-window]).max() / window)
    knee = PEAK * .7  # peaks over the knee are rounded off below PEAK instead of clipped
    over = np.abs(track) > knee
    track[over] = np.sign(track[over]) * (knee + (PEAK - knee) * np.tanh((np.abs(track[over]) - knee) / (PEAK - knee)))
    return track.astype(np.float32)


def build(gun):
    name = f"gun-{gun.replace('_', '-')}"
    files = [CLIPS / f"{name}{end}.mp4" for end in ("", ".av1", "-small", "-small.av1")]
    info = subprocess.run([FF, "-i", str(files[0]), "-map", "0:v", "-c", "copy", "-f", "null", "-"], capture_output=True, text=True).stderr
    seconds = int(re.findall(r"frame=\s*(\d+)", info)[-1]) / 30
    track = mix(gun, seconds)
    for file in files:
        new = file.with_suffix(".new.mp4")
        subprocess.run([FF, "-v", "error", "-y", "-i", str(file), "-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", "-", "-map", "0:v", "-map", "1:a",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "96k" if "small" in file.name else "128k", "-movflags", "+faststart", str(new)], input=track.tobytes(), check=True)
        new.replace(file)
    print(name, f"{seconds:.2f} s, peak {np.abs(track).max():.2f}", *(f"{f.stat().st_size // 1024} KB" for f in files), flush=True)


if __name__ == "__main__":
    PROJECT = Path(sys.argv[1]) / "packs"
    RP = PROJECT / "RP"
    text = re.sub(r"^\s*//.*$", "", (RP / "sounds/sound_definitions.json").read_text("utf-8"), flags=re.M)
    SOUNDS = json.loads(text)
    SOUNDS = SOUNDS.get("sound_definitions", SOUNDS)
    ends = (PROJECT / "BP/scripts/3Lists/SprayEndList.js").read_text("utf-8")
    ENDS = json.loads(re.search(r"SprayEndAgesMs = (\{.*?\});", ends, re.S)[1])
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(build, [*AUTO, *SINGLE]))
