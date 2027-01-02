import Clip from "../components/Clip";
import Img from "../components/Img";
import Seo from "../components/Seo";
import SlideLink from "../components/SlideLink";
import { addonBySlug } from "../data/addons";
import { guns, press } from "../data/press";
import sizes from "../data/press-files.json";
import { themeVars } from "../lib/themeVars";

const ROOT = import.meta.env.BASE_URL;
const FILES = `${ROOT}press/simple-arsenal/`;
const size = (file) => {
  const mb = sizes[file] / 1e6;
  return mb < 1 ? `${Math.round(mb * 1000)} KB` : `${mb.toFixed(mb < 10 ? 1 : 0)} MB`;
};

function Download({ file, children }) {
  return <a href={FILES + file} download={`simple-arsenal-${file.split("/").pop().replace(/^simple-arsenal-/, "")}`}>{children} <small>{size(file)}</small></a>;
}

// Loads nothing but its still until it's played
function Video({ file, title }) {
  return (
    <li>
      <video className="press-video" controls preload="none" playsInline poster={`${ROOT}img/press/${file}.webp`} src={`${FILES}videos/${file}.mp4`} aria-label={title} />
      <p><b>{title}</b><span><Download file={`videos/${file}.mp4`}>MP4</Download></span></p>
    </li>
  );
}

// Clips, pictures, and GIFs for creators who showcase Simple Arsenal. The address only goes out in messages to them: the
// page isn't linked from the site, listed in the sitemap, or indexed. Its files are made by tools/build_press.py.
export default function PressKit() {
  const addon = addonBySlug["simple-arsenal"];
  return (
    <div className="themed press" style={themeVars(addon)}>
      <Seo title={press.title} description={press.description} path={press.path} image={`${ROOT}img/og/simple-arsenal.jpg`} imageAlt={addon.coverAlt} noindex />
      <main id="main" className="wrap">
        <section className="press-top">
          <h1 className="h1">{press.heading}</h1>
          <div className="link-chips press-main">
            <Download file="simple-arsenal-press-kit.zip">Download everything</Download>
          </div>
        </section>

        <section className="press-part">
          <h2 className="h2">Shooting all 11 guns</h2>
          <p className="press-note">Every clip is 1080p, 60 fps, with no added text or music.</p>
          <ul className="press-grid">{guns.map(({ file, name }) => <Video key={file} file={`gun-${file}`} title={name} />)}</ul>
        </section>

        <section className="press-part">
          <h2 className="h2">More gameplay</h2>
          <ul className="press-grid">{press.videos.map((video) => <Video key={video.file} {...video} />)}</ul>
        </section>

        <section className="press-part">
          <h2 className="h2">Pictures</h2>
          <ul className="press-grid">
            {press.pictures.map(({ file, title, img, alt }) => (
              <li key={file}>
                <div className="press-picture"><Img src={`${ROOT}img/${img}.webp`} alt={alt} sizes="(max-width: 600px) 100vw, 350px" /></div>
                <p><b>{title}</b><Download file={`pictures/${file}.jpg`}>JPG</Download></p>
              </li>
            ))}
          </ul>
          <h3 className="h3">All 11 guns, transparent background</h3>
          <ul className="press-grid guns">
            {guns.map(({ file, name }) => (
              <li key={file}>
                <Img src={`${ROOT}img/arsenal/gun-${file}.webp`} alt={`${name}, 3D model`} />
                <p><b>{name}</b><Download file={`pictures/gun-${file}.png`}>PNG</Download></p>
              </li>
            ))}
          </ul>
        </section>

        <section className="press-part">
          <h2 className="h2">GIFs</h2>
          <ul className="press-grid">
            {press.gifs.map(({ file, title, alt }) => (
              <li key={file}>
                <Clip name={`press-${file}`} alt={alt} sizes="(max-width: 600px) 100vw, 350px" />
                <p><b>{title}</b><Download file={`gifs/${file}.gif`}>GIF</Download></p>
              </li>
            ))}
          </ul>
        </section>

        <section className="press-facts">
          <div>
            <h2 className="h3">What it adds</h2>
            <ul>{press.features.map((text) => <li key={text}>{text}</li>)}</ul>
          </div>
          <div>
            <h2 className="h3">Using it in your video</h2>
            <ul>
              <li>You can use everything on this page in your videos, thumbnails, and posts, and monetize them.</li>
              <li>Please send viewers to <SlideLink to="/addons/simple-arsenal">wardenmods.com/addons/simple-arsenal</SlideLink>, and don't reupload the packs.</li>
              <li>Credit: Simple Arsenal by <a href="https://www.youtube.com/@warden-creations" target="_blank" rel="noopener noreferrer">Warden Creations</a>.</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
