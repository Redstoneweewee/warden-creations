// The add-on's one set of download buttons: a bar under the title that is always on screen.
// It waits at the bottom of the screen until the page scrolls to its spot (on short screens),
// then pins itself under the header once the page scrolls past it.
// One button for the resource pack (RES) and one for the behavior pack (BHV); an add-on without
// direct pack links yet gets one button to its MCPEDL or CurseForge page.
import { useEffect, useRef, useState } from "react";

// Matches the header's height (64px plus its 1px border) and the bar's `top` in addon.css
const HEADER_H = 65;

function DownloadArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" aria-hidden="true">
      <path d="M12 3v12M6 10l6 6 6-6M4 21h16" />
    </svg>
  );
}

const packName = ({ name, premium }) => (premium ? `${name} Premium` : name);

function PackButtons({ addon }) {
  const { downloads, links } = addon;
  const pack = packName(addon);
  const kind = addon.premium ? "Premium " : "";
  if (downloads?.res && downloads?.bhv) {
    return (
      <div className="dl-buttons">
        <a className="dl-btn" href={downloads.res} target="_blank" rel="noopener noreferrer"
          aria-label={`Download ${kind}RES Pack: the ${pack} resource pack`}>
          <DownloadArrow />
          <span className="dl-text"><b>Download</b><small>{kind}RES Pack</small></span>
        </a>
        <a className="dl-btn" href={downloads.bhv} target="_blank" rel="noopener noreferrer"
          aria-label={`Download ${kind}BHV Pack: the ${pack} behavior pack`}>
          <DownloadArrow />
          <span className="dl-text"><b>Download</b><small>{kind}BHV Pack</small></span>
        </a>
      </div>
    );
  }
  const page = links.mcpedl ?? links.curseforge;
  return (
    <div className="dl-buttons">
      <a className="dl-btn" href={page} target="_blank" rel="noopener noreferrer">
        <DownloadArrow />
        <span className="dl-text"><b>Download</b><small>on {links.mcpedl ? "MCPEDL" : "CurseForge"}</small></span>
      </a>
    </div>
  );
}

export default function DownloadBar({ addon }) {
  const startRef = useRef(null);
  const endRef = useRef(null);
  // "top": pinned under the header; "bottom": waiting at the bottom of the screen; "": in its spot
  const [pinned, setPinned] = useState("");

  // Measured on every scroll frame (an IntersectionObserver misses a fast scroll that jumps
  // clean past the bar, since nothing ever crosses the screen's edge)
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (startRef.current.getBoundingClientRect().top < HEADER_H) setPinned("top");
      else if (endRef.current.getBoundingClientRect().top > window.innerHeight) setPinned("bottom");
      else setPinned("");
    };
    const schedule = () => { frame ||= requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const both = addon.downloads?.res && addon.downloads?.bhv;
  return (
    <>
      <div className="dl-sentinel" id="download" ref={startRef} aria-hidden="true" />
      <aside className={`dl-bar${pinned ? ` is-pinned-${pinned}` : ""}`} aria-label={`Download ${addon.name}`}>
        <div className="dl-card">
          <p className="dl-label">
            <b>{packName(addon)}{addon.version && ` ${addon.version}`}</b>
            <small>{both ? "Free · install both packs" : "Free for Minecraft Bedrock"}</small>
          </p>
          <PackButtons addon={addon} />
        </div>
      </aside>
      <div className="dl-sentinel-end" ref={endRef} aria-hidden="true" />
    </>
  );
}
