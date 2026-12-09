// Page slides (styles/transitions.css). The site is one row of pages: the Grid, then the add-ons in page
// order. Moving right along the row slides the new page in from the right; moving left, from the left.
// The add-ons loop (the last one's "Next add-on" is the first), so neighbors are one step apart either way.
import { addons } from "../data/addons";

const ROW = ["/", ...addons.map((a) => `/addons/${a.slug}`)];
const FIRST_ADDON = 1;
const ADDON_COUNT = addons.length;

function place(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return ROW.indexOf(path);
}

export function slideDirection(fromPath, toPath) {
  const from = place(fromPath);
  const to = place(toPath);
  if (from >= FIRST_ADDON && to >= FIRST_ADDON) {
    const step = (to - from + ADDON_COUNT) % ADDON_COUNT;
    if (step === 1) return "forward";
    if (step === ADDON_COUNT - 1) return "back";
  }
  return to > from ? "forward" : "back";
}

export const prefersReducedMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mark <html> with the direction before every page change, including the browser's back and forward
// buttons. Runs as the router's first subscriber, so it lands before React Router starts the view
// transition; the attribute only styles ::view-transition pseudo-elements, so it can stay set between slides.
export function trackSlides(router) {
  // The router's own location keeps the basename (/warden-creations/...); the row is written without it
  const base = router.basename === "/" ? "" : router.basename;
  const strip = (path) => (base && path.startsWith(base) ? path.slice(base.length) || "/" : path);
  let current = strip(router.state.location.pathname);
  router.subscribe((state) => {
    const next = strip(state.location.pathname);
    if (next === current) return;
    document.documentElement.dataset.slide = slideDirection(current, next);
    current = next;
  });
}
