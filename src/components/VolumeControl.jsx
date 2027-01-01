import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DEFAULT_VOLUME, getVolume, setVolume, subscribeVolume } from "../lib/music";
import { VolumeIcon } from "./Icon";

// The header's music button: opens a small panel with a mute button and a volume slider.
export default function VolumeControl() {
  const volume = useSyncExternalStore(subscribeVolume, getVolume, () => DEFAULT_VOLUME);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const beforeMute = useRef(0.5);
  const percent = Math.round(volume * 100);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggleMute = () => {
    if (volume > 0) {
      beforeMute.current = volume;
      setVolume(0);
    } else {
      setVolume(beforeMute.current);
    }
  };

  return (
    <div className="volume" ref={rootRef}>
      <button
        type="button" className="volume-btn" ref={buttonRef} onClick={() => setOpen(!open)}
        aria-expanded={open} aria-controls="volume-panel" aria-label={`Music volume, ${percent}%`} title="Music volume"
      >
        <VolumeIcon level={volume} />
      </button>
      {open && (
        <div className="volume-panel" id="volume-panel" role="group" aria-label="Music volume">
          <button type="button" className="volume-mute" onClick={toggleMute} aria-label={volume > 0 ? "Mute music" : "Unmute music"}>
            <VolumeIcon level={volume} />
          </button>
          <input
            type="range" min="0" max="100" step="1" value={percent} aria-label="Music volume"
            style={{ "--fill": `${percent}%` }} onChange={(e) => setVolume(Number(e.target.value) / 100)}
          />
          <output>{percent}%</output>
        </div>
      )}
    </div>
  );
}
