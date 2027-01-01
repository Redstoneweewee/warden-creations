import { Outlet, ScrollRestoration } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieNotice from "./components/CookieNotice";

// The Grid keeps one scroll position however you return to it (back button, brand, or browser back),
// so you land where you left it; every add-on page opens at the top (or at its #section).
const scrollKey = (location) => (location.pathname === "/" ? "/" : location.key);

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
      <CookieNotice />
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}
