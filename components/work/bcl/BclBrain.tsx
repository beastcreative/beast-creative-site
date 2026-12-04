"use client";

import { useEffect, useRef, useState } from "react";
import type { Scene } from "./brainScene";

// The interactive brain from brainchemistrylabs.org, running live in the case
// study. The section pins while you scroll; scroll progress drives the brain
// through Brain Chemistry Labs' three research stages. Stage copy is the
// client's own, verbatim from their research page.
const STAGES = [
  { n: "01", key: "Prevention", title: "An environmental toxin.", body: "We traced BMAA, a neurotoxin made by cyanobacteria, from the cycad roots of Guam into the brains of ALS and Alzheimer's patients. It slips into proteins in place of the amino acid L-serine and makes them misfold and tangle. Today we monitor it in the air over the Great Salt Lake and the waters of Florida." },
  { n: "02", key: "Diagnose", title: "One blood draw.", body: "It can take around 12 months to get an ALS diagnosis. Our blood test is based on a unique genetic fingerprint that differentiates people with ALS from healthy controls. Similar tests for Parkinson's, Alzheimer's, and Multiple Sclerosis are under development." },
  { n: "03", key: "Treat", title: "A naturally occurring amino acid.", body: "In laboratory and animal studies, increasing L-serine prevented BMAA from being built into proteins. Our FDA-approved clinical trial of L-serine for Mild Cognitive Impairment at Houston Methodist is nearing completion, and separate Phase II trials will begin soon for ALS and Parkinson's disease." },
];

const COLORS = { signal: "#62E27C", soft: "#8FD592", toxin: "#C9F7D3" };

export default function BclBrain() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const [state, setState] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    const canvas = canvasRef.current, section = sectionRef.current;
    if (!canvas || !section) return;
    let scene: Scene | null = null;
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Load three.js only when the section is close to the viewport.
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      import("./brainScene")
        .then(({ createBrainScene }) => {
          if (cancelled) return;
          scene = createBrainScene(canvas, COLORS);
          if (!scene) { setState("fallback"); return; }
          scene.setReduced(reduced);
          onScroll();
          setState("ready");
        })
        .catch(() => { if (!cancelled) setState("fallback"); });
    }, { rootMargin: "800px 0px" });
    near.observe(section);

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = section.getBoundingClientRect();
        const total = r.height - window.innerHeight;
        const p = total > 0 ? Math.max(0, Math.min(1, -r.top / total)) : 0;
        scene?.setProgress(p);
        setStage(Math.min(2, Math.floor(p * 3)));
      });
    };
    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      scene?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    section.addEventListener("pointermove", onPointer);
    return () => {
      cancelled = true;
      near.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative h-[260vh] bg-[#0F1211]">
      <div className="sticky top-0 grid h-svh grid-rows-[38svh_1fr] overflow-hidden lg:grid-cols-2 lg:grid-rows-1">
        {/* Brain */}
        <div className="relative">
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 block h-full w-full transition-opacity duration-1000 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
          />
          {state === "fallback" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/assets/bcl/brain-poster.jpg" alt="" className="absolute inset-0 h-full w-full object-contain" />
          )}
          <div aria-hidden="true" className="absolute bottom-6 left-6 flex gap-6 font-mono-brand text-[11px] uppercase tracking-[0.14em] text-[#62E27C] lg:bottom-10 lg:left-10">
            <span>Stage {STAGES[stage].n} / 03</span>
            <span>{STAGES[stage].key}</span>
          </div>
        </div>

        {/* Stages */}
        <div className="flex flex-col justify-start px-6 pb-6 lg:justify-center lg:px-0 lg:pr-20 lg:pb-0">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <span className="font-mono-brand text-[11px] uppercase tracking-[0.14em] text-[#62E27C]">Prevention · Diagnosis · Treatment</span>
            <span className="flex gap-2" aria-hidden="true">
              {STAGES.map((s, i) => (
                <i key={s.n} className={`block h-[2px] w-7 transition-colors duration-300 ${i <= stage ? "bg-[#62E27C]" : "bg-white/20"}`} />
              ))}
            </span>
          </div>
          <ol className="mt-4 grid lg:mt-8">
            {STAGES.map((s, i) => (
              <li
                key={s.n}
                className={`col-start-1 row-start-1 flex gap-5 transition-all ${i === stage ? "translate-y-0 opacity-100 duration-500 delay-150" : "pointer-events-none translate-y-3 opacity-0 duration-150"}`}
                aria-hidden={i !== stage}
              >
                <span className="font-mono-brand text-sm text-[#62E27C] pt-1">{s.n}</span>
                <div>
                  <p className="font-mono-brand text-[11px] uppercase tracking-[0.14em] text-white/60">{s.key}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl lg:text-4xl">{s.title}</h3>
                  <p className="mt-3 max-w-[46ch] text-[13px] leading-relaxed text-gray-400 sm:text-sm lg:text-base">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
