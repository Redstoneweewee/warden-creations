import { useEffect, useRef, useState } from "react";
import { popDownloads } from "../lib/popDownloads";

// Below 0 if version a is older than b. Compared part by part: 0.10 is newer than 0.9
function compareVersions(a, b) {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const difference = (x[i] ?? 0) - (y[i] ?? 0);
    if (difference) return difference;
  }
  return 0;
}

// For players who come from the QR code in the game, which brings the version they have: /guns?v=0.7
// (packs/BP/scripts/UI/UpdateMessage.js in the add-on). Tells them whether there is a newer one.
export default function VersionCheck({ addon }) {
  const ref = useRef(null);
  const [theirs, setTheirs] = useState(null); // read once the page runs, because the built HTML is the same for everyone

  useEffect(() => {
    const version = new URLSearchParams(window.location.search).get("v");
    if (/^\d{1,4}(\.\d{1,4}){0,2}$/.test(version ?? "")) setTheirs(version);
  }, []);
  useEffect(() => {
    if (theirs && !ref.current.open) ref.current.showModal();
  }, [theirs]);

  if (!theirs) return null;
  const outdated = compareVersions(theirs, addon.version) < 0;
  const close = () => ref.current.close();
  // Without the version in the address, a reload or a shared link doesn't ask again
  const forget = () => window.history.replaceState(window.history.state, "", window.location.pathname + window.location.hash);

  return (
    <dialog className="version-check" ref={ref} onClose={forget} aria-labelledby="version-check-title"
      onClick={(event) => { if (event.target === ref.current) close(); }}>
      <div>
        <h2 id="version-check-title">{outdated ? `Version ${addon.version} is out!` : "You're up to date!"}</h2>
        <p>
          {outdated
            ? <>You have version <b>{theirs}</b>. Download both packs again to get the new one.</>
            : <>You have version <b>{theirs}</b>, the newest {addon.name}.</>}
        </p>
        <div className="version-check-buttons">
          {outdated ? (
            <>
              <a href="#download" onClick={(event) => { close(); popDownloads(event); }}>Get version {addon.version}</a>
              <button type="button" onClick={close}>Not now</button>
            </>
          ) : (
            <button type="button" className="is-main" onClick={close}>Got it!</button>
          )}
        </div>
      </div>
    </dialog>
  );
}
