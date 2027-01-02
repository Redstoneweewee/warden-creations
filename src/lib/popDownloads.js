import { prefersReducedMotion } from "./slides";

// The download buttons are always on screen, so the page stays where it is and they pop and shine again (styles/addon.css).
// With reduced motion nothing would show, so there a link to #download just goes to them.
export function popDownloads(event) {
  if (prefersReducedMotion()) return;
  event.preventDefault();
  document.querySelectorAll(".dl-btn").forEach((button, i) => {
    const wait = i * 250;
    button.style.animation = "none";
    void button.offsetWidth; // makes the browser notice, so that it starts over
    button.style.animation = "";
    button.style.animationDelay = `${wait}ms`;
    for (const shine of button.getAnimations({ subtree: true }).filter((a) => a.animationName === "dl-shine")) {
      shine.currentTime = shine.effect.getTiming().delay + 300 - wait;
    }
  });
}
