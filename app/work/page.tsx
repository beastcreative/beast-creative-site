import type { Metadata } from "next";
import AnimatedSection from "@/components/ui/AnimatedSection";
import IconButton from "@/components/ui/IconButton";
import WorkGrid from "@/components/ui/WorkGrid";

export const metadata: Metadata = {
  alternates: { canonical: "https://beastcreativeagency.com/work" },
  title: "Our Work | Case Studies",
  description:
    "Real campaigns. Real numbers. See how Beast Creative Agency delivers 8x industry benchmarks for CPG brands and ambitious businesses nationwide.",
};

const caseStudies = [
  {
    client: "TEKSBuilder",
    campaign: "Idea to Launched SaaS in One Week",
    heroStat: "1 Week",
    heroStatLabel: "idea to launched, revenue-ready SaaS",
    year: "2026",
    categories: ["App & SaaS Development", "AI Product", "Branding"],
    href: "/work/teksbuilder",
    image: "/assets/teksbuilder-hero.jpg",
    highlight: true,
    stats: [
      { label: "Build", value: "7 days", sub: "idea → live" },
      { label: "Types", value: "6", sub: "× 4 reading levels" },
      { label: "Standards", value: "K-12", sub: "every subject" },
    ],
  },
  {
    client: "Brain Chemistry Labs",
    campaign: "A Research Website Built for Major Donors",
    heroStat: "141",
    heroStatLabel: "pages launched, built for donors and search",
    year: "2026",
    categories: ["Web Design", "Web Development", "SEO + AEO"],
    href: "/work/brain-chemistry-labs",
    image: "/assets/bcl-home.jpg",
    highlight: false,
    stats: [
      { label: "Research", value: "8", sub: "program pages" },
      { label: "News", value: "112", sub: "articles" },
      { label: "Giving", value: "1 click", sub: "every page" },
    ],
  },
  {
    client: "Sun-Bird Seasonings",
    campaign: "Bird Herd: National Walmart Rollout Campaign",
    heroStat: "36,581",
    heroStatLabel: "consumer emails on $6K budget",
    year: "2021",
    categories: ["CPG Marketing", "Paid Social", "Sweepstakes"],
    href: "/work/sun-bird",
    image: "/assets/sunbird-ad-green.jpg",
    highlight: true,
    stats: [
      { label: "CTR", value: "7.03%", sub: "vs 0.89% avg" },
      { label: "CPC", value: "$0.12", sub: "vs $0.28 avg" },
      { label: "Reach", value: "208K", sub: "paid" },
    ],
  },
  {
    client: "Williams Foods",
    campaign: "Back-to-School \"Williamize Your Food\" Sweepstakes",
    heroStat: "22,043",
    heroStatLabel: "entries on $4K budget",
    year: "2021",
    categories: ["CPG Marketing", "Paid Social", "Sweepstakes"],
    href: "/work/williams-bts",
    image: "/assets/williams-bts-hero.jpg",
    highlight: false,
    stats: [
      { label: "CTR", value: "3.89%", sub: "vs 0.89% avg" },
      { label: "CPC", value: "$0.18", sub: "vs $0.28 avg" },
      { label: "Over Goal", value: "2.2x", sub: "target: 10K" },
    ],
  },
  {
    client: "Williams Foods",
    campaign: "All-Stars: March Madness Digital Trading Cards",
    heroStat: "13,660",
    heroStatLabel: "entries in 24 days",
    year: "2022",
    categories: ["CPG Marketing", "Campaign Design", "Paid Social"],
    href: "/work/williams-allstars",
    image: "/assets/allstars-ad-announcement.png",
    highlight: false,
    stats: [
      { label: "Reach", value: "200K", sub: "total" },
      { label: "Duration", value: "24", sub: "days" },
      { label: "Cards", value: "8", sub: "unique" },
    ],
  },
  {
    client: "Sweet Sensi",
    campaign: "CBD E-Commerce Growth",
    heroStat: "500%+",
    heroStatLabel: "MRR growth",
    year: "2023-2024",
    categories: ["SEO", "Social Media", "E-Commerce"],
    href: "/work/sweet-sensi",
    image: "/assets/sweet-sensi-gummies.jpg",
    highlight: false,
    stats: [
      { label: "Strategy", value: "SEO", sub: "+ Social" },
      { label: "Email CTR", value: "9.5%", sub: "vs 0.82% avg" },
      { label: "Channels", value: "2x", sub: "compounding" },
    ],
  },
  {
    client: "Coinline",
    campaign: "Brand Naming & Identity",
    heroStat: "0",
    heroStatLabel: "explanation needed: the name speaks for itself",
    year: "2022",
    categories: ["Branding", "Naming", "Identity Design"],
    href: "/work/coinline",
    image: "/assets/coinline/brand-hero.jpg",
    gradientFrom: "#1a0a14",
    gradientTo: "#10060d",
    logo: { src: "/assets/logos/coinline.png", width: 524, height: 90 },
    highlight: false,
    stats: [
      { label: "Name", value: "1", sub: "perfect" },
      { label: "Research", value: "Extensive", sub: "gaming culture" },
      { label: "Ready", value: "Launch", sub: "ready" },
    ],
  },
  {
    client: "Williams Foods",
    campaign: "Williams Bowl: NFL Season Sweepstakes",
    heroStat: "6,020",
    heroStatLabel: "entries on $1.5K budget",
    year: "2021",
    categories: ["CPG Marketing", "Paid Social"],
    href: "/work/williams-bowl",
    image: "/assets/williams-bowl-banner.jpg",
    highlight: false,
    stats: [
      { label: "Budget", value: "$1.5K", sub: "ad spend" },
      { label: "CPC", value: "$0.16", sub: "vs $0.28 avg" },
      { label: "New Likes", value: "872", sub: "Facebook" },
    ],
  },
  {
    client: "Pioneer",
    campaign: "Site Rebuild, Migration + SEO for a Brand Since 1851",
    heroStat: "233",
    heroStatLabel: "301 redirects kept 280 of 310 old URLs reaching a live page",
    year: "Ongoing",
    categories: ["Web Design", "SEO", "Site Migration"],
    href: "/work/pioneer",
    image: "/assets/pioneer-home.jpg",
    gradientFrom: "#0a0a1a",
    gradientTo: "#060612",
    logo: { src: "/assets/logos/pioneer.png", width: 182, height: 117 },
    highlight: false,
    stats: [
      { label: "Clicks Kept", value: "~12.9K", sub: "off 404s" },
      { label: "Links Kept", value: "1,078", sub: "sites" },
      { label: "Schema", value: "168", sub: "recipes" },
    ],
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="relative bg-beast-black pt-28 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-near-black to-beast-black" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-20">
          <AnimatedSection>
            <p className="section-eyebrow text-beast-pink mb-4">Our Work</p>
            <h1 className="text-display-hero font-display font-extrabold text-white max-w-3xl mb-6">
              Work That Wins.
            </h1>
            <p className="text-body-lead text-gray-300 max-w-2xl">
              Real campaigns. Real clients. Real numbers. Every one of these is verified, named, and repeatable.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <WorkGrid caseStudies={caseStudies} />

      <section className="bg-beast-black py-16 lg:py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <AnimatedSection>
            <h2 className="font-display text-4xl font-bold text-white tracking-normal mb-4">
              Ready to Be Our Next Case Study?
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Every one of these campaigns started with a simple conversation. Let&apos;s have yours.
            </p>
            <IconButton href="/growth-assessment?type=work" icon="calendar">Start Your Growth Assessment</IconButton>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
