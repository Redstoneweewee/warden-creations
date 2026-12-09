import { useEffect } from "react";
import { prefersReducedMotion } from "../lib/slides";

// Writes scroll progress to the banner's --p (0 at the top, 1 once it has scrolled past);
// styles/addon.css fades the art into the page with it.
export default function useBannerFade(ref) {
  useEffect(() => {
    const banner = ref.current;
    if (!banner || prefersReducedMotion()) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const p = Math.min(Math.max(window.scrollY / banner.offsetHeight, 0), 1);
      banner.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref]);
}
