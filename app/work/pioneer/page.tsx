import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import IconButton from "@/components/ui/IconButton";
import StatCounter from "@/components/ui/StatCounter";
import RelatedCaseStudies from "@/components/ui/RelatedCaseStudies";
import ClipReel, { type Clip } from "@/components/ui/ClipReel";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";
import FaqAccordion from "@/components/ui/FaqAccordion";
import DeviceHero from "@/components/work/DeviceHero";
import RecipeFinder from "@/components/work/pioneer/RecipeFinder";
import MigrationLedger from "@/components/work/pioneer/MigrationLedger";
import SchemaPeek from "@/components/work/pioneer/SchemaPeek";
import { faqSchema } from "@/lib/schema";

const URL = "https://beastcreativeagency.com/work/pioneer";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: "Pioneer Brand Case Study: SEO Site Migration",
  description:
    "How Beast rebuilt pioneerbrand.com, mapped 310 old URLs with 233 redirects, and added Recipe schema to 168 recipes for Google and AI search.",
  openGraph: {
    title: "Pioneer Brand Case Study: SEO Site Migration | Beast Creative Agency",
    description:
      "A 175-year-old food brand rebuilt on WordPress and Bricks without losing its search traffic, with Recipe and Product schema, llms.txt, and ongoing SEO.",
    url: URL,
    images: ["/assets/pioneer-home.jpg"],
  },
};

const GOLD = "#B07F1C";

// ── Schema ──────────────────────────────────────────────────────────────────
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pioneer Brand: Rebuilding a 175-Year-Old Food Brand's Website Without Losing Its Search Traffic",
  description:
    "How Beast Creative Agency rebuilt pioneerbrand.com on WordPress and Bricks, migrated 168 recipes and 41 products with 233 permanent redirects, and built the technical SEO, structured data, and AI search setup it runs on today.",
  image: "https://beastcreativeagency.com/assets/pioneer-home.jpg",
  mainEntityOfPage: URL,
  author: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  publisher: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  about: {
    "@type": "Brand",
    name: "Pioneer",
    url: "https://pioneerbrand.com",
  },
  mentions: [
    { "@type": "Organization", name: "C.H. Guenther & Son", url: "https://chg.com" },
    { "@type": "Thing", name: "301 redirect" },
    { "@type": "Thing", name: "Schema.org Recipe structured data" },
    { "@type": "Thing", name: "llms.txt" },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://beastcreativeagency.com" },
    { "@type": "ListItem", position: 2, name: "Work", item: "https://beastcreativeagency.com/work" },
    { "@type": "ListItem", position: 3, name: "Pioneer", item: URL },
  ],
};

// ── Content ─────────────────────────────────────────────────────────────────
const faqs = [
  {
    question: "What did Beast Creative do for Pioneer Brand?",
    answer:
      "Beast rebuilt pioneerbrand.com on WordPress with the Bricks Builder, replacing an Elementor site, and migrated 168 recipes and 41 products to clean /recipe/ and /product/ URLs. We ran the technical SEO, structured data, AI search setup, analytics, and trademark compliance, and we still maintain and advise on the site.",
  },
  {
    question: "How did Beast migrate pioneerbrand.com without losing search traffic?",
    answer:
      "We mapped all 310 old URLs and set up 233 permanent (301) redirects, using WordPress's own record of old URL slugs instead of guessing from similar URLs. 280 old URLs now reach a live page in one step, which kept about 12,900 search clicks and links from 1,078 websites from landing on 404 errors.",
  },
  {
    question: "What structured data does pioneerbrand.com use?",
    answer:
      "Custom-coded schema.org JSON-LD, built as a WordPress mu-plugin. All 168 recipes carry Recipe schema with ingredients, step-by-step instructions, prep, cook, and total time, servings, category, keywords, images, and video where a recipe has one. All 41 products carry Product schema with brand, description, size, and images. Organization and WebSite schema tie the Pioneer brand to its parent company, C.H. Guenther.",
  },
  {
    question: "Why doesn't Pioneer's recipe schema include star ratings?",
    answer:
      "Because there are no ratings to report. We don't add made-up aggregateRating or review markup, and we don't add offer markup where a brand doesn't sell online. Fake markup can cost a site its rich results, and it's not honest.",
  },
  {
    question: "How is pioneerbrand.com set up for AI search?",
    answer:
      "The site serves a dynamic llms.txt file that tells AI crawlers what Pioneer is and where its products and recipes live. Combined with complete Recipe and Product schema and clear, descriptive copy on every page, AI assistants and answer engines can read and cite the site accurately.",
  },
  {
    question: "What platform is pioneerbrand.com built on?",
    answer:
      "WordPress with the Bricks Builder, a custom design system with navy and gold color tokens and self-hosted web fonts, custom post types and Advanced Custom Fields content models for recipes and products, and Rank Math Pro for SEO.",
  },
  {
    question: "Does Beast still work on pioneerbrand.com?",
    answer:
      "Yes. We monitor Google Search Console, keep the content up to date, review structured data with Pioneer's SEO partner, and report on performance in Google Analytics 4. Pioneer is also the template for a single SEO and AI search standard across C.H. Guenther's brands.",
  },
];

const workstreams = [
  {
    title: "Site Rebuild",
    items: [
      "Full redesign and rebuild on WordPress with the Bricks Builder, replacing the old Elementor site.",
      "A custom design system: navy and gold color tokens, reusable CSS utility and component classes, and self-hosted web fonts.",
      "Custom post types and Advanced Custom Fields content models for Recipe Details, Product Details, and recipe and product categories.",
      "Reusable templates: mega menu header, footer, recipe single and archive, product single and archive.",
    ],
  },
  {
    title: "Technical SEO",
    items: [
      "A full audit of the old site: title tags, meta descriptions, one H1 per page, indexation, duplicate pages, page weight, and sitemap coverage.",
      "Rank Math Pro set up with XML sitemaps, title templates, Open Graph tags, and noindex rules for thin archive, search, and template pages.",
      "Indexation fixed: thin archives noindexed, templates out of the sitemap, the homepage's duplicate H1 removed.",
      "Visible breadcrumbs on recipe and product pages, WebP images, and Core Web Vitals work.",
    ],
  },
  {
    title: "Structured Data",
    items: [
      "Custom-coded JSON-LD, built as a WordPress mu-plugin.",
      "Recipe schema on all 168 recipes, including HowToStep instructions and VideoObject where a recipe has a video.",
      "Product schema on all 41 products: brand, description, size, and images.",
      "Organization and WebSite schema, plus a knowledge graph entity placing Pioneer under its parent, C.H. Guenther. Rich results checked regularly in Search Console.",
    ],
  },
  {
    title: "AI Search (GEO + AEO)",
    items: [
      "A dynamic llms.txt file that guides AI crawlers to Pioneer's products and recipes.",
      "Complete, honest schema so answer engines read the facts straight from the page.",
      "Clear category descriptions and product copy written to answer real questions.",
    ],
  },
  {
    title: "Content + Catalog SEO",
    items: [
      "Meta descriptions written for all 217 public URLs: no duplicates, every one within length limits.",
      "Page titles rewritten across the catalog, and SEO descriptions for all 13 recipe and product categories.",
      "Product titles and descriptions that tell package sizes apart, with the size in titles and headings.",
      "Keyword research and a tracking sheet that ranks high-volume recipe keywords by priority, plus ongoing updates like the Heritage page for Pioneer's 175 years.",
    ],
  },
  {
    title: "Trademark Compliance",
    items: [
      "Researched Pioneer's federal trademark registrations with the USPTO.",
      "Set the rule for the registered trademark symbol: on the first mention and in product names, not on every mention.",
      "Built an automated checker that scans the whole site, flags missing or wrong ® symbols, and guided the fixes site-wide.",
    ],
  },
  {
    title: "Analytics + Reporting",
    items: [
      "Google Analytics 4 and Google Search Console reporting.",
      "A before-and-after performance report on the redesign for Pioneer's marketing team.",
      "Traced a measurement drop to its cause: the cookie consent banner was blocking GA4 tracking on all 13 C.H. Guenther brand sites.",
    ],
  },
  {
    title: "Ongoing Advisory",
    items: [
      "Search Console monitoring: sitemap submission, indexing problems, and rich result errors.",
      "Structured data reviews and QA with Pioneer's SEO partner.",
      "Pioneer is the template for one SEO and AI search standard across C.H. Guenther's brands, with a written program framework: six pillars, a migration protocol, and a responsibility chart (RACI).",
      "Privacy Policy and Terms of Use pages created.",
    ],
  },
];

const results = [
  { label: "Search equity kept", detail: "280 of 310 old URLs reach a live page in one step, keeping about 12,900 search clicks and 1,078 linking websites off 404 pages." },
  { label: "Every recipe is a rich result candidate", detail: "full Recipe schema on all 168 recipes, Product schema on all 41 products." },
  { label: "Clean, honest markup", detail: "no fake ratings, no offer markup for a brand that doesn't sell online." },
  { label: "217 pages, 217 unique descriptions", detail: "every public URL has its own meta description within length limits." },
  { label: "Readable by AI", detail: "a dynamic llms.txt and complete schema give answer engines the facts directly." },
  { label: "Trademark done right", detail: "® usage set from USPTO records and checked site-wide by an automated tool." },
  { label: "Measurement fixed", detail: "a consent banner blocking GA4 found and flagged across all 13 C.H. Guenther brand sites." },
];

const phones = [
  { src: "/assets/pioneer/m-home.mp4", poster: "/assets/pioneer/m-home-poster.jpg", label: "Scrolling the Pioneer homepage on a phone", caption: "Homepage: the mixes, then dinner ideas.", tilt: "-4deg", delay: "0s", dur: "6s" },
  { src: "/assets/pioneer/m-recipe.mp4", poster: "/assets/pioneer/m-recipe-poster.jpg", label: "Scrolling the Pioneer Chicken and Dumplings recipe on a phone", caption: "A recipe you can cook from, one-handed.", tilt: "2deg", delay: "0.6s", dur: "7s" },
  { src: "/assets/pioneer/m-where.mp4", poster: "/assets/pioneer/m-where-poster.jpg", label: "Scrolling the Pioneer Where to Buy page on a phone", caption: "Where to Buy: the store, or Instacart.", tilt: "-2deg", delay: "1.2s", dur: "6.5s" },
];

const clips: Clip[] = [
  {
    tab: "Recipes",
    kicker: "/recipes · Filters",
    title: "Dinner in Two Taps",
    caption: "Pick a meal, pick a mix, and the recipe grid reshuffles without reloading the page.",
    url: "pioneerbrand.com/recipes",
    src: "/assets/pioneer/recipes.mp4",
    poster: "/assets/pioneer/recipes-poster.jpg",
    label: "Filtering Pioneer recipes by Breakfast and then Baked Goods and Desserts",
  },
  {
    tab: "Products",
    kicker: "/products · Catalog",
    title: "The Whole Pantry",
    caption: "41 products, filtered the same way, from pancake mixes to the full gravy lineup.",
    url: "pioneerbrand.com/products",
    src: "/assets/pioneer/products.mp4",
    poster: "/assets/pioneer/products-poster.jpg",
    label: "Filtering the Pioneer product catalog to pancake and waffle mixes, then gravy mixes",
  },
  {
    tab: "Our Heritage",
    kicker: "/our-heritage · Story",
    title: "175 Years in One Scroll",
    caption: "Archival photos of the original mill, updated for Pioneer's 175th year.",
    url: "pioneerbrand.com/our-heritage",
    src: "/assets/pioneer/heritage.mp4",
    poster: "/assets/pioneer/heritage-poster.jpg",
    label: "Scrolling the Pioneer Our Heritage page",
  },
];

const recipeFields = ["Ingredients", "HowToStep instructions", "Prep, cook + total time", "Servings", "Category", "Keywords", "Images", "Video where available"];

export default function PioneerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />

      <DeviceHero
        tags={["Site Migration", "Web Design + Development", "Technical SEO", "Structured Data", "AEO + GEO", "Analytics"]}
        eyebrow="Case Study: Pioneer · A C.H. Guenther Brand · Ongoing"
        title={<>Since 1851.{" "}<span>Rebuilt to Be Found.</span></>}
        lead={
          <>
            Pioneer® has made gravy and baking mixes since 1851. We rebuilt pioneerbrand.com from the ground up, moved 168 recipes and 41 products while keeping the search traffic they had earned, and set the site up to be read by Google and AI search. We still run it.
          </>
        }
        url="pioneerbrand.com"
        desktop={{ src: "/assets/pioneer/home.mp4", poster: "/assets/pioneer/home-poster.jpg", label: "Scrolling the Pioneer homepage on desktop" }}
        mobile={{ src: "/assets/pioneer/m-home.mp4", poster: "/assets/pioneer/m-home-poster.jpg", label: "Scrolling the Pioneer homepage on a phone" }}
      />

      {/* STATS BAR */}
      <section className="bg-beast-yellow py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCounter value={233} label="301 Redirects" sublabel="mapped from 310 old URLs" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={12900} prefix="~" label="Search Clicks Kept" sublabel="that would have hit a 404" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={1078} label="Linking Sites Kept" sublabel="their links still land" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={168} label="Recipes With Schema" sublabel="plus 41 products" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="bg-section-offwhite py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* MAIN COLUMN */}
            <div className="lg:col-span-2 space-y-14 order-2 lg:order-1 min-w-0">
              {/* AT A GLANCE (answer first, for people and answer engines) */}
              <AnimatedSection>
                <div className="rounded-2xl border-l-4 border-beast-pink bg-white p-6 lg:p-8">
                  <p className="section-eyebrow text-beast-pink mb-2">At a Glance</p>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-beast-black mb-3">
                    What Beast Built for Pioneer
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Beast Creative rebuilt pioneerbrand.com, the website for Pioneer gravy and baking mixes from C.H. Guenther, on WordPress and Bricks. We migrated 168 recipes and 41 products to clean URLs with 233 permanent redirects, so 280 of the 310 old URLs still reach a live page in one step. Every recipe and product carries custom schema, the site serves an llms.txt for AI search, and Beast still runs its SEO, analytics, and upkeep.
                  </p>
                </div>
              </AnimatedSection>

              {/* THE BRIEF */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Brief</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  A New Site, Without Starting Search From Zero.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Pioneer is a family brand out of Texas, milling flour since 1851 and making the gravy, biscuit, and pancake mixes found in pantries across the country. Its old site ran on Elementor, with recipes published as dated blog posts. Years of search clicks and links from other websites pointed at those old addresses.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The job: rebuild the site so it&apos;s easier to cook from and easier to manage, move every recipe and product to a clean structure, and do it without throwing away the search traffic the brand had earned. Then make every page readable by Google and by the AI tools people now ask what to make for dinner.
                </p>
              </AnimatedSection>

              {/* THE MIGRATION */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Migration</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  310 Old URLs. Mapped, Not Guessed.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Migrations often lose traffic when redirects are guessed: match the old URL to whatever new page looks similar and hope. We used WordPress&apos;s own record of every old URL slug to map each address to its true new home, then set up permanent 301 redirects that send people and search engines straight to the right page.
                </p>
                <MigrationLedger />
              </AnimatedSection>

              {/* THE REBUILD */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Rebuild</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  A Design System and Content Model Built to Grow.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We replaced Elementor with WordPress and the Bricks Builder, then built Pioneer its own design system: navy and gold color tokens, reusable component classes, and self-hosted fonts. Recipes and products became their own content types with structured fields, so adding a recipe means filling in prep time, servings, ingredients, and steps, not formatting a blog post.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Reusable templates run the mega menu, footer, and every recipe and product page, so a new recipe gets the same layout, breadcrumbs, and structured data as the other 168.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { k: "Built on", v: "WordPress · Bricks" },
                    { k: "Content model", v: "Custom post types + ACF" },
                    { k: "SEO", v: "Rank Math Pro" },
                  ].map((s) => (
                    <div key={s.k} className="rounded-xl bg-near-black px-5 py-4">
                      <p className="font-mono-brand text-[11px] uppercase tracking-[0.14em] text-gray-500">{s.k}</p>
                      <p className="mt-1 font-display text-lg font-bold text-white">{s.v}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              {/* STRUCTURED DATA */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">Structured Data</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Schema Google, and AI, Can Trust.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  We custom-coded the structured data as a WordPress mu-plugin, so it can&apos;t be switched off by accident. Every recipe tells search engines its ingredients, steps, times, servings, and video. Every product states its brand, size, and description. And the brand itself is defined as Pioneer, part of C.H. Guenther. This is what Google reads on a Pioneer recipe:
                </p>
                <SchemaPeek />
              </AnimatedSection>

              {/* MOBILE */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">On the Phone</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Built for the Phone Propped on the Counter.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-10">
                  Recipes get read in the grocery aisle and cooked from a phone leaning on the backsplash. Each recipe opens with times and servings, a Jump to Recipe button, and an ingredient checklist. These are recordings of the live site.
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
                      <figcaption className="mt-5 text-center text-sm text-gray-500">{p.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </AnimatedSection>

              {/* THE RESULTS */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Results</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-6">
                  Rebuilt, Migrated, and Still Found.
                </h2>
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
                    { label: "Client", value: "Pioneer, a C.H. Guenther brand" },
                    { label: "Industry", value: "Food · Consumer packaged goods" },
                    { label: "Founded", value: "1851, Texas" },
                    { label: "Platform", value: "WordPress · Bricks · Rank Math Pro" },
                    { label: "Replaced", value: "Elementor site" },
                    { label: "Services", value: "Site Migration, Web Design, Development, Technical SEO, Structured Data, AEO + GEO, Content SEO, Trademark Compliance, Analytics, Advisory" },
                    { label: "Status", value: "Live, ongoing" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between py-3 border-b border-gray-100 last:border-0 gap-4">
                      <span className="text-sm text-gray-500 shrink-0">{item.label}</span>
                      <span className="text-sm font-semibold text-beast-black text-right">{item.value}</span>
                    </div>
                  ))}
                  <div className="mt-5">
                    <IconButton href="https://pioneerbrand.com" target="_blank" rel="noopener noreferrer" className="w-full justify-center">
                      Visit the Live Site ↗
                    </IconButton>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="bg-near-black rounded-2xl p-6 border border-beast-pink/20">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-2">Recipe Schema, All 168</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    What every Pioneer recipe tells Google and AI search:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recipeFields.map((p) => (
                      <span key={p} className="rounded-full border text-xs px-3 py-1" style={{ borderColor: `${GOLD}99`, color: "#E2B856" }}>
                        {p}
                      </span>
                    ))}
                  </div>
                  <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-gray-400">
                    <strong className="text-white">Our rule:</strong>{" "}no made-up ratings or reviews, and no offer markup for a brand that doesn&apos;t sell online.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-4">Planning a Redesign?</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    We rebuild sites without losing the search traffic you&apos;ve earned, then set them up for Google and AI search.
                  </p>
                  <IconButton href="/services/seo-aeo" variant="dark" className="w-full justify-center">
                    SEO + AEO Services →
                  </IconButton>
                  <Link href="/services/web-design" className="mt-3 block text-center text-sm font-semibold text-beast-black hover:text-beast-pink transition-colors">
                    Web Design &amp; Development →
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* EVERYTHING WE DO */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">The Full Scope</p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-beast-black mb-4 max-w-3xl">
              Everything We Do for Pioneer.
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
              The launch was the start. Here is the full scope of what Beast has done for pioneerbrand.com, and what we still do today.
            </p>
          </AnimatedSection>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/5 bg-black/5 sm:grid-cols-2 lg:grid-cols-4">
            {workstreams.map((w, i) => (
              <div key={w.title} className="bg-white">
              <AnimatedSection delay={(i % 4) * 0.06} className="h-full">
                <div className="h-full p-6">
                  <p className="led-label text-beast-pink">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-beast-black">{w.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {w.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm leading-relaxed text-gray-600">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-beast-pink" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Running more than one brand? Read how we approach{" "}
            <Link href="/blog/multi-brand-seo-holding-companies" className="font-semibold text-beast-black underline decoration-beast-pink/40 underline-offset-4 hover:text-beast-pink">
              SEO for multi-brand companies
            </Link>
            .
          </p>
        </div>
      </section>

      {/* RECIPE FINDER: live interactive */}
      <section className="bg-[#153A9D] py-16 lg:py-24 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow mb-2 text-[#F2C55C]">The Centerpiece</p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4 max-w-3xl">
              The Recipe Finder. Try It Right Here.
            </h2>
            <p className="text-white/75 leading-relaxed max-w-2xl mb-10">
              The recipe filter we built for pioneerbrand.com, running on Pioneer&apos;s real recipe library. Pick a meal, pick a mix, and watch the results change. Tap any recipe to open it on their site.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <RecipeFinder />
          </AnimatedSection>
        </div>
      </section>

      {/* MOTION: recordings of the live site */}
      <section className="bg-[#F4F4F4] py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">In Motion</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">See It Working.</h2>
            <p className="text-gray-600 leading-relaxed max-w-2xl mb-12">
              Recordings of the live site. Each one plays, then hands off to the next. Pick a row or a tab to jump between them.
            </p>
          </AnimatedSection>
          <AnimatedSection>
            <ClipReel clips={clips} site="Pioneer" accent={GOLD} tone="light" />
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-2">FAQ</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-8">Questions About the Pioneer Project</h2>
            <FaqAccordion faqs={faqs} />
          </AnimatedSection>
        </div>
      </section>

      {/* RELATED */}
      <RelatedCaseStudies related={["brain-chemistry-labs", "sun-bird", "sweet-sensi"]} />

      {/* CTA */}
      <section className="bg-beast-black py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-white mb-4">Redesigning Without Losing Rankings?</h2>
            <p className="text-gray-400 mb-8">We map every URL, build the schema, and keep your search traffic through the move. Let&apos;s look at your site.</p>
            <IconButton href="/growth-assessment?type=work" icon="calendar">Start Your Growth Assessment</IconButton>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
