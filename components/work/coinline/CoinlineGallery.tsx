import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";

// "Brand in the wild" gallery (light section: it sits above the dark Related cards) for the Coinline case study: the identity applied
// to key art, phones, social, apparel and signage. Images are Coinline's own
// brand mockups (public/assets/coinline).

const squares = [
  { src: "/assets/coinline/brand-use-2.jpg", alt: "Coinline photography: a player on an arcade racing cabinet under red light", caption: "Photography direction", tilt: "-5deg", delay: "0s", dur: "6s" },
  { src: "/assets/coinline/brand-use-3.jpg", alt: "Coinline social post: The Arcade of the Future, in pink and green", caption: "Social", tilt: "3deg", delay: "0.7s", dur: "7s" },
  { src: "/assets/coinline/brand-use-4.jpg", alt: "Coinline signage on a city street at sunset: The Arcade of the Future", caption: "Signage", tilt: "-2deg", delay: "1.3s", dur: "6.5s" },
];

const shadow = { boxShadow: "0 24px 60px -16px rgba(0,0,0,0.28)" };

export default function CoinlineGallery() {
  return (
    <section className="bg-[#F4F4F4] py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <AnimatedSection>
          <p className="section-eyebrow text-beast-pink mb-2">The Brand in the Wild</p>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-beast-black mb-4 max-w-3xl">Built to Live Everywhere.</h2>
          <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
            One identity, every surface: key art, the phone in your hand, social, apparel and the sign out front. Hover the cards to straighten them up.
          </p>
        </AnimatedSection>

        {/* Key art + phones */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.45fr_1fr]">
          <AnimatedSection>
            <figure className="group overflow-hidden rounded-2xl border border-black/10" style={shadow}>
              <Image
                src="/assets/coinline/get-in-line.jpg"
                alt="Coinline key art: Get in Line, Insert Coin, over a retro arcade floor"
                width={1920}
                height={1080}
                className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </figure>
            <p className="led-label mt-3 text-beast-black/60">Key art · Get in line</p>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="float-bob mx-auto w-full max-w-[34rem] lg:scale-110" style={{ "--float-dur": "7s" } as React.CSSProperties}>
              <Image
                src="/assets/coinline/phones.png"
                alt="Coinline mobile screens on three phones: Insert Coin, retro gaming for the future"
                width={823}
                height={886}
                className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.25)]"
                sizes="(min-width: 1024px) 35vw, 90vw"
              />
            </div>
            <p className="led-label mt-1 text-center text-beast-black/60">Mobile</p>
          </AnimatedSection>
        </div>

        {/* Tilted square cards */}
        <div className="-mx-6 mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 pt-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0">
          {squares.map((s, i) => (
            <AnimatedSection key={s.src} delay={i * 0.08} className="w-[72%] shrink-0 snap-center sm:w-auto">
              <figure>
                <div className="float-bob" style={{ "--float-delay": s.delay, "--float-dur": s.dur } as React.CSSProperties}>
                  <div className="tilt-lift overflow-hidden rounded-xl border border-black/10" style={{ "--tilt": s.tilt, ...shadow } as React.CSSProperties}>
                    <Image src={s.src} alt={s.alt} width={1080} height={1080} className="h-auto w-full" sizes="(min-width: 640px) 30vw, 72vw" />
                  </div>
                </div>
                <figcaption className="led-label mt-5 text-center text-beast-black/60">{s.caption}</figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>

        {/* Apparel + arcade hero */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[
            { src: "/assets/coinline/shirts.jpg", alt: "Coinline apparel: the CL mark and the Coinline wordmark on white tees", caption: "Apparel" },
            { src: "/assets/coinline/brand-hero.jpg", alt: "Coinline Arcade logo over a neon-lit street at night", caption: "Brand hero" },
          ].map((img, i) => (
            <AnimatedSection key={img.src} delay={i * 0.1}>
              <figure className="group overflow-hidden rounded-2xl border border-black/10" style={shadow}>
                <Image src={img.src} alt={img.alt} width={1920} height={1080} className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" sizes="(min-width: 1024px) 45vw, 100vw" />
              </figure>
              <p className="led-label mt-3 text-beast-black/60">{img.caption}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
