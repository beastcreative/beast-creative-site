// The pioneerbrand.com migration in numbers, read left to right: every old URL
// mapped, the redirects set up, and how many old URLs reach a live page in one
// step. Figures are Beast's migration records for the site.

const OLD_URLS = 310;
const REDIRECTS = 233;
const ONE_HOP = 280;

const steps = [
  { n: OLD_URLS.toString(), label: "Old URLs mapped", detail: "Every URL from the old Elementor site, accounted for." },
  { n: REDIRECTS.toString(), label: "Permanent 301 redirects", detail: "Built from WordPress's own record of old slugs, not guesses." },
  { n: ONE_HOP.toString(), label: "Reach a live page in one step", detail: "One hop from the old address to the right new page." },
];

export default function MigrationLedger() {
  const pct = Math.round((ONE_HOP / OLD_URLS) * 100);
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
      <ol className="grid gap-px overflow-hidden rounded-xl bg-black/5 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.label} className="relative bg-white p-5">
            <span className="led-label text-beast-black/45">0{i + 1}</span>
            <p className="mt-2 font-display text-4xl font-extrabold leading-none text-beast-black">{s.n}</p>
            <p className="mt-2 font-display text-sm font-bold text-beast-black">{s.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-gray-500">{s.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold text-beast-black">Old URLs that land on a live page in one step</p>
          <p className="font-display text-2xl font-extrabold text-beast-pink">{pct}%</p>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/5" role="img" aria-label={`${ONE_HOP} of ${OLD_URLS} old URLs, ${pct} percent`}>
          <div className="h-full rounded-full bg-beast-pink" style={{ width: `${(ONE_HOP / OLD_URLS) * 100}%` }} />
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-near-black px-5 py-4">
          <p className="font-display text-2xl font-extrabold text-beast-yellow">~12,900</p>
          <p className="mt-1 text-xs leading-relaxed text-gray-400">search clicks that would otherwise have hit a 404 page</p>
        </div>
        <div className="rounded-xl bg-near-black px-5 py-4">
          <p className="font-display text-2xl font-extrabold text-beast-yellow">1,078</p>
          <p className="mt-1 text-xs leading-relaxed text-gray-400">linking websites whose links still land on a real page</p>
        </div>
      </div>

      <p className="mt-5 font-mono-brand text-[11px] leading-relaxed text-gray-500">
        URL pattern: dated blog posts → <span className="text-beast-black">/recipe/recipe-name/</span> and <span className="text-beast-black">/product/product-name/</span>
      </p>
    </div>
  );
}
