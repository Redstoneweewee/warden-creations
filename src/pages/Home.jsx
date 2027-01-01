import AddonTile from "../components/AddonTile";
import CollectionCard from "../components/CollectionCard";
import MomentBanner from "../components/MomentBanner";
import Icon from "../components/Icon";
import Seo from "../components/Seo";
import { featured, collection } from "../data/addons";
import { contacts, headline, lede, moments, seo, site } from "../data/site";
import { homeSchema } from "../lib/schema";

// Bento sizes for the five featured add-ons, in order: two halves, then a row of three.
const SIZES = ["half", "half", "third", "third", "third"];

export default function Home() {
  return (
    <main id="main">
      <Seo {...seo} path="/" data={homeSchema()} />
      <section className="wrap classic-hero">
        <h1 className="hero-title">{headline}</h1>
        <p className="lede">{lede}</p>
      </section>

      <section className="wrap" id="addons" aria-labelledby="addons-title">
        <div className="section-head">
          <h2 className="h2" id="addons-title">Featured Bedrock add-ons</h2>
        </div>
        <div className="bento">
          {featured.map((addon, i) => (
            <AddonTile key={addon.slug} addon={addon} size={SIZES[i]} priority={i < 2} />
          ))}
        </div>
      </section>

      <section className="wrap" id="collection" aria-labelledby="collection-title">
        <div className="section-head">
          <h2 className="h2" id="collection-title">Armor and tool add-ons</h2>
          <p>The equipment collection: standalone sets, each compatible with any other add-on</p>
        </div>
        <div className="proof-grid">
          {collection.map((addon) => (
            <CollectionCard key={addon.slug} addon={addon} />
          ))}
        </div>
      </section>

      <section className="wrap" id="about" aria-labelledby="about-title">
        <div className="section-head">
          <h2 className="h2" id="about-title">About me</h2>
        </div>
        <div className="about">
          <div className="prose">
            <p>
              I started Warden Creations in 2021, when I moved from building adventure maps with my best friend to making
              Minecraft Bedrock add-ons, starting with <b>Minecraft Fortify</b>. My biggest since then is{" "}
              <b>Simple Arsenal</b>, with 3.7M+ downloads on CurseForge alone.
            </p>
            <p>
              I design every add-on to feel like it could ship with the game: vanilla-style textures, mechanics you
              already understand, and stats you can read in-game instead of on a wiki. Most of my updates start as a
              suggestion from my YouTube comments or my Discord.
            </p>
            <p>
              I'm Leifeng Chen, and I make everything here myself: the code, models, textures, and videos. See more of
              my work on <a href={site.portfolio} target="_blank" rel="noopener noreferrer">my portfolio</a>.
            </p>
          </div>
          <div>
            <h3>Find my add-ons</h3>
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
