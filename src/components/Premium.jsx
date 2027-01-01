import Clip from "./Clip";
import { CheckIcon, CrossIcon, ExternalIcon, StarIcon } from "./Icon";
import Img from "./Img";
import RichText from "./RichText";

// Makes it plain that the page's downloads are the Premium Pack, not the Base Pack: the badge in the download bar, and
// right under it a gold banner with a clip of what only Premium can do, and the two packs side by side.
export function PremiumBadge() {
  return <p className="premium-badge"><StarIcon /> Premium Pack <span>Free</span></p>;
}

export default function Premium({ addon }) {
  const { text, clip, clipAlt, features } = addon.premium;
  return (
    <section className="premium" id="premium" aria-labelledby="premium-title">
      <div className="premium-banner">
        <div>
          <p className="premium-kicker">These downloads are the</p>
          <h2 id="premium-title"><StarIcon /> Premium Pack</h2>
          <p className="premium-text"><RichText text={text} /></p>
          <p className="premium-free">100% free</p>
        </div>
        <Clip name={clip} alt={clipAlt} sizes="(max-width: 700px) 100vw, 560px" />
      </div>
      <div className="packs">
        <Pack gold title="Premium Pack" tag="You get this one here" features={features} />
        <Pack title="Base Pack" tag="Not on this page" features={features.map((f) => ({ ...f, off: !f.base }))} />
      </div>
      <p className="premium-base">
        Only want the guns?{" "}
        <a href={addon.links.curseforge} target="_blank" rel="noopener noreferrer">Get the Base Pack on CurseForge<ExternalIcon /></a>
      </p>
    </section>
  );
}

function Pack({ gold, title, tag, features }) {
  return (
    <div className={`pack${gold ? " gold" : ""}`}>
      <h3>{gold && <StarIcon />}{title}</h3>
      <p>{tag}</p>
      <ul>
        {features.map(({ name, img, off }) => (
          <li key={name} data-off={off || undefined}>
            <span className="pack-art"><Img src={img} alt="" /></span>
            <span>{off && <span className="sr-only">Can't: </span>}{name}</span>
            {off ? <CrossIcon /> : <CheckIcon />}
          </li>
        ))}
      </ul>
    </div>
  );
}
