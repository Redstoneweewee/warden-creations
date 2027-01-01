// Clips load one at a time, those on screen first, so a slow connection finishes the one being looked at instead of
// sharing itself between several.
const waiting = new Set();
let loading = false;

const onScreen = ({ element }) => {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

function next() {
  if (loading || !waiting.size) return;
  const clip = [...waiting].find(onScreen) ?? [...waiting][0];
  waiting.delete(clip);
  loading = true;
  fetch(clip.url, { signal: clip.cancel.signal })
    .then((answer) => (answer.ok ? answer.blob() : Promise.reject(answer)))
    .then((file) => !clip.cancel.signal.aborted && clip.done(URL.createObjectURL(file)))
    .catch(() => {}) // the still stays, and it tries again the next time the clip is near
    .finally(() => {
      loading = false;
      next();
    });
}

// Loads the clip at `url` when it's its turn, and hands `done` an address to play it from. Returns how to cancel it.
export function loadClip(element, url, done) {
  const clip = { element, url, done, cancel: new AbortController() };
  waiting.add(clip);
  queueMicrotask(next); // once every clip that just came near is in line
  return () => {
    waiting.delete(clip);
    clip.cancel.abort();
  };
}
