import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";
import { chooseAnalytics, useAnalyticsChoice } from "../lib/analytics";

const GAP = 16; // from the edges of the screen (base.css)

// A small card in the corner for visitors in Europe, until they answer. The page works normally around it.
export default function CookieNotice() {
  const asking = useAnalyticsChoice() === "ask";
  const { pathname } = useLocation();
  const ref = useRef(null);

  // The download bar on add-on pages moves with the page: when it reaches the card's corner, the card sits above it
  useLayoutEffect(() => {
    if (!asking) return;
    let frame = 0;
    const place = () => {
      frame = 0;
      const card = ref.current;
      const bar = document.querySelector(".dl-bar")?.getBoundingClientRect();
      const screen = document.documentElement.clientHeight;
      const meets = bar && bar.top < screen && bar.bottom > screen - GAP - card.offsetHeight;
      card.style.bottom = `${meets ? screen - bar.top + 4 : GAP}px`;
    };
    const schedule = () => { frame ||= requestAnimationFrame(place); };
    place();
    const resized = new ResizeObserver(schedule); // pictures and text settling in move the bar too
    resized.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [asking, pathname]);

  if (!asking) return null;
  return (
    <section className="cookie-note" aria-label="Cookies" ref={ref}>
      <p>Okay to count your visit with Google Analytics cookies?</p>
      <div>
        <button type="button" onClick={() => chooseAnalytics("denied")}>No thanks</button>
        <button type="button" onClick={() => chooseAnalytics("granted")}>Okay</button>
      </div>
    </section>
  );
}
