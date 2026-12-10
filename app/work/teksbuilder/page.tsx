import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import IconButton from "@/components/ui/IconButton";
import StatCounter from "@/components/ui/StatCounter";
import RelatedCaseStudies from "@/components/ui/RelatedCaseStudies";
import ClipReel, { type Clip } from "@/components/ui/ClipReel";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";
import DeviceHero from "@/components/work/DeviceHero";
import FourClicks from "@/components/work/teks/FourClicks";
import WorkFaq from "@/components/work/WorkFaq";

export const metadata: Metadata = {
  alternates: { canonical: "https://beastcreativeagency.com/work/teksbuilder" },
  title: "TEKSBuilder | Idea to Launched SaaS in One Week",
  description:
    "Beast Creative built TEKSBuilder, an AI resource generator for teachers, from idea to launched SaaS in one week, then scaled the same codebase into a network of state platforms, each mapped to its own teaching standards.",
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "TEKSBuilder: Idea to Launched SaaS in One Week",
  description:
    "How Beast Creative Agency built and launched TEKSBuilder, an AI resource generator for teachers, from idea to live SaaS in one week, then scaled it into a network of state-specific platforms.",
  image: "https://beastcreativeagency.com/assets/teksbuilder-hero.jpg",
  author: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  publisher: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  about: {
    "@type": "SoftwareApplication",
    name: "TEKSBuilder",
    applicationCategory: "EducationApplication",
    operatingSystem: "Web",
    url: "https://teksbuilder.com",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free tier: 10 resources, no credit card" },
  },
};

const tags = ["SaaS Development", "AI Product", "Branding", "UX/UI", "SEO + AEO", "Pricing Strategy"];

const approach = [
  {
    n: "1",
    label: "Scope to the One Job That Matters",
    detail:
      "Teachers don't want an \"AI platform.\" They want tonight's worksheet done. Every scoping decision flowed from that: a few clicks from standard to printout, no prompt-writing, no blank page. Features that didn't serve the core job were cut from v1.",
  },
  {
    n: "2",
    label: "AI-Assisted Development, Senior Oversight",
    detail:
      "The build ran on our AI-assisted development process (the same agentic tooling behind our operations agent, Segundo), with human decisions on architecture, UX, and quality. That's how a full SaaS with auth, billing, a standards database, and a generation engine ships in days instead of months.",
  },
  {
    n: "3",
    label: "Differentiation as the Killer Feature",
    detail:
      "Every generated resource ships in four reading levels (below grade, on grade, above grade, and ELL support), because that's the reality of a real classroom. It's the feature generic AI tools can't match and the one teachers talk about.",
  },
  {
    n: "4",
    label: "Launch-Ready, Not Just Code-Complete",
    detail:
      "TEKSBuilder went live with a conversion-optimized marketing site, a free tier (10 resources, no credit card), teacher and school pricing, GA4 tracking, and SEO/AEO structure targeting how teachers actually search. Launch day was a marketing event, not a deploy.",
  },
  {
    n: "5",
    label: "The State-by-State Playbook",
    detail:
      "Texas has TEKS. Virginia has SOL. Georgia has GSE. Every state names and organizes its standards differently, which means every state is its own search market with its own keywords. We architected one codebase to power a dedicated platform per state, each mapped to its own standards and its own SEO footprint. One week of product; a national footprint behind it.",
  },
];

const results = [
  { label: "Idea → launched SaaS in one week", detail: "vs the 6 to 12 month industry norm for a product of this scope." },
  { label: "Every K-12 standard, all subjects", detail: "a full standards database powering the generation engine." },
  { label: "24 resource formats × four reading levels", detail: "worksheets, lesson plans, exit tickets, assessments, review games, and more, each differentiated below / on / above grade + ELL." },
  { label: "A growing network of state platforms", detail: "one codebase, each state mapped to its own standards, branding, and search footprint." },
  { label: "Launched with its funnel built in", detail: "free tier, teacher and school pricing, analytics, and SEO/AEO structure live on day one." },
];

const phones = [
  { src: "/assets/teks/m-home.mp4", poster: "/assets/teks/m-home-poster.jpg", label: "Scrolling the TEKSBuilder homepage on a phone", caption: "The pitch, the sample, the proof.", tilt: "-4deg", delay: "0s", dur: "6s" },
  { src: "/assets/teks/m-steps.mp4", poster: "/assets/teks/m-steps-poster.jpg", label: "Scrolling the How it works section of TEKSBuilder on a phone", caption: "Four clicks, standard to printout.", tilt: "2deg", delay: "0.6s", dur: "7s" },
  { src: "/assets/teks/m-pricing.mp4", poster: "/assets/teks/m-pricing-poster.jpg", label: "Scrolling the TEKSBuilder pricing page on a phone", caption: "Pricing a teacher can say yes to.", tilt: "-2deg", delay: "1.2s", dur: "6.5s" },
];

const clips: Clip[] = [
  {
    tab: "How it works",
    kicker: "/ · Four clicks",
    title: "Standard to Printout",
    caption: "Pick a grade and subject, choose the standard, pick a format, print. Then 24 formats to choose from.",
    url: "teksbuilder.com",
    src: "/assets/teks/steps.mp4",
    poster: "/assets/teks/steps-poster.jpg",
    label: "Scrolling the How it works and formats sections of TEKSBuilder",
  },
  {
    tab: "Reading levels",
    kicker: "/ · Differentiation",
    title: "Four Reading Levels",
    caption: "The feature teachers talk about, then the finished document: student copy, teacher copy, answer key, and exports.",
    url: "teksbuilder.com",
    src: "/assets/teks/levels.mp4",
    poster: "/assets/teks/levels-poster.jpg",
    label: "Scrolling the differentiation and finished document sections of TEKSBuilder",
  },
  {
    tab: "Pricing",
    kicker: "/pricing · Funnel",
    title: "Free to Start",
    caption: "A free tier with no credit card, then teacher and school plans. The funnel shipped on day one.",
    url: "teksbuilder.com/pricing",
    src: "/assets/teks/pricing.mp4",
    poster: "/assets/teks/pricing-poster.jpg",
    label: "Scrolling the TEKSBuilder pricing page",
  },
];

const statePills = ["TX · TEKS", "VA · SOL", "GA · GSE", "FL · BEST", "+ more states"];

const faqs = [
  {
    "question": "What is TEKSBuilder?",
    "answer": "An AI resource generator for K-12 teachers, built in-house by Beast Creative. A teacher picks a grade, subject, and standard, chooses a resource type, and gets a print-ready, standards-aligned resource in seconds, with versions for below-grade, on-grade, above-grade, and ELL students. It is live at teksbuilder.com."
  },
  {
    "question": "How did Beast build TEKSBuilder in one week?",
    "answer": "By scoping v1 to the one job teachers care about, standard to printout in a few clicks, and building with Beast's AI-assisted development process, with people making the calls on architecture, UX, and quality. That's how a full SaaS with auth, billing, a standards database, and a generation engine shipped in days instead of the usual 6 to 12 months."
  },
  {
    "question": "What can teachers make with TEKSBuilder?",
    "answer": "24 resource formats, from worksheets, lesson plans, and exit tickets to assessments and review games, each in four reading levels: below grade, on grade, above grade, and ELL support."
  },
  {
    "question": "How does TEKSBuilder work beyond Texas?",
    "answer": "Every state names and organizes its standards differently: Texas has TEKS, Virginia has SOL, Georgia has GSE, Florida has BEST. Beast built one codebase that powers a dedicated platform per state, each mapped to its own standards and its own search footprint."
  },
  {
    "question": "Can Beast build a product like this for my idea?",
    "answer": "Yes. TEKSBuilder is the proof behind Beast's AI App and SaaS Development service. Bring your idea to a free scoping call and we'll tell you what the smallest launchable version looks like, what it costs, and how fast it can be live."
  }
];

export default function TeksbuilderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <DeviceHero
        tags={tags}
        eyebrow="Case Study: TEKSBuilder · 2026 · In-House Product"
        title={<>Idea to Launched SaaS{" "}<span>In One Week.</span></>}
        lead="TEKSBuilder turns any teaching standard into a print-ready, differentiated classroom resource in seconds. Beast took it from concept to live, revenue-ready SaaS in one week, then scaled the same codebase into a network of state platforms. This is what AI-assisted development looks like when the team building it also knows how to launch it."
        url="teksbuilder.com"
        desktop={{ src: "/assets/teks/home.mp4", poster: "/assets/teks/home-poster.jpg", label: "Scrolling the TEKSBuilder homepage on desktop" }}
        mobile={{ src: "/assets/teks/m-home.mp4", poster: "/assets/teks/m-home-poster.jpg", label: "Scrolling the TEKSBuilder homepage on a phone" }}
      />

      {/* STATS BAR */}
      <section className="bg-beast-yellow py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCounter value={7} label="Days to Launch" sublabel="idea → live SaaS" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={24} label="Resource Formats" sublabel="worksheets to review games" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={4} label="Reading Levels" sublabel="below / on / above / ELL" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={100} suffix="%" label="In-House Build" sublabel="strategy · brand · code · launch" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="bg-section-offwhite py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* MAIN COLUMN */}
            <div className="lg:col-span-2 space-y-12 order-2 lg:order-1">
              {/* THE BRIEF */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Brief</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Teachers Were Losing Their Sundays. We Saw a Product.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Teachers spend hours every week translating state standards into worksheets, lesson plans, and assessments. Generic AI chatbots can&apos;t do it well: they don&apos;t know the standards, they don&apos;t format for the classroom, and they don&apos;t differentiate for the range of reading levels in a real classroom.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  The product thesis was simple: a teacher picks a grade, subject, and specific standard, chooses a resource type, and gets a clean, print-ready, standards-aligned resource in seconds, with built-in versions for below-grade, on-grade, above-grade, and ELL students.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Instead of pitching the idea to a client, we built it as our own product: every decision made with our own money on the line.
                </p>
                <div className="bg-white rounded-xl p-5 border-l-4 border-beast-pink mt-6">
                  <p className="font-display font-bold text-beast-black text-sm mb-1">The Stakes</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    This case study is the proof behind our AI App &amp; SaaS Development service. If we claim we can take a client from idea to launched product in weeks, we should be able to show we&apos;ve done it: publicly, with a product anyone can sign up for and use today.
                  </p>
                </div>
              </AnimatedSection>

              {/* THE APPROACH */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Approach</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-6">
                  Build Like a Product Team. Launch Like a Marketing Agency.
                </h2>
                <div className="space-y-6">
                  {approach.map((item) => (
                    <div key={item.n} className="flex gap-4">
                      <span className="w-8 h-8 rounded-full bg-beast-pink/10 border border-beast-pink/20 text-beast-pink font-display font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                        {item.n}
                      </span>
                      <div>
                        <p className="font-display font-bold text-beast-black mb-1">{item.label}</p>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              {/* MOBILE */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">On the Phone</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Built for the Phone in the Teachers&apos; Lounge.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-10">
                  Teachers find TEKSBuilder on their phones, between classes. The whole funnel works there too. These are recordings of the live site.
                </p>
                <div className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 pt-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
                  {phones.map((p) => (
                    <figure key={p.src} className="w-[62%] shrink-0 snap-center sm:w-auto">
                      <div className="float-bob" style={{ "--float-delay": p.delay, "--float-dur": p.dur } as React.CSSProperties}>
                        <div className="tilt-lift" style={{ "--tilt": p.tilt } as React.CSSProperties}>
                          <PhoneFrame>
                            <InViewVideo src={p.src} poster={p.poster} label={p.label} className="absolute inset-0 h-full w-full object-cover object-top" />
                          </PhoneFrame>
                        </div>
                      </div>
                      <figcaption className="mt-5 text-center text-sm text-gray-600">{p.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </AnimatedSection>

              {/* THE RESULTS */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Results</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Shipped, Live, and Growing.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  TEKSBuilder launched in 2026 and is live now at teksbuilder.com. Early traction numbers will be published here as they accumulate. Same policy as every Beast case study: real numbers, attributed, documented.
                </p>
                <ul className="space-y-3 mb-8">
                  {results.map((item) => (
                    <li key={item.label} className="flex gap-3">
                      <svg className="w-4 h-4 text-beast-pink shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        <strong className="text-beast-black">{item.label}:</strong> {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
                <blockquote className="border-l-4 border-beast-yellow bg-white rounded-r-xl px-6 py-5">
                  <p className="font-display text-xl font-bold text-beast-black leading-snug mb-3">
                    &ldquo;Every agency says they move fast now because of AI. Fine. Show me the product. Ours is live. Sign up and use it.&rdquo;
                  </p>
                  <cite className="text-sm text-gray-500 not-italic">John Speer, Co-Owner/COO, Beast Creative Agency</cite>
                </blockquote>
              </AnimatedSection>
            </div>

            {/* SIDEBAR */}
            <div className="space-y-6 order-1 lg:order-2">
              <AnimatedSection>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-5">Project Overview</h3>
                  {[
                    { label: "Product", value: "TEKSBuilder" },
                    { label: "Type", value: "In-house SaaS" },
                    { label: "Launched", value: "2026" },
                    { label: "Build time", value: "~1 week" },
                    { label: "Market", value: "K-12 teachers" },
                    { label: "Model", value: "Freemium → Teacher → School" },
                    { label: "Stack", value: "Next.js · AI APIs · Stripe" },
                    { label: "Services", value: "Strategy, Brand, UX/UI, Full-Stack Dev, Pricing, SEO/AEO" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between py-3 border-b border-gray-100 last:border-0 gap-4">
                      <span className="text-sm text-gray-500 shrink-0">{item.label}</span>
                      <span className="text-sm font-semibold text-beast-black text-right">{item.value}</span>
                    </div>
                  ))}
                  <div className="mt-5">
                    <IconButton href="https://teksbuilder.com" target="_blank" rel="noopener noreferrer" className="w-full justify-center">
                      Visit TEKSBuilder Live ↗
                    </IconButton>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="bg-near-black rounded-2xl p-6 border border-beast-pink/20">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-2">One Codebase. Every State.</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    Every state names its standards differently. We built once, then launched a dedicated platform per state, each mapped to its own standards.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {statePills.map((sp) => (
                      <span key={sp} className="rounded-full border border-beast-green/40 text-beast-green text-xs px-3 py-1">
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-4">Want This For Your Idea?</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    We built ours in a week. The same team can build and launch yours: see the service, or book a free scoping call.
                  </p>
                  <IconButton href="/services/app-development" variant="dark" className="w-full justify-center">
                    AI App &amp; SaaS Development →
                  </IconButton>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* CENTERPIECE: try the flow */}
      <section className="bg-[#0F4549] py-16 lg:py-24 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow mb-2 text-[#F4B740]">The Centerpiece</p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4 max-w-3xl">Four Clicks. Try Them Right Here.</h2>
            <p className="text-white/75 leading-relaxed max-w-2xl mb-10">
              The whole product promise in one interaction: standard in, classroom-ready worksheet out. Click through the flow the way a teacher does.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <FourClicks />
          </AnimatedSection>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="bg-[#F4F4F4] py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">Inside the Product</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">See It Live.</h2>
            <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
              Not a mockup: these are recordings of the shipped product, live now at teksbuilder.com. Standard to printout in four clicks, 24 resource formats, four reading levels, and a full pricing funnel.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <ClipReel clips={clips} site="TEKSBuilder" accent="#EF6C52" tone="light" />
          </AnimatedSection>
        </div>
      </section>

      <WorkFaq title="Questions About TEKSBuilder" faqs={faqs} />


      {/* RELATED */}
      <RelatedCaseStudies related={["brain-chemistry-labs", "sweet-sensi", "coinline"]} />

      {/* CTA */}
      <section className="bg-beast-black py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <AnimatedSection>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
              We Built Ours in a Week.{" "}
              <span>What&apos;s Yours Waiting On?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Bring your app idea to a free scoping call. We&apos;ll tell you what the smallest launchable version looks like, what it costs, and how fast it can be live.
            </p>
            <IconButton href="/growth-assessment?type=work">
              Scope My App (Free Call)
            </IconButton>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
