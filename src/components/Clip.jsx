import { useEffect, useRef, useState } from "react";
import { VolumeIcon } from "./Icon";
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
//   sound, onSound  for a clip with sound: whether it's on, and how to change it (adds the button). Browsers only allow sound
//                   after a tap, and Safari only on the video that was tapped, so a new `name` keeps the same video element.
export default function Clip({ name, alt, sizes, big, sound = false, onSound }) {
  const ref = useRef(null);
  const video = useRef(null);
  const near = useOnScreen(ref, "600px");
  const onScreen = useOnScreen(ref, "50px");
  const slow = useSlowConnection();
  const [loaded, setLoaded] = useState(); // { name, src }
  const src = loaded?.name === name ? loaded.src : undefined;
  const [started, setStarted] = useState(); // the src that has started
  const [refused, setRefused] = useState(false);

  useEffect(() => {
    if (!near || src || (prefersReducedMotion() && !sound)) return;
    const small = slow || window.matchMedia("(max-width: 600px)").matches ? "-small" : "";
    const av1 = video.current.canPlayType("video/mp4; codecs=av01.0.05M.08") ? ".av1" : "";
    return loadClip(ref.current, `${ROOT}clips/${name}${small}${av1}.mp4`, (file) => setLoaded({ name, src: file }));
  }, [near, src, slow, name, sound]);
  useEffect(() => () => loaded && URL.revokeObjectURL(loaded.src), [loaded]);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    clip.muted = !sound; // browsers only start silent videos by themselves, and React may leave `muted` out
    if (!src || !onScreen || (prefersReducedMotion() && !sound)) return clip.pause();
    clip.play().catch((error) => {
      if (error.name !== "NotAllowedError") return;
      if (sound) onSound(false); // plays on without it
      else setRefused(true);
    });
  }, [src, onScreen, sound, onSound]);

  function toggleSound() {
    video.current.muted = sound; // here as well: Safari wants it done by the tap itself
    if (!sound) video.current.currentTime = 0;
    onSound(!sound);
  }

  return (
    <div className={`clip${big ? " big" : ""}`} ref={ref}>
      {/* key: the last clip's still doesn't stay up while this one's loads */}
      <Img key={name} src={`${ROOT}img/clips/${name}.webp`} alt={alt} sizes={sizes} />
      {refused ? (
        <img src={`${ROOT}clips/${name}.webp`} alt="" decoding="async" /> // battery saver: an animated picture plays anyway
      ) : (
        <video
          ref={video} src={src} muted loop playsInline aria-hidden="true" tabIndex={-1}
          data-started={(src && started === src) || undefined} onPlaying={() => setStarted(src)} onError={() => setRefused(true)}
        />
      )}
      {onSound && !refused && (
        <button type="button" className="clip-sound" aria-pressed={sound} onClick={toggleSound}>
          <VolumeIcon level={sound ? 1 : 0} />
          Sound
        </button>
      )}
    </div>
  );
}
