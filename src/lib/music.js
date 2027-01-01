// Looping background music. One player for the whole visit, so it keeps going between pages.
//
// Browsers block sound until the visitor interacts with the page, so startMusic() tries right away
// and otherwise starts on the first click, tap, or key press.

const SRC = `${import.meta.env.BASE_URL}audio/runaway.mp3`;
const STORAGE_KEY = "music-level";
export const DEFAULT_VOLUME = 0.5;

// The track is mastered loud: turn it down 15 dB first, then apply the visitor's volume on top
const TRIM = 10 ** (-15 / 20);

// The slider is curved: halfway plays at 7% of the trimmed level, and 100% is still the full level.
// (Loudness is heard on a curve, so a straight slider feels loud almost everywhere.)
const CURVE = Math.log(0.07) / Math.log(0.5);
const toGain = (level) => level ** CURVE * TRIM;

const GESTURES = ["pointerdown", "pointerup", "click", "keydown"];

let volume = readVolume(); // 0 to 1, the slider
let audio = null;
let context = null;
let gain = null;
let waitingForGesture = false;
const holds = new Set(); // videos that are playing: music pauses until they stop
const listeners = new Set();

function readVolume() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const value = saved === null ? NaN : Number(saved);
    return value >= 0 && value <= 1 ? value : DEFAULT_VOLUME;
  } catch {
    return DEFAULT_VOLUME; // storage blocked
  }
}

const shouldPlay = () => volume > 0 && holds.size === 0 && !document.hidden;

// The volume goes through a gain node because iPhones ignore audio.volume
function setup() {
  audio = new Audio(SRC);
  audio.loop = true;
  audio.preload = "none"; // nothing downloads until it can play
  context = new AudioContext();
  gain = context.createGain();
  gain.gain.value = toGain(volume);
  context.createMediaElementSource(audio).connect(gain).connect(context.destination);
}

async function sync() {
  if (!audio) return;
  if (!shouldPlay()) {
    audio.pause();
    return;
  }
  try {
    // resume() stays pending while the browser blocks sound, so it isn't awaited
    if (context.state !== "running") context.resume().catch(() => {});
    await audio.play();
    if (context.state === "running") stopWaiting();
    else waitForGesture();
  } catch (error) {
    // NotAllowedError: blocked until a gesture. AbortError: paused again before it started.
    if (error.name === "NotAllowedError") waitForGesture();
  }
}

function waitForGesture() {
  if (waitingForGesture) return;
  waitingForGesture = true;
  GESTURES.forEach((type) => window.addEventListener(type, sync, { capture: true, passive: true }));
}

function stopWaiting() {
  if (!waitingForGesture) return;
  waitingForGesture = false;
  GESTURES.forEach((type) => window.removeEventListener(type, sync, { capture: true }));
}

export function startMusic() {
  if (audio || !window.AudioContext) return;
  setup();
  context.addEventListener("statechange", () => {
    if (context.state === "running" && !audio.paused) stopWaiting();
  });
  document.addEventListener("visibilitychange", sync); // quiet while the tab is in the background
  waitForGesture();
  sync();
}

export const getVolume = () => volume;

export function setVolume(next) {
  volume = Math.min(Math.max(next, 0), 1);
  try {
    localStorage.setItem(STORAGE_KEY, String(volume));
  } catch {
    // storage blocked: the volume lasts for this visit
  }
  // A short ramp, so dragging the slider never clicks
  gain?.gain.setTargetAtTime(toGain(volume), context.currentTime, 0.02);
  sync();
  listeners.forEach((notify) => notify());
}

export function subscribeVolume(notify) {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

// Pause the music while `key` (a video) is playing
export function holdMusic(key, held) {
  if (held) holds.add(key);
  else holds.delete(key);
  sync();
}
