"use client";

import { useEffect, useRef, useState } from "react";

interface InViewVideoProps {
  src: string;
  poster: string;
  /** Describes what the clip shows, for screen readers. */
  label: string;
  className?: string;
}

/**
 * A muted looping clip that only downloads when it gets near the viewport,
 * plays while visible, and pauses when scrolled away or when the tab is hidden.
 * With reduced motion turned on it stays on its poster frame.
 */
export default function InViewVideo({ src, poster, label, className = "" }: InViewVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;

    const sync = () => {
      if (reduced) return;
      if (visible && document.visibilityState === "visible") v.play().catch(() => {});
      else v.pause();
    };

    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); near.disconnect(); } }, { rootMargin: "600px 0px" });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.25 });
    near.observe(v);
    seen.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => { near.disconnect(); seen.disconnect(); document.removeEventListener("visibilitychange", sync); v.pause(); };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      src={load ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
