"use client";

import { ReactNode, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import BrowserFrame from "@/components/ui/BrowserFrame";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";
import TiltStage from "@/components/ui/TiltStage";

gsap.registerPlugin(useGSAP);

export interface DeviceVideo {
  src: string;
  poster: string;
  /** What the recording shows, for screen readers. */
  label: string;
}

interface DeviceHeroProps {
  tags: string[];
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  /** Address shown in the browser bar, e.g. "pioneerbrand.com". */
  url: string;
  desktop: DeviceVideo;
  mobile: DeviceVideo;
}

/**
 * Case study hero for website work: copy on the left, a dark browser window
 * playing a desktop recording of the live site, and a phone overlapping it
 * playing the mobile recording. Both lean toward the cursor (TiltStage).
 * Intro animation is skipped for reduced motion.
 */
export default function DeviceHero({ tags, eyebrow, title, lead, url, desktop, mobile }: DeviceHeroProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(".dh-text", { y: 36, opacity: 0, duration: 0.75, stagger: 0.12 })
          .from(".dh-browser", { y: 60, opacity: 0, scale: 0.96, duration: 1.1, ease: "power3.inOut" }, "-=0.6")
          .from(".dh-phone", { y: 90, opacity: 0, rotate: -4, duration: 1, ease: "back.out(1.4)" }, "-=0.55");
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-beast-black pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0 bg-gradient-to-br from-near-black to-beast-black" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-20">
        <div>
          <div className="dh-text mb-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-full border border-beast-pink/20 bg-beast-pink/15 px-3 py-1 text-xs font-semibold text-beast-pink">
                {tag}
              </span>
            ))}
          </div>
          <p className="dh-text section-eyebrow mb-3 text-beast-yellow">{eyebrow}</p>
          <h1 className="dh-text text-display-hero mb-6 font-display font-extrabold leading-tight text-white">{title}</h1>
          <p className="dh-text text-body-lead max-w-xl text-gray-300">{lead}</p>
        </div>

        <TiltStage className="relative pb-10 pl-10 sm:pl-16 lg:pb-14">
          <BrowserFrame url={url} tone="dark" className="dh-browser">
            <InViewVideo src={desktop.src} poster={desktop.poster} label={desktop.label} className="block aspect-[1440/900] w-full object-cover" />
          </BrowserFrame>
          <div className="dh-phone absolute -bottom-10 -left-10 w-[34%] max-w-[190px] sm:-left-16 lg:-bottom-14" style={{ transform: "translateZ(60px)" }}>
            <PhoneFrame>
              <InViewVideo src={mobile.src} poster={mobile.poster} label={mobile.label} className="absolute inset-0 h-full w-full object-cover object-top" />
            </PhoneFrame>
          </div>
        </TiltStage>
      </div>
    </section>
  );
}
