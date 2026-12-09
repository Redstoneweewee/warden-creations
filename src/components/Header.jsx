import { useLocation } from "react-router";
import SlideLink from "./SlideLink";
import { BackIcon, ExternalIcon, GridIcon, PlayIcon } from "./Icon";
import { site } from "../data/site";

export default function Header() {
  const { pathname } = useLocation();
  const home = pathname === "/";

  return (
    <header className="site-header">
      <div className="wrap">
        {!home && (
          <SlideLink className="back-btn" to="/" aria-label="Back to all add-ons" title="Back to all add-ons">
            <BackIcon />
          </SlideLink>
        )}
        <SlideLink className="brand" to="/">
          <img className="mark" src={site.logo} alt="" width="32" height="32" />
          <span className="brand-name">{site.name}</span>
        </SlideLink>
        <nav className="view-toggle" aria-label="Site">
          <SlideLink to="/" aria-current={home ? "page" : undefined}>
            <GridIcon />
            <span>Add-ons</span>
          </SlideLink>
          <a className="yt" href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="Warden Creations on YouTube">
            <PlayIcon />
            <span>YouTube</span>
            <ExternalIcon />
          </a>
        </nav>
      </div>
    </header>
  );
}
