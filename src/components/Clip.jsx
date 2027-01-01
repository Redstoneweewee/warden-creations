import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import useOnScreen from "../hooks/useOnScreen";
import { loadClip } from "../lib/clipQueue";
import { useSlowConnection } from "../lib/network";
import { prefersReducedMotion } from "../lib/slides";

const ROOT = import.meta.env.BASE_URL;

// A short silent clip that plays by itself and loops, like a GIF. It's a video because phones can play animated pictures
// in slow motion, while a video always keeps its speed. Its still shows until all of it has arrived, so it never stops to
// load halfway; it starts loading before it's on screen, and only plays while it is. With reduced motion the still stays.
// Made by tools/build_clips.py.
export default function Clip({ name, alt, sizes, big }) {
  const ref = useRef(null);
  const video = useRef(null);
  const near = useOnScreen(ref, "600px");
  const onScreen = useOnScreen(ref, "50px");
  const slow = useSlowConnection();
  const [src, setSrc] = useState();
  const [started, setStarted] = useState(false);
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    if (!near || src || prefersReducedMotion()) return;
    const small = slow || window.matchMedia("(max-width: 600px)").matches ? "-small" : "";
    const av1 = video.current.canPlayType("video/mp4; codecs=av01.0.05M.08") ? ".av1" : "";
    return loadClip(ref.current, `${ROOT}clips/${name}${small}${av1}.mp4`, setSrc);
  }, [near, src, slow, name]);
  useEffect(() => () => src && URL.revokeObjectURL(src), [src]);

  useEffect(() => {
    if (!src || !video.current) return;
    video.current.muted = true; // browsers only start silent videos by themselves, and React may leave this out
    if (onScreen) video.current.play().catch((error) => error.name === "NotAllowedError" && setRefused(true));
    else video.current.pause();
  }, [src, onScreen]);

  return (
    <div className={`clip${big ? " big" : ""}`} ref={ref}>
      <Img src={`${ROOT}img/clips/${name}.webp`} alt={alt} sizes={sizes} />
      {refused ? (
        <img src={`${ROOT}clips/${name}.webp`} alt="" decoding="async" /> // battery saver: an animated picture plays anyway
      ) : (
        <video
          ref={video} src={src} muted loop playsInline aria-hidden="true" tabIndex={-1}
          data-started={started || undefined} onPlaying={() => setStarted(true)} onError={() => setRefused(true)}
        />
      )}
    </div>
  );
}
