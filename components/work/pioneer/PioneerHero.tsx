"use client";

import { CSSProperties, ReactNode, useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import InViewVideo from "@/components/ui/InViewVideo";

gsap.registerPlugin(useGSAP);

// Pioneer's own visual language is tilted photo prints on a table (their
// heritage page). The hero borrows it: recordings of the live site, a recipe
// photo and the original Pioneer Flour Mills seal, scattered like prints.
// Each print sits at its own depth and drifts with the cursor (mouse only);
// on load they drop onto the table one by one. Reduced motion: static.

interface PrintProps {
  children: ReactNode;
  caption?: string;
  /** Position and size inside the stage, as inline style (top/left/width...). */
  place: CSSProperties;
  rotate: number;
  /** How far it drifts with the cursor, in px at the stage edge. */
  depth: number;
  z: number;
}

function Print({ children, caption, place, rotate, depth, z }: PrintProps) {
  return (
    <div
      className="ph-print absolute"
      style={{
        ...place,
        zIndex: z,
        transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px), 0) rotate(${rotate}deg)`,
        transition: "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      <div className="bg-[#FBF8F2] p-[3.5%] pb-0 shadow-[0_22px_50px_-18px_rgba(0,0,0,0.75)] ring-1 ring-black/10">
        {children}
        <p className="py-[5%] text-center font-mono-brand text-[10px] uppercase tracking-[0.14em] text-[#153A9D] sm:text-[11px]">
          {caption}
        </p>
      </div>
    </div>
  );
}

interface PioneerHeroProps {
  tags: string[];
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
}

export default function PioneerHero({ tags, eyebrow, title, lead }: PioneerHeroProps) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".ph-text", { y: 36, opacity: 0, duration: 0.75, stagger: 0.12 })
          // Prints drop onto the table: fall in from above, slightly bigger, settle.
          .from(".ph-drop", { y: -70, scale: 1.08, opacity: 0, duration: 0.9, ease: "back.out(1.3)", stagger: 0.14 }, "-=0.5");
      });
    },
    { scope: root }
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    stage.current.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    stage.current.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--mx", "0");
    stage.current?.style.setProperty("--my", "0");
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-beast-black pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0 bg-gradient-to-br from-near-black to-beast-black" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-20">
        <div>
          <div className="ph-text mb-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-full border border-beast-pink/20 bg-beast-pink/15 px-3 py-1 text-xs font-semibold text-beast-pink">
                {tag}
              </span>
            ))}
          </div>
          <p className="ph-text section-eyebrow mb-3 text-beast-yellow">{eyebrow}</p>
          <h1 className="ph-text text-display-hero mb-6 font-display font-extrabold leading-tight text-white">{title}</h1>
          <p className="ph-text text-body-lead max-w-xl text-gray-300">{lead}</p>
        </div>

        <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative">
          <div ref={stage} className="relative mx-auto aspect-[1.08/1] w-full max-w-[640px]">
            {/* Recipe photo, behind, top right */}
            <div className="ph-drop absolute inset-0" style={{ zIndex: 1 }}>
              <Print place={{ top: "0%", right: "2%", width: "38%" }} rotate={7} depth={14} z={1} caption="168 recipes">
                <Image src="/assets/pioneer/recipes/chicken-and-dumplings-recipe.webp" alt="Chicken and Dumplings, one of Pioneer's recipes" width={480} height={320} className="block aspect-[3/2] w-full object-cover" />
              </Print>
            </div>
            {/* Desktop recording, the main print */}
            <div className="ph-drop absolute inset-0" style={{ zIndex: 2 }}>
              <Print place={{ top: "14%", left: "0%", width: "80%" }} rotate={-3} depth={8} z={2} caption="pioneerbrand.com">
                <InViewVideo
                  src="/assets/pioneer/home.mp4"
                  poster="/assets/pioneer/home-poster.jpg"
                  label="Scrolling the Pioneer homepage on desktop"
                  className="block aspect-[1440/900] w-full object-cover"
                />
              </Print>
            </div>
            {/* Phone recording, front, bottom right */}
            <div className="ph-drop absolute inset-0" style={{ zIndex: 3 }}>
              <Print place={{ bottom: "0%", right: "4%", width: "29%" }} rotate={5} depth={22} z={3} caption="On a phone">
                <InViewVideo
                  src="/assets/pioneer/m-home.mp4"
                  poster="/assets/pioneer/m-home-poster.jpg"
                  label="Scrolling the Pioneer homepage on a phone"
                  className="block aspect-[9/16] w-full object-cover object-top"
                />
              </Print>
            </div>
            {/* The original flour mill seal, like a sticker on the pile */}
            <div className="ph-drop absolute inset-0" style={{ zIndex: 4 }}>
              <div
                className="absolute bottom-[4%] left-[6%] w-[22%]"
                style={{
                  transform: "translate3d(calc(var(--mx, 0) * 28px), calc(var(--my, 0) * 28px), 0) rotate(-10deg)",
                  transition: "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <Image
                  src="/assets/pioneer/seal.webp"
                  alt="The original Pioneer Flour Mills seal from C.H. Guenther & Son, San Antonio"
                  width={292}
                  height={292}
                  className="h-auto w-full drop-shadow-[0_16px_24px_rgba(0,0,0,0.6)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
