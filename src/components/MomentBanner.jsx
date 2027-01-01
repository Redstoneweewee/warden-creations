import Img from "./Img";
import SlideLink from "./SlideLink";
import { themeVars } from "../lib/themeVars";
import { addonBySlug } from "../data/addons";

// A "Key moments" banner: links straight to one section of an add-on page.
export default function MomentBanner({ moment }) {
  const addon = addonBySlug[moment.slug];
  return (
    <SlideLink className="banner themed" style={themeVars(addon)} to={`/addons/${addon.slug}#${moment.section}`}>
      <div className={`banner-img${moment.fit === "contain" ? " contain" : ""}`}>
        <Img src={moment.img} alt={moment.alt} sizes="(max-width: 800px) 80vw, 240px" />
      </div>
      <div className="banner-content">
        <div className="banner-eyebrow">{moment.eyebrow}</div>
        <h3>{moment.title}</h3>
        <p>{moment.text}</p>
      </div>
      <span className="banner-action">Read more</span>
    </SlideLink>
  );
}
