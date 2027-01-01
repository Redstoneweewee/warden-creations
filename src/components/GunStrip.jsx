import { useRef, useState } from "react";
import Img from "./Img";
import useOnScreen from "../hooks/useOnScreen";

// All the guns in one row that slides by without end. The list is there twice, and once the first copy has passed, the
// slide starts over unseen. It waits while the mouse is on it or a finger holds it, and it can be dragged either way.
// With reduced motion it stands still and scrolls by hand (styles/addon.css).
export default function GunStrip({ items }) {
  const ref = useRef(null);
  const track = useRef(null);
  const drag = useRef(null);
  const [held, setHeld] = useState(false);
  const near = useOnScreen(ref, "400px");

  const onPointerDown = (e) => {
    const slide = track.current.getAnimations()[0];
    if (!slide || e.button) return;
    drag.current = { slide, x: e.clientX, time: slide.currentTime, length: slide.effect.getComputedTiming().duration };
    e.currentTarget.setPointerCapture(e.pointerId);
    setHeld(true);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    const { slide, x, time, length } = drag.current;
    const moved = ((x - e.clientX) / (track.current.offsetWidth / 2)) * length;
    slide.currentTime = (((time + moved) % length) + length) % length;
  };
  const release = () => {
    drag.current = null;
    setHeld(false);
  };

  return (
    <div
      className={`guns${held ? " held" : ""}`} ref={ref}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={release} onPointerCancel={release}
    >
      <div className="guns-track" ref={track}>
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {items.map((gun) => (
              <li key={gun.img}>
                {/* Pictures past the strip's edge wouldn't load by themselves until they slide in */}
                <Img src={gun.img} alt={copy ? "" : `${gun.name}, 3D model`} loading={near ? "eager" : "lazy"} draggable="false" />
                <b>{gun.name}</b>
                <span>{gun.note}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
