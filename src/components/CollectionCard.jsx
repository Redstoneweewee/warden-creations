import Img from "./Img";
import SlideLink from "./SlideLink";
import { TileSlant } from "./Icon";
import { themeVars } from "../lib/themeVars";

// An add-on in the Grid's equipment collection (the portfolio's "More work" cards, with key art).
export default function CollectionCard({ addon }) {
  return (
    <SlideLink className="proof-card themed" style={themeVars(addon)} to={`/addons/${addon.slug}`}>
      <div className="proof-image">
        <Img src={addon.cover} alt="" sizes="(max-width: 600px) 80vw, (max-width: 900px) 50vw, 360px" />
        <TileSlant />
      </div>
      <span className="proof-label">{addon.eyebrow}</span>
      <h3>{addon.name}</h3>
      <p>{addon.blurb}</p>
      <span className="card-action">View add-on</span>
    </SlideLink>
  );
}
