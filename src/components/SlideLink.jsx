import { Link, useLocation } from "react-router";
import { prefersReducedMotion } from "../lib/slides";

// An internal link that slides between pages (lib/slides.js picks the direction). A link to the page
// you're already on has nowhere to slide to, so it navigates without a transition.
export default function SlideLink({ to, ...props }) {
  const { pathname } = useLocation();
  const target = typeof to === "string" ? to.split("#")[0].split("?")[0] : to.pathname;
  const slide = target !== pathname && !prefersReducedMotion();
  return <Link to={to} viewTransition={slide} {...props} />;
}
