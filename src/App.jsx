import { useLayoutEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieNotice from "./components/CookieNotice";

// The Grid keeps one scroll position however you return to it (back button, brand, or browser back),
// so you land where you left it; every add-on page opens at the top (or at its #section).
const scrollKey = (location) => (location.pathname === "/" ? "/" : location.key);

// On a slow connection people scroll before the app has loaded, and ScrollRestoration would send them back to the top then.
// These two sit around it, and keep the place they had.
let place = 0;
function NotePlace() {
  useLayoutEffect(() => { place = window.scrollY; }, []);
}
function KeepPlace() {
  useLayoutEffect(() => { if (place) window.scrollTo({ top: place, behavior: "instant" }); }, []);
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
      <CookieNotice />
      <NotePlace />
      <ScrollRestoration getKey={scrollKey} />
      <KeepPlace />
    </>
  );
}
