// Google Analytics (GA4), on the live site only. It loads after the page has finished and the browser is
// idle, so it never slows a page down. Visitors in Europe are asked first (components/CookieNotice.jsx),
// and nothing loads for them unless they accept.
// Google counts page changes and clicks on outside links (downloads included) on its own: "Enhanced
// measurement" in the property's web stream.
import { useSyncExternalStore } from "react";
import { site } from "../data/site";

const STORAGE_KEY = "analytics-choice";
const NO_ADS = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

// The places that want consent first. The time zone decides who's asked: it needs no lookup service, and
// Google's own location check (the region list) keeps cookies off for anyone it misses.
const ASK_FIRST = ["AT", "BE", "BG", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GB", "GR", "HR", "HU", "IE",
  "IS", "IT", "LI", "LT", "LU", "LV", "MT", "NL", "NO", "PL", "PT", "RO", "SE", "SI", "SK"];
const EUROPE = /^(Europe\/|Arctic\/Longyearbyen|Atlantic\/(Azores|Canary|Faroe|Faeroe|Madeira|Reykjavik)|Asia\/(Famagusta|Nicosia)|Africa\/Ceuta)/;

// "off": no analytics here, or nobody to ask; "ask"; or the visitor's answer, "granted" or "denied"
let choice = "off";
let loaded = false;
const listeners = new Set();

// gtag.js only understands `arguments` objects, not arrays
function gtag() { window.dataLayer.push(arguments); }

function load() {
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  gtag("consent", "default", { ...NO_ADS, analytics_storage: "denied", region: ASK_FIRST });
  gtag("consent", "default", { ...NO_ADS, analytics_storage: "granted" });
  if (choice === "granted") gtag("consent", "update", { analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", site.analyticsId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
  document.head.append(script);
}

export function startAnalytics() {
  if (!site.analyticsId || window.location.origin !== site.url) return;
  if (EUROPE.test(Intl.DateTimeFormat().resolvedOptions().timeZone)) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      choice = saved === "granted" || saved === "denied" ? saved : "ask";
    } catch {
      return; // storage blocked: the answer couldn't be remembered, so don't ask or count
    }
    if (choice !== "granted") return;
  }
  // At most 2 seconds: a busy page or a background tab may not go idle for a long time. (Safari has no idle signal.)
  const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 200));
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}

// The visitor's answer; "ask" shows the notice again
export function chooseAnalytics(next) {
  choice = next;
  if (next !== "ask") localStorage.setItem(STORAGE_KEY, next);
  if (next === "granted") {
    window[`ga-disable-${site.analyticsId}`] = false;
    load();
  }
  if (next === "denied") {
    // Changed their mind: stop counting and remove Google's cookies
    window[`ga-disable-${site.analyticsId}`] = true;
    document.cookie.split("; ").map((c) => c.split("=")[0]).filter((name) => name.startsWith("_ga"))
      .forEach((name) => { document.cookie = `${name}=; max-age=0; path=/; domain=.${window.location.hostname}`; });
  }
  listeners.forEach((notify) => notify());
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};
export const useAnalyticsChoice = () => useSyncExternalStore(subscribe, () => choice, () => "off");
