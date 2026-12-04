"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import BrowserFrame from "@/components/ui/BrowserFrame";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";

gsap.registerPlugin(useGSAP);

const TAGS = ["Web Design", "Web Development", "SEO", "AEO", "Brand System", "Content Migration"];

export default function BclHero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".bcl-hero-text", { y: 36, opacity: 0, duration: 0.75, stagger: 0.12 })
          .from(".bcl-hero-browser", { y: 60, opacity: 0, scale: 0.96, duration: 1.1, ease: "power3.inOut" }, "-=0.6")
          .from(".bcl-hero-phone", { y: 90, opacity: 0, rotate: -4, duration: 1, ease: "back.out(1.4)" }, "-=0.55");
      });
    },
    { scope: root }
  );

  // Gentle 3D lean toward the cursor (desktop pointers only).
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.setProperty("--ry", `${x * 8}deg`);
    stage.current.style.setProperty("--rx", `${-y * 6}deg`);
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--ry", "0deg");
    stage.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-beast-black pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0 bg-gradient-to-br from-near-black to-beast-black" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-20">
        <div>
          <div className="bcl-hero-text mb-5 flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-full border border-beast-pink/20 bg-beast-pink/15 px-3 py-1 text-xs font-semibold text-beast-pink">
                {tag}
              </span>
            ))}
          </div>
          <p className="bcl-hero-text section-eyebrow mb-3 text-beast-yellow">Case Study: Brain Chemistry Labs · 2026 · Nonprofit</p>
          <h1 className="bcl-hero-text text-display-hero mb-6 font-display font-extrabold leading-tight text-white">
            Serious Science.{" "}
            <span>A Site to Match.</span>
          </h1>
          <p className="bcl-hero-text text-body-lead max-w-xl text-gray-300">
            Brain Chemistry Labs is a nonprofit research institute in Jackson Hole, Wyoming, working on the prevention, diagnosis, and treatment of diseases like ALS and Alzheimer&apos;s. Their work runs on major gifts. We designed and built a new website for the people who make those gifts, and launched it with the SEO and AEO structure to get the research found.
          </p>
        </div>

        <div
          ref={stage}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative pb-10 pl-10 sm:pl-16 lg:pb-14"
          style={{ perspective: "1400px" }}
        >
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))", transformStyle: "preserve-3d" }}
          >
            <BrowserFrame url="brainchemistrylabs.org" tone="dark" className="bcl-hero-browser">
              <InViewVideo
                src="/assets/bcl/home.mp4"
                poster="/assets/bcl/home-poster.jpg"
                label="Scrolling the Brain Chemistry Labs homepage on desktop"
                className="block aspect-[1440/900] w-full object-cover"
              />
            </BrowserFrame>
            <div className="bcl-hero-phone absolute -bottom-10 -left-10 w-[34%] max-w-[190px] sm:-left-16 lg:-bottom-14" style={{ transform: "translateZ(60px)" }}>
              <PhoneFrame>
                <InViewVideo
                  src="/assets/bcl/m-home.mp4"
                  poster="/assets/bcl/m-home-poster.jpg"
                  label="Scrolling the Brain Chemistry Labs homepage on a phone"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
