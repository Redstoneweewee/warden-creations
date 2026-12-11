import SlideLink from "./SlideLink";
import { TileSlant } from "./Icon";
import { themeVars } from "../lib/themeVars";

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
        <img
          src={addon.tile ?? addon.cover}
          alt=""
          style={addon.tileFocus ? { objectPosition: addon.tileFocus } : undefined}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
        />
        <TileSlant />
      </div>
      <span className="view">View add-on</span>
    </SlideLink>
  );
}
