import Seo from "../components/Seo";
import SlideLink from "../components/SlideLink";

export default function NotFound() {
  return (
    <main id="main" className="wrap not-found">
      <Seo title="Page not found · Warden Creations" />
      <p className="eyebrow">404</p>
      <h1 className="h1">This chunk didn't generate</h1>
      <p className="lede">The page you're looking for isn't here. Every add-on is on the Grid.</p>
      <div className="link-chips">
        <SlideLink to="/">See all add-ons</SlideLink>
      </div>
    </main>
  );
}
