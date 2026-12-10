"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import recipes from "./recipes.json";

// A working copy of the recipe filter we built for pioneerbrand.com, running on
// a snapshot of their real recipe library (titles, categories and times as
// published on their site, December 2026). Photos are Pioneer's own, resized
// into public/assets/pioneer/recipes. Each card links to the live recipe.

interface Recipe {
  slug: string;
  title: string;
  meal: string[];
  product: string[];
  prep: number | null;
  cook: number | null;
}

const ALL = recipes as Recipe[];
const NAVY = "#153A9D";
const GOLD = "#B07F1C";
const SHOW = 6;

// Filter order matches the live site.
const MEALS = ["30 Minutes or Less", "Main Dishes", "Baked Goods & Desserts", "Breakfast", "Snacks & Sides", "Soups, Chilis & Chowders"];
const MIXES = ["Gravy Mixes", "Baking Mixes", "Pancake & Waffle Mixes", "Seasoning Mixes", "Flour & Cornmeal", "Gluten Free Products"];

const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

function Pill({ label, on, color, onClick }: { label: string; on: boolean; color: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      style={on ? { backgroundColor: color, borderColor: color, color: "#fff", outlineColor: color } : { borderColor: `${color}55`, color, outlineColor: color }}
    >
      {label}
    </button>
  );
}

export default function RecipeFinder() {
  const [meal, setMeal] = useState<string | null>(null);
  const [mix, setMix] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const matches = useMemo(
    () => ALL.filter((r) => (!meal || r.meal.includes(meal)) && (!mix || r.product.includes(mix))),
    [meal, mix]
  );
  const shown = matches.slice(0, SHOW);

  return (
    <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-[0_30px_80px_-30px_rgba(21,58,157,0.35)] sm:p-8">
      {/* Controls */}
      <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-4">
          <div>
            <p className="led-label mb-2 text-beast-black/60">What are you making?</p>
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              <Pill label="Everything" on={!meal} color={NAVY} onClick={() => setMeal(null)} />
              {MEALS.map((m) => (
                <Pill key={m} label={m} on={meal === m} color={NAVY} onClick={() => setMeal(meal === m ? null : m)} />
              ))}
            </div>
          </div>
          <div>
            <p className="led-label mb-2 text-beast-black/60">With which Pioneer mix?</p>
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              <Pill label="Any mix" on={!mix} color={GOLD} onClick={() => setMix(null)} />
              {MIXES.map((m) => (
                <Pill key={m} label={m} on={mix === m} color={GOLD} onClick={() => setMix(mix === m ? null : m)} />
              ))}
            </div>
          </div>
        </div>
        <p className="flex items-baseline gap-2 font-display text-beast-black lg:block lg:text-right" aria-live="polite">
          <span className="block text-5xl font-extrabold leading-none tabular-nums" style={{ color: NAVY }}>{matches.length}</span>
          <span className="led-label text-beast-black/60">of {ALL.length} recipes</span>
        </p>
      </div>

      {/* Results */}
      <div className="mt-8 grid min-h-[16rem] grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((r) => (
            <motion.a
              key={r.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              href={`https://pioneerbrand.com/recipe/${r.slug}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-xl border border-black/10 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ outlineColor: NAVY }}
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-gray-100">
                <Image
                  src={`/assets/pioneer/recipes/${r.slug}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {(meal ?? r.meal[0]) && (
                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold sm:text-[11px]" style={{ color: NAVY }}>
                    {meal ?? r.meal[0]}
                  </span>
                )}
              </div>
              <div className="p-3 sm:p-4">
                <p className="line-clamp-2 font-display text-sm font-bold leading-snug sm:text-base" style={{ color: NAVY }}>{r.title}</p>
                {r.prep !== null && (
                  <p className="mt-1.5 text-[11px] text-gray-600 sm:text-xs">
                    Prep {fmt(r.prep)}{r.cook !== null && <> · Cook {fmt(r.cook)}</>}
                  </p>
                )}
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
        {matches.length === 0 && (
          <p className="col-span-full self-center text-center text-sm text-gray-600">
            No recipes with that pair yet. Try another mix.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-5">
        <p className="text-xs text-gray-600">
          {matches.length > SHOW ? `Showing ${SHOW} of ${matches.length}. ` : ""}Tap a card to open the live recipe.
        </p>
        <a href="https://pioneerbrand.com/recipes/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold transition-opacity hover:opacity-70" style={{ color: NAVY }}>
          Browse all {ALL.length} on pioneerbrand.com ↗
        </a>
      </div>
    </div>
  );
}
