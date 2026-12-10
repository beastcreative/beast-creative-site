import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import IconButton from "@/components/ui/IconButton";
import StatCounter from "@/components/ui/StatCounter";
import RelatedCaseStudies from "@/components/ui/RelatedCaseStudies";
import ClipReel, { type Clip } from "@/components/ui/ClipReel";
import PhoneFrame from "@/components/ui/PhoneFrame";
import InViewVideo from "@/components/ui/InViewVideo";
import DeviceHero from "@/components/work/DeviceHero";
import RecipeFinder from "@/components/work/pioneer/RecipeFinder";

export const metadata: Metadata = {
  alternates: { canonical: "https://beastcreativeagency.com/work/pioneer" },
  title: "Pioneer Brand Website | Recipe-First Web Design for a Food Brand Since 1851",
  description:
    "Beast Creative designed, built, and maintains pioneerbrand.com for Pioneer, the gravy and baking mix brand founded in 1851: 168 filterable recipes with Recipe structured data, 41 products, and a where-to-buy page with 29 retailers, on WordPress and Bricks.",
  openGraph: { images: ["/assets/pioneer-home.jpg"] },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pioneer: A Recipe-First Website for a Food Brand Founded in 1851",
  description:
    "How Beast Creative Agency designed, built, and maintains pioneerbrand.com, the website for Pioneer gravy and baking mixes.",
  image: "https://beastcreativeagency.com/assets/pioneer-home.jpg",
  author: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  publisher: { "@type": "Organization", name: "Beast Creative Agency", url: "https://beastcreativeagency.com" },
  about: { "@type": "Brand", name: "Pioneer", url: "https://pioneerbrand.com" },
};

const GOLD = "#B07F1C";

const approach = [
  {
    n: "1",
    label: "Answer \"What's for Dinner?\" First",
    detail:
      "Nobody wakes up wanting gravy mix. They want dinner, and Pioneer wins when its mix is the answer. So recipes lead: 168 of them, filterable by meal and by the Pioneer mix they use, so a visitor gets from a craving to a recipe in two taps.",
  },
  {
    n: "2",
    label: "Make Every Recipe Easy to Cook From",
    detail:
      "Each recipe page opens with prep time, cook time, and servings, then a Jump to Recipe button for the cook standing at the stove. Ingredients are a checklist, steps are numbered, and the Pioneer products in the recipe link straight to their product pages.",
  },
  {
    n: "3",
    label: "Put the Shelf One Click Away",
    detail:
      "A Find Us In Stores button sits in the header of every page. The Where to Buy page shows 29 retailers, from Walmart and Kroger to regional grocers, plus an Instacart button for anyone who would rather have it delivered.",
  },
  {
    n: "4",
    label: "Tell 175 Years Like a Family Story",
    detail:
      "Pioneer started with a flour mill on the San Antonio River in 1851. The Our Heritage page tells that story with archival photos of the mill and the original flour seal, written to feel like a family history, not a corporate timeline.",
  },
  {
    n: "5",
    label: "Built to Show Up in Search",
    detail:
      "Every recipe carries full Recipe structured data: times, yield, ingredients, and step-by-step instructions, so Google can show it as a rich result and AI assistants can read it cleanly. Clean URLs and a full sitemap cover the rest.",
  },
];

const results = [
  { label: "Recipes first", detail: "168 recipes, filterable by meal type and by Pioneer mix, with a featured row on the homepage." },
  { label: "A full catalog", detail: "41 products across gravy, baking, pancake and waffle, seasoning, flour and cornmeal, gluten free, and frozen." },
  { label: "Where to buy, from every page", detail: "a Find Us In Stores button in the header, 29 retailers listed, and Instacart for delivery." },
  { label: "Cook-friendly recipe pages", detail: "times and servings up top, Jump to Recipe, an ingredient checklist, and numbered steps." },
  { label: "Search-ready", detail: "Recipe structured data on every recipe, so the details Google shows come straight from the page." },
  { label: "A list that keeps growing", detail: "a Bake Memories Together newsletter signup on every page." },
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
    caption: "Archival photos of the original mill and the story of a family business that started in 1851.",
    url: "pioneerbrand.com/our-heritage",
    src: "/assets/pioneer/heritage.mp4",
    poster: "/assets/pioneer/heritage-poster.jpg",
    label: "Scrolling the Pioneer Our Heritage page",
  },
];

const recipeFeatures = ["Prep + cook time", "Servings", "Jump to Recipe", "Ingredient checklist", "Numbered steps", "Recipe schema"];

export default function PioneerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <DeviceHero
        tags={["Web Design", "Web Development", "SEO", "Recipe + Product Catalog", "Website Care"]}
        eyebrow="Case Study: Pioneer · Food Brand · Since 1851"
        title={<>Since 1851.{" "}<span>Ready for Dinner Tonight.</span></>}
        lead="Pioneer has made gravy and baking mixes since 1851. Families already trust the mix. The website's job is to get them cooking with it and send them to the store for more. We designed and built pioneerbrand.com around that idea, and we maintain it today."
        url="pioneerbrand.com"
        desktop={{ src: "/assets/pioneer/home.mp4", poster: "/assets/pioneer/home-poster.jpg", label: "Scrolling the Pioneer homepage on desktop" }}
        mobile={{ src: "/assets/pioneer/m-home.mp4", poster: "/assets/pioneer/m-home-poster.jpg", label: "Scrolling the Pioneer homepage on a phone" }}
      />

      {/* STATS BAR */}
      <section className="bg-beast-yellow py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCounter value={168} label="Recipes" sublabel="filter by meal + mix" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={41} label="Products" sublabel="7 categories" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={29} label="Retailers Listed" sublabel="plus Instacart delivery" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
            <StatCounter value={175} label="Years of Story" sublabel="since 1851" valueClassName="text-beast-black" labelClassName="text-beast-black/60" sublabelClassName="text-beast-black/40" />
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
                  A Pantry Staple Needs More Than a Product Page.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Pioneer is a family brand out of Texas, milling flour since 1851 and making the gravy, biscuit, and pancake mixes found in pantries across the country. People don&apos;t go looking for a gravy mix. They go looking for what to make tonight.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  So the site had four jobs: give people a dinner idea fast, make the recipe easy to cook from, show them where to buy the mix, and carry 175 years of history without feeling like a museum.
                </p>
                <div className="bg-white rounded-xl p-5 border-l-4 border-beast-pink mt-6">
                  <p className="font-display font-bold text-beast-black text-sm mb-1">The Idea</p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    For a food brand, the recipe is the ad. Every recipe that gets cooked is a box of mix that gets bought again.
                  </p>
                </div>
              </AnimatedSection>

              {/* THE BUILD */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Build</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Built So Their Team Can Keep Adding Recipes.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  A recipe library only works if it keeps growing. We built pioneerbrand.com on WordPress with Bricks, with templates for recipes and products, so adding one means filling in a form, not filing a request with a developer. The new recipe lands in the right filters with its structured data in place.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The work didn&apos;t stop at launch. Beast maintains the site: updates, fixes, new pages, and keeping it fast.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { k: "Built on", v: "WordPress · Bricks" },
                    { k: "Recipe library", v: "168 and counting" },
                    { k: "Maintained by", v: "Beast" },
                  ].map((s) => (
                    <div key={s.k} className="rounded-xl bg-near-black px-5 py-4">
                      <p className="font-mono-brand text-[11px] uppercase tracking-[0.14em] text-gray-500">{s.k}</p>
                      <p className="mt-1 font-display text-lg font-bold text-white">{s.v}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              {/* THE APPROACH */}
              <AnimatedSection>
                <p className="section-eyebrow text-beast-pink mb-2">The Approach</p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-6">
                  Recipes First. The Store Never Far Behind.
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
                  Built for the Phone Propped on the Counter.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-10">
                  Recipes get read in the grocery aisle and cooked from a phone leaning on the backsplash. The mobile site is built for both. These are recordings of the live site.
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
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-beast-black mb-4">
                  Live, Growing, and Looked After.
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  pioneerbrand.com is live and Beast keeps it running. Traffic and search numbers will be added here as they&apos;re reported. Same policy as every Beast case study: real numbers, attributed, documented.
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
                    { label: "Client", value: "Pioneer" },
                    { label: "Industry", value: "Food · Consumer packaged goods" },
                    { label: "Founded", value: "1851, Texas" },
                    { label: "Platform", value: "WordPress · Bricks" },
                    { label: "Services", value: "Web Design, Development, SEO, Recipe + Product Catalog, Ongoing Maintenance" },
                    { label: "Status", value: "Live, maintained by Beast" },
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
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-2">On Every Recipe</h3>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    The same build on all 168, so every recipe is as easy to cook from as the last.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recipeFeatures.map((p) => (
                      <span key={p} className="rounded-full border text-xs px-3 py-1" style={{ borderColor: `${GOLD}99`, color: "#E2B856" }}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.15}>
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-display font-bold text-sm uppercase tracking-widest text-beast-pink mb-4">Selling a Product People Use at Home?</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    We build sites that show people how to use what you make, then where to buy it.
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

      {/* RECIPE FINDER: live interactive */}
      <section className="bg-[#153A9D] py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow mb-2 text-[#F2C55C]">The Centerpiece</p>
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-4 max-w-3xl">
              The Recipe Finder. Try It Right Here.
            </h2>
            <p className="text-white/75 leading-relaxed max-w-2xl mb-10">
              This is the recipe filter we built for pioneerbrand.com, running on Pioneer&apos;s real recipe library. Pick a meal, pick a mix, and watch the results change. Tap any recipe to open it on their site.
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

      {/* RELATED */}
      <RelatedCaseStudies related={["brain-chemistry-labs", "sun-bird", "sweet-sensi"]} />

      {/* CTA */}
      <section className="bg-beast-black py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <AnimatedSection>
            <h2 className="font-display text-3xl font-bold text-white mb-4">Want a Website People Actually Use?</h2>
            <p className="text-gray-400 mb-8">We build sites around what your customers came to do, then make the next step obvious. Let&apos;s look at yours.</p>
            <IconButton href="/growth-assessment?type=work" icon="calendar">Start Your Growth Assessment</IconButton>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
