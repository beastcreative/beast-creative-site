import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import IconButton from "@/components/ui/IconButton";
import StatCounter from "@/components/ui/StatCounter";
import RelatedCaseStudies from "@/components/ui/RelatedCaseStudies";

export const metadata: Metadata = {
  alternates: { canonical: "https://beastcreativeagency.com/work/brain-chemistry-labs" },
  title: "Brain Chemistry Labs | Nonprofit Research Website Built for Major Donors",
  description:
    "Beast Creative redesigned and rebuilt brainchemistrylabs.org for a Jackson Hole neurodegenerative research nonprofit: a site built for major donors and their advisors, with 8 research program pages, 112 news articles, and SEO and AEO structure from launch day.",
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

const tags = ["Web Design", "Web Development", "SEO", "AEO", "Brand System", "Content Migration"];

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
    label: "Make the Science Easy to Find",
    detail:
      "We organized twenty years of work into one page per research program, a publications library, a dated news archive, and full profiles for the scientists. Site search ties it together, so a visitor can go from a disease to the papers behind it in a few clicks.",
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

const trustPills = ["81% to research", "Audited 2025", "Charity Navigator 4-star", "501(c)(3)", "EIN on the page"];

const shadow = { boxShadow: "0px 5px 15px 0px rgba(0,0,0,0.3)" };

export default function BrainChemistryLabsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      {/* HERO */}
      <section className="relative bg-beast-black pt-28 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-near-black to-beast-black" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <AnimatedSection>
              <div className="flex flex-wrap gap-2 mb-5">
                {tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-beast-pink/15 text-beast-pink border border-beast-pink/20">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="section-eyebrow text-beast-yellow mb-3">Case Study: Brain Chemistry Labs · 2026 · Nonprofit</p>
              <h1 className="text-display-hero font-display font-extrabold text-white mb-6 leading-tight">
                Serious Science.{" "}
                <span>A Site to Match.</span>
              </h1>
              <p className="text-body-lead text-gray-300 max-w-xl">
                Brain Chemistry Labs is a nonprofit research institute in Jackson Hole, Wyoming, working on the prevention, diagnosis, and treatment of diseases like ALS and Alzheimer&apos;s. Their work runs on major gifts. We designed and built a new website for the people who make those gifts, and launched it with the SEO and AEO structure to get the research found.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.15} className="flex justify-center lg:justify-end">
              <div className="w-full max-w-xl rounded-2xl overflow-hidden border border-white/10" style={shadow}>
                <Image
                  src="/assets/bcl-home.jpg"
                  alt="Brain Chemistry Labs homepage: Improving Patient Outcomes, over video of scientists in the Jackson Hole lab"
                  width={2000}
                  height={1250}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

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
            <div className="lg:col-span-2 space-y-12 order-2 lg:order-1">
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

      {/* SITE SHOWCASE */}
      <section className="bg-white py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">Inside the Site</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">See It Live.</h2>
            <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
              Not a mockup: these are screenshots of the live site at brainchemistrylabs.org. Clean, lab-white design with green used only where it signals something, and the institute&apos;s own people and lab on every page.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden border border-light-border" style={shadow}>
              <Image src="/assets/bcl-research.jpg" alt="Brain Chemistry Labs research page: Prevention, Diagnosis, Treatment, with a senior scientist in the lab" width={2000} height={1250} className="w-full h-auto" />
            </div>
            <p className="text-sm text-gray-500 mt-3">The research hub: prevention, diagnosis, and treatment, told through the scientists doing the work.</p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden border border-light-border" style={shadow}>
                <Image src="/assets/bcl-give.jpg" alt="Brain Chemistry Labs Ways to Give page with the audited 81, 16, 3 percent split, Charity Navigator rating, and EIN" width={2000} height={1250} className="w-full h-auto" />
              </div>
              <p className="text-sm text-gray-500 mt-3">The giving page leads with the proof: audited split, charity rating, and tax ID.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-light-border" style={shadow}>
                <Image src="/assets/bcl-people.jpg" alt="Brain Chemistry Labs Our People page listing institute staff with photos and titles" width={2000} height={1250} className="w-full h-auto" />
              </div>
              <p className="text-sm text-gray-500 mt-3">Real people, real credentials: staff, research affiliates, and the board, each easy to find.</p>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 mt-8">
            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden border border-light-border" style={shadow}>
                <Image src="/assets/bcl-impact.jpg" alt="Brain Chemistry Labs Our Impact page: 21 milestone papers, 20 years of research, 81 percent of gifts to research" width={2000} height={1250} className="w-full h-auto" />
              </div>
              <p className="text-sm text-gray-500 mt-3">Our Impact turns twenty years of papers into a timeline a donor can follow.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl overflow-hidden border border-light-border bg-[#0F1211] flex justify-center" style={shadow}>
                <Image src="/assets/bcl-mobile.jpg" alt="Brain Chemistry Labs homepage on a phone, with the Give button in the header" width={780} height={1688} className="h-auto w-1/2 lg:w-[58%]" />
              </div>
              <p className="text-sm text-gray-500 mt-3">On a phone, the Give button never leaves the header.</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <RelatedCaseStudies related={["teksbuilder", "sweet-sensi", "sun-bird"]} />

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
