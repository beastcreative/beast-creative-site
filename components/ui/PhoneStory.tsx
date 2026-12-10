"use client";

import { useEffect, useRef, useState } from "react";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";

export interface PhoneStep {
  kicker: string;
  title: string;
  body: string;
  src: string;
  poster: string;
  /** What the recording shows, for screen readers. */
  label: string;
}

/**
 * One phone, several screens. On large screens the phone stays pinned while
 * the steps scroll past; the step in the middle of the viewport is active, and
 * the phone swaps to its recording with a small turn. Only the active video
 * plays, only while the section is on screen and the tab is visible. On
 * phones (and with reduced motion) it falls back to a simple list, each step
 * with its own phone.
 */
export default function PhoneStory({ steps, accent = "#ED1564" }: { steps: PhoneStep[]; accent?: string }) {
  const [active, setActive] = useState(0);
  const [load, setLoad] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const visible = useRef(false);
  const activeRef = useRef(0);
  const syncRef = useRef<() => void>(() => {});

  // Which step is in the middle band of the viewport.
  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Load near the viewport; play only the active clip while visible.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The pinned layout only exists on large screens; below that its videos are hidden.
    const wide = window.matchMedia("(min-width: 1024px)");
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); near.disconnect(); } }, { rootMargin: "600px 0px" });
    const seen = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; sync(); }, { threshold: 0.15 });
    const sync = () => {
      vids.current.forEach((v, i) => {
        if (!v) return;
        const go = !reduced && wide.matches && visible.current && document.visibilityState === "visible" && i === activeRef.current;
        if (go) v.play().catch(() => {}); else v.pause();
      });
    };
    syncRef.current = sync;
    near.observe(el);
    seen.observe(el);
    document.addEventListener("visibilitychange", sync);
    const list = vids.current;
    return () => { near.disconnect(); seen.disconnect(); document.removeEventListener("visibilitychange", sync); list.forEach((v) => v?.pause()); };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    const v = vids.current[active];
    if (v) v.currentTime = 0;
    syncRef.current();
  }, [active, load]);

  const turn = active % 2 === 0 ? -4 : 4;

  return (
    <div ref={root}>
      {/* Large screens: pinned phone, scrolling steps */}
      <div className="hidden lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <div className="sticky top-0 flex h-svh items-center justify-center">
            <div
              className="w-[min(300px,30vh)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{ transform: `rotate(${turn}deg)` }}
            >
              <PhoneFrame>
                {steps.map((s, i) => (
                  <video
                    key={s.src}
                    ref={(el) => { vids.current[i] = el; }}
                    src={load ? s.src : undefined}
                    poster={s.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={s.label}
                    aria-hidden={i !== active}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </PhoneFrame>
              <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
                {steps.map((s, i) => (
                  <span key={s.src} className="h-1.5 rounded-full transition-all duration-500" style={{ width: i === active ? 28 : 8, backgroundColor: i === active ? accent : "rgba(10,10,10,0.18)" }} />
                ))}
              </div>
            </div>
          </div>
        </div>
        <ol>
          {steps.map((s, i) => (
            <li
              key={s.src}
              ref={(el) => { stepRefs.current[i] = el; }}
              data-i={i}
              className={`flex min-h-[85svh] flex-col justify-center transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-35"}`}
            >
              <p className="led-label mb-3" style={{ color: accent }}>0{i + 1} · {s.kicker}</p>
              <h3 className="font-display text-3xl font-bold leading-tight text-beast-black xl:text-4xl">{s.title}</h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-gray-600">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Phones and tablets: a simple list */}
      <ol className="space-y-14 lg:hidden">
        {steps.map((s, i) => (
          <li key={s.src} className="grid grid-cols-[1fr_9rem] items-center gap-5 sm:grid-cols-[1fr_12rem]">
            <div>
              <p className="led-label mb-2" style={{ color: accent }}>0{i + 1} · {s.kicker}</p>
              <h3 className="font-display text-2xl font-bold leading-tight text-beast-black">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{s.body}</p>
            </div>
            <div style={{ transform: `rotate(${i % 2 === 0 ? -3 : 3}deg)` }}>
              <PhoneFrame>
                <InViewVideo src={s.src} poster={s.poster} label={s.label} className="absolute inset-0 h-full w-full object-cover object-top" />
              </PhoneFrame>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
