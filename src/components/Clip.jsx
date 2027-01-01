import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { PauseIcon, PlaySolidIcon } from "./Icon";
import useOnScreen from "../hooks/useOnScreen";
import { useSlowConnection } from "../lib/network";
import { prefersReducedMotion } from "../lib/slides";

const ROOT = import.meta.env.BASE_URL;

// A short silent clip that loops like a GIF, at a fraction of the size (made by tools/build_clips.py). Its still shows
// first; the video only loads once the clip is nearly on screen, and only plays while it is. On slow connections, or with
// reduced motion, it waits for its button, which also pauses it.
export default function Clip({ name, alt, sizes, big }) {
  const ref = useRef(null);
  const video = useRef(null);
  const near = useOnScreen(ref, "200px");
  const slow = useSlowConnection();
  const [choice, setChoice] = useState(null); // what the button was last used for: "play", "pause", or nothing yet
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const still = slow || prefersReducedMotion();
    if (near && (choice ?? (still ? "pause" : "play")) === "play") {
      video.current.play().catch(() => {}); // the browser may refuse (battery saver): the still and the button stay
    } else {
      video.current.pause();
    }
  }, [near, choice, slow]);

  return (
    <div className={`clip${big ? " big" : ""}`} ref={ref}>
      <Img src={`${ROOT}img/clips/${name}.webp`} alt={alt} sizes={sizes} />
      <video
        ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} data-started={started || undefined}
        onPlaying={() => { setStarted(true); setPlaying(true); }} onPause={() => setPlaying(false)}
      >
        <source src={`${ROOT}clips/${name}.av1.mp4`} type="video/mp4; codecs=av01.0.05M.08" />
        <source src={`${ROOT}clips/${name}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={() => setChoice(playing ? "pause" : "play")} aria-label={playing ? "Pause clip" : "Play clip"}>
        {playing ? <PauseIcon /> : <PlaySolidIcon />}
      </button>
    </div>
  );
}
