import Img from "./Img";

const ROOT = import.meta.env.BASE_URL;
const NOTHING = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

// A short clip that loops by itself like a GIF. It's an animated picture, not a video, so nothing (battery saver, slow
// connection) keeps it from playing, and it's a fraction of a GIF's size: AVIF, or WebP for browsers without it (made by
// tools/build_clips.py). Its still shows until it arrives, and stays with reduced motion.
export default function Clip({ name, alt, sizes, big }) {
  return (
    <div className={`clip${big ? " big" : ""}`}>
      <Img src={`${ROOT}img/clips/${name}.webp`} alt={alt} sizes={sizes} />
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={NOTHING} />
        <source type="image/avif" srcSet={`${ROOT}clips/${name}.avif`} />
        <img src={`${ROOT}clips/${name}.webp`} alt="" width="960" height="540" loading="lazy" decoding="async" />
      </picture>
    </div>
  );
}
