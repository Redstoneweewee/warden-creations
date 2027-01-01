import { useEffect, useState } from "react";

// Whether the element is on screen, or within `margin` of it (false until the browser has looked).
export default function useOnScreen(ref, margin = "0px") {
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: margin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin]);
  return onScreen;
}
