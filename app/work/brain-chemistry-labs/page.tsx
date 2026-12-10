import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import IconButton from "@/components/ui/IconButton";
import StatCounter from "@/components/ui/StatCounter";
import RelatedCaseStudies from "@/components/ui/RelatedCaseStudies";
import ClipReel, { type Clip } from "@/components/ui/ClipReel";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";
import DeviceHero from "@/components/work/DeviceHero";
import BclBrain from "@/components/work/bcl/BclBrain";
import WorkFaq from "@/components/work/WorkFaq";

export const metadata: Metadata = {
  alternates: { canonical: "https://beastcreativeagency.com/work/brain-chemistry-labs" },
  title: "Brain Chemistry Labs | Nonprofit Research Website Built for Major Donors",
  description:
    "Beast Creative designed and built brainchemistrylabs.org for a Jackson Hole neurodegenerative research nonprofit: designed in real code from day one, built for major donors and their advisors, with 8 research program pages, 112 news articles, and SEO and AEO from launch.",
  openGraph: { images: ["/assets/bcl-home.jpg"] },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Brain Chemistry Labs: A Research Website Built for the Donors Who Fund the Science",
  description:
    "How Beast Creative Agency designed, built, and launched a new website for Brain Chemistry Labs, a 501(c)(3) neurodegenerative disease research institute in Jackson Hole, Wyoming.",
  image: "https://beastcreativeagency.com/assets/bcl-home.jpg",
  author: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  publisher: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  about: {
    "@type": "NGO",
    name: "Brain Chemistry Labs",
    url: "https://brainchemistrylabs.org",
    address: { "@type": "PostalAddress", addressLocality: "Jackson", addressRegion: "WY", addressCountry: "US" },
  },
};

const approach = [
  {
    n: "1",
    label: "Design for the Person Writing the Check",
    detail:
      "The site's real audience is a donor considering a major gift and the financial advisor checking the organization out for them. Every page was planned around the questions they ask first: where the money goes, who audits it, and who does the work.",
  },
  {
    n: "2",
    label: "Put the Proof Above the Fold",
    detail:
      "The giving page opens with the audited split of every dollar, the Charity Navigator rating, and the EIN. Nobody has to dig through a PDF to find out whether this is a serious organization. The answer is the first thing they see.",
  },
  {
    n: "3",
    label: "One Click to Give, From Anywhere",
    detail:
      "The board told us giving took too many clicks. Now a Make a Gift button sits in the header of every page and goes straight to the donation form, and major donors get a separate path to start a conversation instead of a checkout.",
  },
  {
    n: "4",
    label: "Let Motion Explain the Science",
    detail:
      "Cyanobacteria, BMAA, and L-serine are hard to explain in a paragraph. So the science moves: an interactive brain that walks through prevention, diagnosis, and treatment, diagrams that draw themselves as you scroll, and a twenty-year timeline you can click through.",
  },
  {
    n: "5",
    label: "Built to Be Found and Cited",
    detail:
      "Clean URLs, a full sitemap, structured data for the organization, its people, and its FAQ, and answers written so Google and AI assistants can quote them directly. When someone asks about this research, the institute's own site is ready to be the source.",
  },
];

const results = [
  { label: "Proof first", detail: "audited allocation, charity rating, and tax ID up front on the giving page, where donors and advisors look first." },
  { label: "One-click giving", detail: "a Make a Gift button in the header of every page, plus a separate path for major gift conversations." },
  { label: "Eight research programs", detail: "from ALS and Alzheimer's to glioblastoma, each with its own page instead of one long scroll." },
  { label: "Every story kept", detail: "112 news articles carried onto the new site, dated and searchable." },
  { label: "Trust in plain sight", detail: "a homepage notice warning visitors about deep fake videos that impersonate the institute's scientists." },
  { label: "Search-ready on day one", detail: "sitemap, structured data, and a 19-question FAQ marked up for Google and AI answer engines." },
];

const phones = [
  { src: "/assets/bcl/m-home.mp4", poster: "/assets/bcl/m-home-poster.jpg", label: "Scrolling the Brain Chemistry Labs homepage on a phone", caption: "Homepage: proof and press before the first scroll ends.", tilt: "-4deg", delay: "0s", dur: "6s" },
  { src: "/assets/bcl/m-menu.mp4", poster: "/assets/bcl/m-menu-poster.jpg", label: "Opening the Brain Chemistry Labs menu on a phone", caption: "One tap opens every research program.", tilt: "2deg", delay: "0.6s", dur: "7s" },
  { src: "/assets/bcl/m-give.mp4", poster: "/assets/bcl/m-give-poster.jpg", label: "Scrolling the Brain Chemistry Labs Ways to Give page on a phone", caption: "Giving: the audited numbers come first.", tilt: "-2deg", delay: "1.2s", dur: "6.5s" },
];

const clips: Clip[] = [
  {
    tab: "Our Story",
    kicker: "/about · Timeline",
    title: "From Guam to a Blood Test",
    caption: "Twenty years of discovery you can click through. Each year opens its own chapter, with photos from the lab and the field.",
    url: "brainchemistrylabs.org/about",
    src: "/assets/bcl/timeline.mp4",
    poster: "/assets/bcl/timeline-poster.jpg",
    label: "Clicking through the Brain Chemistry Labs timeline from 2004 to 2026",
  },
  {
    tab: "Cyanobacteria",
    kicker: "/research/cyanobacteria · Diagram",
    title: "Where BMAA Travels",
    caption: "A diagram that draws itself as you scroll, following the toxin from cyanobacteria up the food chain and into the air.",
    url: "brainchemistrylabs.org/research/cyanobacteria",
    src: "/assets/bcl/bmaa.mp4",
    poster: "/assets/bcl/bmaa-poster.jpg",
    label: "The Where BMAA Travels diagram drawing itself while scrolling",
  },
];

const review =
  "Beast Creative Agency redesigned the Brain Chemistry Labs website. From the beginning they understood the site's key objective was to earn the trust of donors and their financial advisors. They took our board's feedback regarding site navigation and organization and created a site that feels warm, is user friendly and easy to navigate, and puts our giving options front and center. They also set up the site's SEO so people searching for our research can more easily find us. They responded immediately to feedback from the board after the site went live. They are very professional and easy to work with. Highly recommend.";

// The line we highlight inside her review (verbatim substring).
const KEY = "From the beginning they understood the site's key objective was to earn the trust of donors and their financial advisors.";

const trustPills = ["81% to research", "Audited 2025", "Charity Navigator 4-star", "501(c)(3)", "EIN on the page"];

const faqs = [
  {
    "question": "What did Beast Creative build for Brain Chemistry Labs?",
    "answer": "Beast designed and built brainchemistrylabs.org, the new website for Brain Chemistry Labs, a nonprofit research institute in Jackson Hole, Wyoming, working on the prevention, diagnosis, and treatment of diseases like ALS and Alzheimer's. The site launched in 2026 with 141 pages, including 8 research program pages and 112 news articles, built on WordPress with Bricks and set up for SEO and AEO from day one."
  },
  {
    "question": "Who is the Brain Chemistry Labs website designed for?",
    "answer": "Donors considering a major gift and the financial advisors who vet those gifts. Every page was planned around the questions they ask first: where the money goes, who audits it, and who does the work. The giving page opens with the audited split of every dollar, the Charity Navigator rating, and the EIN."
  },
  {
    "question": "How does the new site make giving easier?",
    "answer": "The board said giving took too many clicks. Now a Make a Gift button sits in the header of every page and goes straight to the donation form, and major donors get a separate path to start a conversation instead of a checkout."
  },
  {
    "question": "Why did Beast design the site in real code instead of mockups?",
    "answer": "Every design review was a working website, on the client's laptop and phone, not flat Figma screens. The team and board reacted to how the site actually behaved, so feedback was specific and decisions stuck. Once the design was locked, Beast built the production site on WordPress with Bricks, the platform the institute runs day to day."
  },
  {
    "question": "How is the Brain Chemistry Labs site set up for search and AI answers?",
    "answer": "Clean URLs, a full sitemap, structured data for the organization, its people, and its FAQ, and a 19-question FAQ marked up for Google and AI answer engines. Answers are written so Google and AI assistants can quote the institute's own site directly."
  }
];

export default function BrainChemistryLabsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <DeviceHero
        tags={["Web Design", "Web Development", "SEO", "AEO", "Brand System", "Content Migration"]}
        eyebrow="Case Study: Brain Chemistry Labs · 2026 · Nonprofit"
        title={<>Serious Science.{" "}<span>A Site to Match.</span></>}
        lead="Brain Chemistry Labs is a nonprofit research institute in Jackson Hole, Wyoming, working on the prevention, diagnosis, and treatment of diseases like ALS and Alzheimer's. Their work runs on major gifts. We designed and built a new website for the people who make those gifts, and launched it with the SEO and AEO structure to get the research found."
        url="brainchemistrylabs.org"
        desktop={{ src: "/assets/bcl/home.mp4", poster: "/assets/bcl/home-poster.jpg", label: "Scrolling the Brain Chemistry Labs homepage on desktop" }}
        mobile={{ src: "/assets/bcl/m-home.mp4", poster: "/assets/bcl/m-home-poster.jpg", label: "Scrolling the Brain Chemistry Labs homepage on a phone" }}
      />

      {/* STATS BAR */}
      <section className="bg-beast-yellow py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCounter value={141} label="Pages Launched" sublabel="research · news · people · giving" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={8} label="Research Programs" sublabel="one page each" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={112} label="News Articles" sublabel="dated + searchable" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={1} label="Click to Give" sublabel="from every page" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="bg-section-offwhite py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* MAIN COLUMN */}
            <div className="lg:col-span-2 space-y-14 order-2 lg:order-1 min-w-0">
              {/* THE BRIEF */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Brief</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  The Research Was Serious. The Website Wasn&apos;t Keeping Up.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Brain Chemistry Labs has spent twenty years in Jackson Hole studying what causes neurodegenerative disease and how to stop it. Their scientists have been covered by CNN, Fortune, Newsweek, and PBS. Their website didn&apos;t reflect any of that.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  The board was clear about what had to change. Giving took too many clicks. The financials and charity rating were hard to find. The science was buried. And the people who matter most, donors weighing a major gift and the advisors who vet those gifts, needed to see credibility in the first few seconds.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  They also had a problem most organizations never face: deep fake videos using their scientists&apos; faces to sell supplements. The new site had to set the record straight.
                </p>
                <div className="bg-white rounded-xl p-5 border-l-4 border-beast-pink mt-6">
                  <p className="font-display font-bold text-beast-black text-sm mb-1">The Stakes</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    For a research nonprofit, the website is often the first thing a major donor&apos;s advisor reviews. If it looks dated or hides the numbers, the conversation can end before it starts.
                  </p>
                </div>
              </AnimatedSection>

              {/* THE PROCESS */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Process</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  No Mockups. The Client Clicked the Real Thing From Day One.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We don&apos;t hand clients flat Figma screens and ask them to imagine how it will feel. Every design review for Brain Chemistry Labs was a working website: real pages, real scrolling, real buttons, on their laptop and on their phone.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  That changed the conversations. The team and board reacted to how the site actually behaved, not to a picture of it, so feedback was specific and decisions stuck. Once the design was locked, we built the production site on WordPress with Bricks, the platform the institute runs day to day.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { k: "Designed in", v: "Real code" },
                    { k: "Reviewed on", v: "Desktop + phone" },
                    { k: "Launched on", v: "WordPress · Bricks" },
                  ].map((s) => (
                    <div key={s.k} className="rounded-xl bg-near-black px-5 py-4">
                      <p className="font-mono-brand text-[11px] uppercase tracking-[0.14em] text-white/60">{s.k}</p>
                      <p className="mt-1 font-display text-lg font-bold text-white">{s.v}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              {/* THE APPROACH */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Approach</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-6">
                  Build for Trust. Then Make It Easy to Act.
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
                  Built for the Phone in Their Pocket.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-10">
                  Plenty of donors first meet the institute on a phone, from a news story or a friend&apos;s text. The mobile site gets the same care: the Give button never leaves the header, and every research program is one tap away. These are recordings of the live site.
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
                  Launched, Live, and Built to Grow.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  The new brainchemistrylabs.org launched in 2026. Traffic, search, and giving numbers will be published here as they come in. Same policy as every Beast case study: real numbers, attributed, documented.
                </p>
                <ul className="space-y-3">
                  {results.map((item) => (
                    <li key={item.label} className="flex gap-3">
                      <svg className="w-4 h-4 text-beast-pink shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        <strong className="text-beast-black">{item.label}:</strong> {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
                <figure className="mt-8 rounded-r-xl border-l-4 border-beast-yellow bg-white px-6 py-6">
                  <div className="mb-3 flex items-center gap-1 text-[#FBBC04]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" /></svg>
                    ))}
                    <span className="ml-2 font-mono-brand text-[11px] uppercase tracking-[0.14em] text-gray-600">Google review</span>
                  </div>
                  <blockquote>
                    <p className="text-base leading-relaxed text-gray-600 lg:text-lg">
                      &ldquo;{review.slice(0, review.indexOf(KEY))}
                      <strong className="font-semibold text-beast-black">{KEY}</strong>
                      {review.slice(review.indexOf(KEY) + KEY.length)}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-4 text-sm text-gray-600">Marya King, Brain Chemistry Labs</figcaption>
                </figure>
              </AnimatedSection>
            </div>

            {/* SIDEBAR */}
            <div className="space-y-6 order-1 lg:order-2">
              <AnimatedSection>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-5">Project Overview</h3>
                  {[
                    { label: "Client", value: "Brain Chemistry Labs" },
                    { label: "Type", value: "501(c)(3) research institute" },
                    { label: "Location", value: "Jackson Hole, WY" },
                    { label: "Launched", value: "2026" },
                    { label: "Audience", value: "Major donors + their advisors" },
                    { label: "Platform", value: "WordPress · Bricks" },
                    { label: "Services", value: "Strategy, Brand System, Web Design, Development, Content Migration, SEO, AEO" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between py-3 border-b border-gray-100 last:border-0 gap-4">
                      <span className="text-sm text-gray-500 shrink-0">{item.label}</span>
                      <span className="text-sm font-semibold text-beast-black text-right">{item.value}</span>
                    </div>
                  ))}
                  <div className="mt-5">
                    <IconButton href="https://brainchemistrylabs.org" target="_blank" rel="noopener noreferrer" className="w-full justify-center">
                      Visit the Live Site ↗
                    </IconButton>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="bg-near-black rounded-2xl p-6 border border-beast-pink/20">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-2">The Due Diligence Answers</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    The questions an advisor asks before recommending a gift, answered on the page instead of in a follow-up email.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {trustPills.map((p) => (
                      <span key={p} className="rounded-full border border-beast-green/40 text-beast-green text-xs px-3 py-1">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-4">Need a Site That Earns Trust?</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    We design and build websites that answer the hard questions up front and make the next step obvious.
                  </p>
                  <IconButton href="/services/web-design" variant="dark" className="w-full justify-center">
                    Web Design &amp; Development →
                  </IconButton>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* THE BRAIN: live interactive */}
      <section className="bg-[#0F1211]">
        <div className="max-w-7xl mx-auto px-6 lg:px-20 pt-16 lg:pt-24">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">The Centerpiece</p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4 max-w-3xl">
              The Brain. Running Live, Right Here.
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-2xl">
              This is the interactive section we built for the Brain Chemistry Labs research page, running live on this page. Keep scrolling to move it through the three stages of their work. On a computer, move your cursor over it and it leans with you.
            </p>
          </AnimatedSection>
        </div>
        <BclBrain />
      </section>

      {/* MOTION: recordings of the live site */}
      <section className="bg-[#F4F4F4] py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">In Motion</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">Science You Can Follow.</h2>
            <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
              Screenshots can&apos;t show how this site moves, so these are recordings of the live pages. Each one plays, then hands off to the next. Pick a row or a tab to jump between them.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <ClipReel clips={clips} site="Brain Chemistry Labs" tone="light" />
          </AnimatedSection>
        </div>
      </section>

      <WorkFaq title="Questions About the Brain Chemistry Labs Website" faqs={faqs} />


      {/* RELATED */}
      <RelatedCaseStudies related={["pioneer", "coinline", "sweet-sensi"]} />

      {/* CTA */}
      <section className="bg-beast-black py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <AnimatedSection>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
              Your Work Is Serious.{" "}
              <span>Does Your Website Say So?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Start with a free Growth Assessment. We&apos;ll show you where your site loses trust, where it loses people, and what to fix first.
            </p>
            <IconButton href="/growth-assessment?type=work">
              Start Your Growth Assessment
            </IconButton>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
