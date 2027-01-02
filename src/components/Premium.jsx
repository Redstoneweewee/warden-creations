import Clip from "./Clip";
import Img from "./Img";
import RichText from "./RichText";
import { popDownloads } from "../lib/popDownloads";

const ROOT = import.meta.env.BASE_URL;

// Makes it plain that the page's downloads are the Premium Pack, not the Base Pack: a gold banner with a clip of what only
// Premium can do, and the same two cards as on the add-on's CurseForge page (tools/build_packs.py).
export default function Premium({ addon }) {
  const { text, clip, clipAlt, cards } = addon.premium;
  return (
    <section className="premium" id="premium" aria-labelledby="premium-title">
      <div className="premium-banner">
        <div>
          <p className="premium-kicker">These downloads are the free</p>
          <h2 id="premium-title">Premium Pack</h2>
          <p className="premium-text"><RichText text={text} /></p>
        </div>
        <Clip name={clip} alt={clipAlt} sizes="(max-width: 700px) 100vw, 560px" />
      </div>
      <div className="packs">
        <a href="#download" onClick={popDownloads}><Img src={`${ROOT}img/${cards.premium.img}`} alt={cards.premium.alt} sizes="406px" /></a>
        <a href={`${addon.links.curseforge}/files`} target="_blank" rel="noopener noreferrer">
          <Img src={`${ROOT}img/${cards.base.img}`} alt={cards.base.alt} sizes="406px" />
        </a>
      </div>
    </section>
  );
}
