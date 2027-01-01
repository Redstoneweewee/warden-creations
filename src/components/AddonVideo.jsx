import { useEffect, useId, useRef, useState } from "react";
import { holdMusic } from "../lib/music";
import { ExternalIcon } from "./Icon";
import Img from "./Img";

// YouTube's player API, loaded once, the first time a video is played
let apiPromise;
function loadPlayerApi() {
  apiPromise ??= new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.append(script);
  });
  return apiPromise;
}

// The add-on's YouTube video: its thumbnail with a play button, swapped for the real player on
// click (so nothing loads from YouTube until then). The background music pauses while it plays.
export default function AddonVideo({ video }) {
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef(null);
  const key = useId();

  useEffect(() => {
    if (!playing) return;
    let gone = false;
    holdMusic(key, true);
    loadPlayerApi().then((YT) => {
      if (gone) return;
      new YT.Player(frameRef.current, {
        events: {
          onStateChange: ({ data }) => {
            if (gone) return;
            if (data === YT.PlayerState.PLAYING) holdMusic(key, true);
            if (data === YT.PlayerState.PAUSED || data === YT.PlayerState.ENDED) holdMusic(key, false);
          },
          // The browser refused to autoplay: the video waits for a second click, so keep the music on
          onAutoplayBlocked: () => !gone && holdMusic(key, false),
          onError: () => !gone && holdMusic(key, false),
        },
      });
    });
    return () => {
      gone = true;
      holdMusic(key, false);
    };
  }, [playing, key]);

  // Only once playing: there's no window when the build renders the page
  const params = playing && new URLSearchParams({ autoplay: 1, rel: 0, playsinline: 1, enablejsapi: 1, origin: window.location.origin });

  return (
    <figure className="video">
      <div className="video-frame">
        {playing ? (
          <iframe
            ref={frameRef} src={`https://www.youtube-nocookie.com/embed/${video.id}?${params}`} title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`}>
            <Img src={video.poster} alt="" sizes="(max-width: 600px) 80vw, (max-width: 1120px) 100vw, 1072px" />
            <span className="video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <span>{video.title}</span>
        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
          Watch on YouTube <ExternalIcon />
        </a>
      </figcaption>
    </figure>
  );
}
