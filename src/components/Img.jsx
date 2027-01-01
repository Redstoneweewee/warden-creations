import images from "../data/images.json";
import { useSlowConnection } from "../lib/network";

const ROOT = `${import.meta.env.BASE_URL}img/`;

// A picture from public/img. Big ones come in several widths (tools/build_variants.py): the browser takes
// the one that fits `sizes`, and slow connections get the smallest. Until it arrives, its space is held by a
// blurred preview, or by a soft pulse (styles/base.css) when the art is see-through.
//   sizes     how wide the picture is shown, as in <img sizes>
//   priority  load it right away (the top of the page); everything else waits until it's nearly on screen
export default function Img({ src, sizes, priority = false, style, ...props }) {
  const slow = useSlowConnection();
  const name = src.slice(ROOT.length).replace(/\.webp$/, "");
  const info = images[name] ?? {};
  const srcSet = sizes && info.sizes
    ? [...info.sizes.map((w) => `${ROOT}sized/${name}-${w}.webp ${w}w`), `${src} ${info.w}w`].join(", ")
    : undefined;

  return (
    <img
      ref={info.blur ? undefined : pulseUntilLoaded}
      width={info.w} height={info.h}
      loading={priority ? undefined : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      {...props}
      // Before src, so the browser never starts on the full-size file
      sizes={srcSet && (slow && !priority ? "1px" : sizes)}
      srcSet={srcSet}
      src={src}
      style={info.blur ? { background: `url(data:image/webp;base64,${info.blur}) ${style?.objectPosition ?? "center"} / cover no-repeat`, ...style } : style}
    />
  );
}

function pulseUntilLoaded(img) {
  if (!img || (img.complete && img.naturalWidth)) return;
  const done = () => delete img.dataset.loading;
  img.dataset.loading = "";
  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
}
