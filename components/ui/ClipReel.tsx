"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BrowserFrame from "@/components/ui/BrowserFrame";
import TiltStage from "@/components/ui/TiltStage";

const TONES = {
  dark: { rule: "led-rule-dark", ruleOn: "border-white/5", num: "text-white/30", kicker: "text-white/45", title: "text-white/60 group-hover:text-white/80", titleOn: "text-white", caption: "text-gray-400" },
  light: { rule: "led-rule", ruleOn: "border-black/5", num: "text-beast-black/45", kicker: "text-beast-black/60", title: "text-beast-black/45 group-hover:text-beast-black/75", titleOn: "text-beast-black", caption: "text-gray-600" },
} as const;

export interface Clip {
  /** Short tab label, e.g. "Our Story". */
  tab: string;
  /** Mono kicker above the title, e.g. "/about · Timeline". */
  kicker: string;
  title: string;
  caption: string;
  url: string;
  src: string;
  poster: string;
  /** What the clip shows, for screen readers. */
  label: string;
}

/**
 * A ledger index of screen recordings beside one browser window. `tone` matches
 * the section background: "dark" (default) or "light".
 * The window has a real tab per clip; the active clip plays once with a progress
 * rule filling under its row, then hands off to the next. Hover, click, or tab
 * to switch. Clips download only near the viewport, pause when off screen or
 * when the tab is hidden, and never autoplay with reduced motion on.
 */
interface ClipReelProps {
  clips: Clip[];
  /** Site name shown after each tab label, e.g. "Brain Chemistry Labs". */
  site: string;
  /** Color of the active tab's dot (the client's brand color). */
  accent?: string;
  tone?: "dark" | "light";
}

export default function ClipReel({ clips, site, accent = "#62E27C", tone = "dark" }: ClipReelProps) {
  const t = TONES[tone];
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [load, setLoad] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const visible = useRef(false);
  const reduced = useRef(false);
  const userPicked = useRef(false);
  // Latest active index, for the observers set up once below.
  const activeRef = useRef(active);
  useEffect(() => { activeRef.current = active; }, [active]);

  const playActive = useCallback((i: number) => {
    vids.current.forEach((v, j) => { if (v && j !== i) v.pause(); });
    const v = vids.current[i];
    if (!v) return;
    const allowed = visible.current && document.visibilityState === "visible" && (!reduced.current || userPicked.current);
    if (allowed) v.play().catch(() => {}); else v.pause();
  }, []);

  const select = (i: number, byUser = false) => {
    if (byUser) userPicked.current = true;
    if (i === active) return;
    const v = vids.current[i];
    if (v) v.currentTime = 0;
    setProgress(0);
    setActive(i);
  };

  useEffect(() => { playActive(active); }, [active, load, playActive]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLoad(true); near.disconnect(); } }, { rootMargin: "600px 0px" });
    const seen = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; playActive(activeRef.current); }, { threshold: 0.3 });
    const onVis = () => playActive(activeRef.current);
    near.observe(el);
    seen.observe(el);
    document.addEventListener("visibilitychange", onVis);
    const list = vids.current;
    return () => { near.disconnect(); seen.disconnect(); document.removeEventListener("visibilitychange", onVis); list.forEach((v) => v?.pause()); };
  }, [playActive]);

  const cur = clips[active];

  const tabs = clips.map((c, i) => (
    <button
      key={c.tab}
      type="button"
      onClick={() => select(i, true)}
      aria-pressed={i === active}
      className={`flex min-w-0 max-w-[13rem] flex-1 items-center gap-2 rounded-t-lg px-3 py-1.5 text-left text-[11px] transition-colors duration-300 ${
        i === active ? "bg-[#1b1b1b] text-gray-200" : "text-gray-500 hover:bg-white/5 hover:text-gray-300"
      }`}
    >
      <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${i === active ? "" : "bg-white/20"}`} style={i === active ? { backgroundColor: accent } : undefined} />
      <span className="truncate">{c.tab} · {site}</span>
    </button>
  ));

  return (
    <div ref={root} className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
      {/* Ledger index */}
      <ul className={`order-2 border-t lg:order-1 ${t.rule}`}>
        {clips.map((c, i) => {
          const on = i === active;
          return (
            <li key={c.tab} className={`relative border-b transition-colors duration-300 ${on ? t.ruleOn : t.rule}`}>
              <button
                type="button"
                onClick={() => select(i, true)}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                aria-pressed={on}
                className="group flex w-full items-start gap-4 py-6 text-left sm:gap-5"
              >
                <span className={`led-label w-7 shrink-0 pt-1 transition-colors duration-300 ${on ? "text-beast-pink" : t.num}`}>0{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className={`led-label block ${t.kicker}`}>{c.kicker}</span>
                  <span className={`mt-1 block font-display text-2xl font-bold uppercase leading-tight transition-colors duration-300 lg:text-[1.75rem] ${on ? t.titleOn : t.title}`}>
                    {c.title}
                  </span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <span className="overflow-hidden">
                      <span className={`block pt-3 text-sm leading-relaxed ${t.caption}`}>{c.caption}</span>
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className={`led-label shrink-0 pt-1 transition-all duration-300 ${on ? "translate-x-0 text-beast-pink opacity-100" : "-translate-x-2 opacity-0"}`}>→</span>
              </button>
              {/* progress rule */}
              <span aria-hidden="true" className="absolute bottom-[-1px] left-0 h-px bg-beast-pink transition-[width] duration-300 ease-linear" style={{ width: on ? `${progress * 100}%` : "0%" }} />
            </li>
          );
        })}
      </ul>

      {/* Browser */}
      <TiltStage className="order-1 lg:order-2" maxY={7} maxX={5}>
        <BrowserFrame url={cur.url} tone="dark" tabs={tabs}>
          <div className="relative aspect-[1440/900] w-full bg-black">
            {clips.map((c, i) => (
              <video
                key={c.src}
                ref={(el) => { vids.current[i] = el; }}
                src={load ? c.src : undefined}
                poster={c.poster}
                muted
                playsInline
                preload="none"
                aria-label={c.label}
                aria-hidden={i !== active}
                onTimeUpdate={(e) => { if (i === active && e.currentTarget.duration) setProgress(e.currentTarget.currentTime / e.currentTarget.duration); }}
                onEnded={() => { if (i === active) select((i + 1) % clips.length); }}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </BrowserFrame>
      </TiltStage>
    </div>
  );
}
