import { useRef } from "react";
import { useParams } from "react-router";
import AddonSection, { Stats } from "../components/AddonSections";
import AddonVideo from "../components/AddonVideo";
import SlideLink from "../components/SlideLink";
import Icon from "../components/Icon";
import Img from "../components/Img";
import DownloadBar from "../components/DownloadBar";
import Premium from "../components/Premium";
import Faq from "../components/Faq";
import VersionCheck from "../components/VersionCheck";
import Seo from "../components/Seo";
import useBannerFade from "../hooks/useBannerFade";
import { addonPath, addonSchema } from "../lib/schema";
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

  return (
    <div className="themed" style={themeVars(addon)}>
      <Seo
        {...addon.seo} path={addonPath(addon)} data={addonSchema(addon)}
        image={`${import.meta.env.BASE_URL}img/og/${addon.slug}.jpg`} imageAlt={addon.coverAlt}
      />

      <div className="cs-banner" ref={bannerRef} style={{ "--focus": addon.bannerFocus }}>
        <div className="cs-banner-art">
          <Img src={addon.banner} alt={addon.bannerAlt} sizes="(max-width: 600px) 400px, 100vw" priority style={{ backgroundPosition: "var(--focus)" }} />
        </div>
        <svg className="cs-slant" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="cut" d="M0 58L1440 97V100H0Z" />
          <path className="line" d="M0 58L1440 97" />
        </svg>
      </div>

      <main id="main" className="wrap">
        <section className="cs-hero">
          {addon.version && <p className="version-chip">Newest version: <b>{addon.version}</b></p>}
          <p className="eyebrow">
            Add-on {String(index + 1).padStart(2, "0")} · {addon.eyebrow}
          </p>
          <h1 className="h1">{addon.title}</h1>
          <p className="lede">{addon.lede}</p>
        </section>

        {addon.version && <VersionCheck addon={addon} />}
        <DownloadBar addon={addon} />
        {addon.premium && <Premium addon={addon} />}

        <section className="cs-intro">
          <InstallSteps addon={addon} />
          {addon.video ? (
            <AddonVideo video={addon.video} />
          ) : (
            <figure className="cover">
              <Img src={addon.cover} alt={addon.coverAlt} sizes="(max-width: 600px) 80vw, (max-width: 1120px) 100vw, 1072px" />
            </figure>
          )}
          <PageLinks links={addon.links} />
        </section>

        {addon.stats && (
          <section className="cs-section" id="glance">
            <div className="prose">
              <span className="num">At a glance</span>
              <h2 className="h2">{addon.name} in numbers</h2>
            </div>
            <Stats items={addon.stats} />
          </section>
        )}

        {addon.sections.map((section) => (
          <AddonSection key={section.id} section={section} />
        ))}

        <Faq addon={addon} />

        <SlideLink className="next themed" style={themeVars(next)} to={`/addons/${next.slug}`}>
          <small>Next add-on</small>
          <span>{next.name}</span>
        </SlideLink>
      </main>
    </div>
  );
}

// How to install, right under the download bar
function InstallSteps({ addon }) {
  if (addon.installArt) return <Img className="install-art" {...addon.installArt} sizes="(max-width: 870px) 100vw, 836px" />;
  const both = addon.downloads?.res && addon.downloads?.bhv;
  return (
    <ol className="install-steps">
      {both ? (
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
