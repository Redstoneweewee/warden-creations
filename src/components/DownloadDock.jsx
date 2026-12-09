// The add-on's download buttons, pinned to the bottom of the screen on every add-on page so they're
// always in reach: one for the resource pack (RES) and one for the behavior pack (BHV).
// An add-on without direct pack links yet gets one button to its MCPEDL or CurseForge page.

function DownloadArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" aria-hidden="true">
      <path d="M12 3v12M6 10l6 6 6-6M4 21h16" />
    </svg>
  );
}

export function PackButtons({ addon, size = "lg" }) {
  const { downloads, links } = addon;
  if (downloads?.res && downloads?.bhv) {
    return (
      <div className={`dl-buttons is-${size}`}>
        <a className="dl-btn" href={downloads.res} target="_blank" rel="noopener noreferrer"
          aria-label={`Download the ${addon.name} resource pack (RES)`}>
          <DownloadArrow />
          <span className="dl-text"><b>Resource Pack</b><small>RES</small></span>
        </a>
        <a className="dl-btn" href={downloads.bhv} target="_blank" rel="noopener noreferrer"
          aria-label={`Download the ${addon.name} behavior pack (BHV)`}>
          <DownloadArrow />
          <span className="dl-text"><b>Behavior Pack</b><small>BHV</small></span>
        </a>
      </div>
    );
  }
  const page = links.mcpedl ?? links.curseforge;
  return (
    <div className={`dl-buttons is-${size}`}>
      <a className="dl-btn" href={page} target="_blank" rel="noopener noreferrer">
        <DownloadArrow />
        <span className="dl-text"><b>Download</b><small>{links.mcpedl ? "MCPEDL" : "CurseForge"}</small></span>
      </a>
    </div>
  );
}

export default function DownloadDock({ addon }) {
  const both = addon.downloads?.res && addon.downloads?.bhv;
  return (
    <aside className="dl-dock" aria-label={`Download ${addon.name}`}>
      <div className="wrap">
        <p className="dl-label">
          <b>Download {addon.name}</b>
          <small>{both ? "Free · install both packs" : "Free for Minecraft Bedrock"}</small>
        </p>
        <PackButtons addon={addon} size="dock" />
      </div>
    </aside>
  );
}
