import AddonTile from "../components/AddonTile";
import CollectionCard from "../components/CollectionCard";
import MomentBanner from "../components/MomentBanner";
import Icon from "../components/Icon";
import { featured, collection } from "../data/addons";
import { contacts, heroLines, lede, madeWith, moments, numbers, site } from "../data/site";

// Bento sizes for the five featured add-ons, in order: one large, one tall, then a row of three.
const SIZES = ["xl", "tall", "third", "third", "third"];

export default function Home() {
  return (
    <main id="main">
      <title>Warden Creations · Minecraft Bedrock Add-ons</title>
      <section className="wrap classic-hero">
        <h1 className="hero-title">
          {heroLines[0]}
          <br /> {heroLines[1]}
        </h1>
        <p className="lede">{lede}</p>
      </section>

      <section className="wrap" id="addons" aria-labelledby="addons-title">
        <div className="section-head">
          <h2 className="h2" id="addons-title">Featured add-ons</h2>
        </div>
        <div className="bento">
          {featured.map((addon, i) => (
            <AddonTile key={addon.slug} addon={addon} size={SIZES[i]} priority={i < 2} />
          ))}
        </div>
      </section>

      <section className="wrap" id="collection" aria-labelledby="collection-title">
        <div className="section-head">
          <h2 className="h2" id="collection-title">The equipment collection</h2>
          <p>Standalone armor and tool sets, each compatible with any other add-on</p>
        </div>
        <div className="proof-grid">
          {collection.map((addon) => (
            <CollectionCard key={addon.slug} addon={addon} />
          ))}
        </div>
      </section>

      <section className="wrap" id="about" aria-labelledby="about-title">
        <div className="section-head">
          <h2 className="h2" id="about-title">About</h2>
        </div>
        <div className="about">
          <div>
            <div className="prose">
              <p>
                Warden Creations started in 2021, when I moved from building adventure maps with my best friend to making
                Minecraft Bedrock add-ons, starting with <b>Minecraft Fortify</b>. The biggest since then is{" "}
                <b>Simple Arsenal</b>, with 3.7M+ downloads on CurseForge alone.
              </p>
              <p>
                Every add-on is designed to feel like it could ship with the game: vanilla-style textures, mechanics
                players already understand, and stats you can read in-game instead of on a wiki. Most updates start as
                a suggestion from the YouTube comments or the Discord.
              </p>
              <p>
                I'm Leifeng Chen, and I make everything here myself: the code, models, textures, and videos. See more of
                my work on <a href={site.portfolio} target="_blank" rel="noopener noreferrer">my portfolio</a>.
              </p>
            </div>
            <h3 style={{ marginTop: 40 }}>Find the add-ons</h3>
            <div className="contact-grid">
              {contacts.map((c) => (
                <div key={c.key} className={`contact-card c-${c.key}${c.wide ? " wide" : ""}`}>
                  <span className="contact-icon"><Icon name={c.icon} /></span>
                  <a className="contact-text" href={c.href} target="_blank" rel="noopener noreferrer">
                    <b>{c.title}</b>
                    <small>{c.detail}</small>
                  </a>
                  <span className="contact-go"><Icon name="arrow-up-right" /></span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3>By the numbers</h3>
            <div className="numbers">
              {numbers.map((n) => (
                <div key={n.label}>
                  <b>{n.value}</b>
                  <span>{n.label}</span>
                </div>
              ))}
            </div>
            <h3 style={{ marginTop: 40 }}>Made with</h3>
            <div className="toolkit-chips">
              {madeWith.map((t) => (
                <span key={t.name} className="tool-chip">
                  <Icon name={t.icon} /> {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" id="moments" aria-labelledby="moments-title">
        <div className="section-head">
          <h2 className="h2" id="moments-title">Key moments</h2>
          <p>The mechanics and details players talk about most</p>
        </div>
        <div className="impact-banners">
          {moments.map((m) => (
            <MomentBanner key={`${m.slug}-${m.section}`} moment={m} />
          ))}
        </div>
      </section>
    </main>
  );
}
