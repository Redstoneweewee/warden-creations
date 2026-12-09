import { useRef } from "react";
import { useParams } from "react-router";
import AddonSection, { Stats } from "../components/AddonSections";
import SlideLink from "../components/SlideLink";
import Icon from "../components/Icon";
import DownloadDock, { PackButtons } from "../components/DownloadDock";
import useBannerFade from "../hooks/useBannerFade";
import { themeVars } from "../lib/themeVars";
import { addons, addonBySlug } from "../data/addons";
import NotFound from "./NotFound";

export default function AddonPage() {
  const { slug } = useParams();
  const addon = addonBySlug[slug];
  if (!addon) return <NotFound />;
  // key: a fresh page (and banner fade) per add-on when "Next add-on" swaps one for another
  return <Addon key={addon.slug} addon={addon} />;
}

function Addon({ addon }) {
  const bannerRef = useRef(null);
  useBannerFade(bannerRef);

  const index = addons.indexOf(addon);
  const next = addons[(index + 1) % addons.length];
  const showCover = addon.cover !== addon.banner;

  return (
    <div className="themed" style={themeVars(addon)}>
      <title>{`${addon.name} · Warden Creations`}</title>
      <meta name="description" content={addon.blurb} />

      <div className="cs-banner" ref={bannerRef} style={{ "--focus": addon.bannerFocus }}>
        <div className="cs-banner-art">
          <img src={addon.banner} alt={addon.bannerAlt} fetchPriority="high" width="1920" height="900" />
        </div>
        <svg className="cs-slant" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="cut" d="M0 58L1440 97V100H0Z" />
          <path className="line" d="M0 58L1440 97" />
        </svg>
      </div>

      <main id="main" className="wrap">
        <section className="cs-hero">
          <p className="eyebrow">
            Add-on {String(index + 1).padStart(2, "0")} · {addon.eyebrow}
          </p>
          <h1 className="h1">{addon.title}</h1>
          <p className="lede">{addon.lede}</p>
          <PackButtons addon={addon} />
          <dl className="meta">
            {addon.meta.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
          {showCover && (
            <figure className="cover">
              <img src={addon.cover} alt={addon.coverAlt} width="1600" height="756" />
            </figure>
          )}
          <PageLinks links={addon.links} />
        </section>

        <section className="cs-section" id="glance">
          <div className="prose">
            <span className="num">At a glance</span>
            <h2 className="h2">{addon.name} in numbers</h2>
          </div>
          <Stats items={addon.stats} />
        </section>

        {addon.sections.map((section) => (
          <AddonSection key={section.id} section={section} />
        ))}

        <section className="cs-section" id="download">
          <div className="prose">
            <span className="num">Get it</span>
            <h2 className="h2">Download {addon.name}</h2>
            <p>Free for Minecraft Bedrock.</p>
          </div>
          <PackButtons addon={addon} />
          <ol className="install-steps">
            {addon.downloads ? (
              <>
                <li><b>Download both packs</b><span>The resource pack (RES) and the behavior pack (BHV).</span></li>
                <li><b>Open each file</b><span>Minecraft imports them on its own.</span></li>
                <li><b>Turn them on</b><span>Add both packs to your world in its settings.</span></li>
              </>
            ) : (
              <>
                <li><b>Download the add-on</b><span>From its page on {addon.links.mcpedl ? "MCPEDL" : "CurseForge"}.</span></li>
                <li><b>Open the file</b><span>Minecraft imports it on its own.</span></li>
                <li><b>Turn it on</b><span>Add the packs to your world in its settings.</span></li>
              </>
            )}
          </ol>
          <PageLinks links={addon.links} />
        </section>

        <SlideLink className="next themed" style={themeVars(next)} to={`/addons/${next.slug}`}>
          <small>Next add-on</small>
          <span>{next.name}</span>
        </SlideLink>
      </main>
      <DownloadDock addon={addon} />
    </div>
  );
}

// Secondary: the add-on's pages on CurseForge, MCPEDL, and GitHub
function PageLinks({ links }) {
  return (
    <div className="link-chips page-links">
      {links.curseforge && (
        <a href={links.curseforge} target="_blank" rel="noopener noreferrer">
          <Icon name="anvil" /> CurseForge page
        </a>
      )}
      {links.mcpedl && (
        <a href={links.mcpedl} target="_blank" rel="noopener noreferrer">
          <Icon name="cube" /> MCPEDL page
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          <Icon name="github" /> Source on GitHub
        </a>
      )}
    </div>
  );
}
