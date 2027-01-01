import { useLocation } from "react-router";
import Img from "./Img";
import SlideLink from "./SlideLink";
import VolumeControl from "./VolumeControl";
import { BackIcon, ExternalIcon, GridIcon, PlayIcon } from "./Icon";
import { music, site } from "../data/site";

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
          <Img className="mark" src={site.logo} alt="" width="32" height="32" sizes="32px" loading="eager" />
          <span className="brand-name">{site.name}</span>
        </SlideLink>
        <nav className="view-toggle" aria-label="Site">
          <SlideLink to="/" aria-current={home ? "page" : undefined} aria-label="All add-ons">
            <GridIcon />
            <span>Add-ons</span>
          </SlideLink>
          <a className="yt" href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="Warden Creations on YouTube">
            <PlayIcon />
            <span>YouTube</span>
            <ExternalIcon />
          </a>
          {music.enabled && <VolumeControl />}
        </nav>
      </div>
    </header>
  );
}
