import Img from "./Img";
import SlideLink from "./SlideLink";
import { TileSlant } from "./Icon";
import { themeVars } from "../lib/themeVars";

// How wide the art is shown. Phones ask for a bit less than full width: sharp enough, and far fewer bytes.
const SIZES = {
  half: "(max-width: 600px) 80vw, (max-width: 900px) 50vw, 560px",
  third: "(max-width: 600px) 80vw, (max-width: 900px) 50vw, 400px",
};

// A featured add-on on the Grid's bento. size: "half" (two per row) or "third" (three per row).
export default function AddonTile({ addon, size, priority = false }) {
  return (
    <SlideLink className={`tile tile-${size} themed`} style={themeVars(addon)} to={`/addons/${addon.slug}`}>
      <div>
        <p className="eyebrow">{addon.eyebrow}</p>
        <h3>{addon.name}</h3>
        <p>{addon.blurb}</p>
      </div>
      <div className="tile-img">
        <Img
          src={addon.tile ?? addon.cover} alt="" sizes={SIZES[size]} priority={priority}
          style={addon.tileFocus ? { objectPosition: addon.tileFocus } : undefined}
        />
        <TileSlant />
      </div>
      <span className="view">View add-on</span>
    </SlideLink>
  );
}
