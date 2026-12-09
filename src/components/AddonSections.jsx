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
          {block.figures.map((f) => <Figure key={f.img} {...f} />)}
        </div>
      );
    case "stats":
      return <Stats items={block.items} />;
    case "meters":
      return <Meters items={block.items} />;
    case "features":
      return <Features items={block.items} />;
    case "gallery":
      return <Gallery items={block.items} />;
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
          <img src={item.img} alt="" width="64" height="64" loading="lazy" decoding="async" />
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
          <img src={item.img} alt={`${item.name} render`} loading="lazy" decoding="async" />
          <figcaption>{item.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Figure({ img, alt, caption, pixel, narrow }) {
  const cls = ["fig", pixel && "pixel", narrow && "narrow"].filter(Boolean).join(" ");
  return (
    <figure className={cls}>
      <img src={img} alt={alt} loading="lazy" decoding="async" />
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

function Gallery({ items }) {
  return (
    <div className="gallery">
      {items.map((g) => (
        <figure key={g.img}>
          <img src={g.img} alt={g.name} loading="lazy" decoding="async" width="900" height="300" />
          <figcaption>
            <b>{g.name}</b>
            <span>{g.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
