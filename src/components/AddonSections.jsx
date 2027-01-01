import Clip from "./Clip";
import GunStrip from "./GunStrip";
import Img from "./Img";
import RichText from "./RichText";

// Renders one add-on page section and its blocks (block types are listed at the top of data/addons.js).
export default function AddonSection({ section }) {
  return (
    <section className="cs-section" id={section.id}>
      <div className="prose">
        <span className="num">{section.num}</span>
        <h2 className="h2">{section.title}</h2>
        {section.body?.map((p, i) => (
          <p key={i}><RichText text={p} /></p>
        ))}
      </div>
      {section.blocks?.map((block, i) => <Block key={i} block={block} />)}
    </section>
  );
}

function Block({ block }) {
  switch (block.type) {
    case "items":
      return <Items {...block} />;
    case "renders":
      return <Renders {...block} />;
    case "figure":
      return <Figure {...block} />;
    case "pair":
      return (
        <div className="grid-2">
          {block.figures.map((f) => <Figure key={f.img} {...f} half />)}
        </div>
      );
    case "stats":
      return <Stats items={block.items} />;
    case "meters":
      return <Meters items={block.items} />;
    case "features":
      return <Features items={block.items} />;
    case "guns":
      return <GunStrip items={block.items} />;
    case "clips":
      return <Clips items={block.items} />;
    case "clip":
      return <BigClip {...block} />;
    case "materials":
      return <Materials items={block.items} />;
    case "problem":
      return <p className="problem"><RichText text={block.text} /></p>;
    case "callout":
      return <p className="callout"><RichText text={block.text} /></p>;
    default:
      return null;
  }
}

function Items({ items, small }) {
  const cls = ["badge-grid", small && "small", items.length < 5 && "few"].filter(Boolean).join(" ");
  return (
    <div className={cls}>
      {items.map((item) => (
        <div className="badge-card" key={item.img + item.name}>
          <Img src={item.img} alt="" width="64" height="64" />
          <strong>{item.name}</strong>
          {item.note && <span>{item.note}</span>}
        </div>
      ))}
    </div>
  );
}

function Renders({ items, light }) {
  return (
    <div className={`renders${light ? " light" : ""}`}>
      {items.map((item) => (
        <figure key={item.img}>
          <Img src={item.img} alt={`${item.name} render`} />
          <figcaption>{item.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// How wide each kind of figure is shown, for picking a file size
const FULL = "(max-width: 1120px) 100vw, 1072px";
const NARROW = "(max-width: 800px) 100vw, 760px";
const HALF = "(max-width: 600px) 100vw, (max-width: 1120px) 50vw, 524px";

function Figure({ img, alt, caption, pixel, narrow, half }) {
  const cls = ["fig", pixel && "pixel", narrow && "narrow"].filter(Boolean).join(" ");
  return (
    <figure className={cls}>
      <Img src={img} alt={alt} sizes={pixel ? undefined : half ? HALF : narrow ? NARROW : FULL} />
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

export function Stats({ items }) {
  return (
    <div className="stats">
      {items.map((s) => (
        <div className="stat" key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

function Meters({ items }) {
  return (
    <div className="meters">
      {items.map((m) => (
        <div className="meter-row" key={m.label}>
          <b>{m.label}</b>
          <div className="meter" role="img" aria-label={`${m.label}: ${m.value}%`}>
            <i style={{ width: `${m.value}%` }} />
          </div>
          <span>{m.text}</span>
        </div>
      ))}
    </div>
  );
}

function Features({ items }) {
  return (
    <ol className="features">
      {items.map((f) => (
        <li key={f.title}>
          <b>{f.title}</b>
          <span>{f.text}</span>
        </li>
      ))}
    </ol>
  );
}

// Each point on the left, its clip on the right
function Clips({ items }) {
  return (
    <ol className="clips">
      {items.map((c) => (
        <li key={c.clip}>
          <div>
            <h3 className="h3">{c.title}</h3>
            <p>{c.text}</p>
          </div>
          <Clip name={c.clip} alt={c.alt} sizes="(max-width: 600px) 100vw, 520px" />
        </li>
      ))}
    </ol>
  );
}

function BigClip({ clip, alt, caption }) {
  return (
    <figure className="fig">
      <Clip name={clip} alt={alt} sizes={FULL} big />
      <figcaption><RichText text={caption} /></figcaption>
    </figure>
  );
}

function Materials({ items }) {
  return (
    <ul className="materials">
      {items.map((m) => (
        <li key={m.img}>
          <Img src={m.img} alt={m.alt} />
          <b>{m.name}</b>
        </li>
      ))}
    </ul>
  );
}
