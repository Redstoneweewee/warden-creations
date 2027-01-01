import { chooseAnalytics, useAnalyticsChoice } from "../lib/analytics";

// A small card in the corner for visitors in Europe, until they answer. The page works normally around it.
export default function CookieNotice() {
  if (useAnalyticsChoice() !== "ask") return null;
  return (
    <section className="cookie-note" aria-label="Cookies">
      <p>Okay to count your visit with Google Analytics cookies?</p>
      <div>
        <button type="button" onClick={() => chooseAnalytics("denied")}>No thanks</button>
        <button type="button" onClick={() => chooseAnalytics("granted")}>Okay</button>
      </div>
    </section>
  );
}
