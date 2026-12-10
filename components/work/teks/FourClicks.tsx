"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// A clickable replica of TEKSBuilder's "standard to printout in four clicks"
// flow. It runs one real sample: the Grade 3 Math worksheet for TEKS 3.3B
// shown on teksbuilder.com. Other options are visible but disabled, so the
// demo never shows output the product didn't make.

const C = { coral: "#EF6C52", teal: "#155E63", deep: "#0F4549", cream: "#FDF7EE", tealSoft: "#E3F0EF", amber: "#F4B740", ink: "#21302F", line: "#ECE1D2" };
const DEMO_NOTE = "This demo runs one real sample. The live product covers every standard.";

type Step = 0 | 1 | 2 | 3 | 4;

function Opt({ label, on, enabled, onClick, wide }: { label: string; on: boolean; enabled: boolean; onClick?: () => void; wide?: boolean }) {
  return (
    <button
      type="button"
      onClick={enabled ? onClick : undefined}
      aria-disabled={!enabled}
      aria-pressed={on}
      title={enabled ? undefined : DEMO_NOTE}
      className={`rounded-lg border px-3 py-2 text-left text-sm font-semibold transition-colors duration-200 ${wide ? "w-full" : ""} ${enabled ? "cursor-pointer" : "cursor-not-allowed opacity-45"}`}
      style={on ? { backgroundColor: C.teal, borderColor: C.teal, color: "#fff" } : { backgroundColor: "#fff", borderColor: C.line, color: C.ink }}
    >
      {label}
    </button>
  );
}

function NumberLine({ labels }: { labels: string[] }) {
  return (
    <svg viewBox="0 0 300 40" className="mt-2 w-full max-w-sm" aria-hidden="true">
      <line x1="10" y1="16" x2="290" y2="16" stroke={C.ink} strokeWidth="1.5" />
      {labels.map((l, i) => {
        const x = 10 + (280 / (labels.length - 1)) * i;
        return (
          <g key={i}>
            <line x1={x} y1="9" x2={x} y2="23" stroke={C.ink} strokeWidth="1.5" />
            <text x={x} y="37" textAnchor="middle" fontSize="10" fill={C.ink}>{l}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function FourClicks() {
  const [step, setStep] = useState<Step>(0);
  const [grade, setGrade] = useState(false);
  const [subject, setSubject] = useState(false);
  const [busy, setBusy] = useState(false);
  const reduced = useReducedMotion();

  const pickGrade = () => { setGrade(true); if (subject) setStep(1); };
  const pickSubject = () => { setSubject(true); if (grade) setStep(1); };
  const generate = () => {
    setBusy(true);
    window.setTimeout(() => { setBusy(false); setStep(4); }, reduced ? 0 : 1100);
  };
  const reset = () => { setStep(0); setGrade(false); setSubject(false); };

  const cards = [
    { n: 1, title: "Pick grade & subject" },
    { n: 2, title: "Choose a TEKS standard" },
    { n: 3, title: "Pick a resource type" },
    { n: 4, title: "Generate & print" },
  ];
  const dot = [C.teal, "#4C9A72", C.amber, C.coral];

  return (
    <div className="rounded-3xl p-4 sm:p-6 lg:p-8" style={{ backgroundColor: C.cream }}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        {/* The four steps */}
        <ol className="space-y-3">
          {cards.map((c, i) => {
            const state = i < step ? "done" : i === step ? "now" : "next";
            return (
              <li
                key={c.n}
                className="rounded-2xl border bg-white p-4 transition-all duration-300"
                style={{ borderColor: state === "now" ? C.teal : C.line, boxShadow: state === "now" ? "0 10px 30px -12px rgba(15,69,73,0.35)" : "none", opacity: state === "next" ? 0.55 : 1 }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: dot[i] }}>
                    {state === "done" ? "✓" : c.n}
                  </span>
                  <p className="font-display text-base font-bold" style={{ color: C.ink }}>{c.title}</p>
                </div>

                {state === "now" && (
                  <div className="mt-4">
                    {i === 0 && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                          {["K", "2", "3", "4"].map((g) => <Opt key={g} label={g} on={g === "3" && grade} enabled={g === "3"} onClick={pickGrade} />)}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {["Math", "ELA", "Science"].map((sub) => <Opt key={sub} label={sub} on={sub === "Math" && subject} enabled={sub === "Math"} onClick={pickSubject} />)}
                        </div>
                        <p className="text-xs" style={{ color: "#54635F" }}>Try Grade 3, then Math.</p>
                      </div>
                    )}
                    {i === 1 && (
                      <div className="space-y-2">
                        <div className="rounded-lg border bg-white px-3 py-2 text-sm" style={{ borderColor: C.line, color: "#54635F" }}><span className="sr-only">Search: </span><svg aria-hidden="true" className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>fractions</div>
                        <Opt wide label="TEKS 3.3B · Fractions on a number line" on={false} enabled onClick={() => setStep(2)} />
                        <Opt wide label="TEKS 3.3A · Represent fractions" on={false} enabled={false} />
                      </div>
                    )}
                    {i === 2 && (
                      <div className="flex flex-wrap gap-2">
                        <Opt label="Worksheet" on={false} enabled onClick={() => setStep(3)} />
                        <Opt label="Lesson plan" on={false} enabled={false} />
                        <Opt label="Exit ticket" on={false} enabled={false} />
                      </div>
                    )}
                    {i === 3 && (
                      <button
                        type="button"
                        onClick={generate}
                        disabled={busy}
                        className="w-full rounded-full px-5 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:opacity-70"
                        style={{ backgroundColor: C.coral }}
                      >
                        {busy ? "Generating" : "Generate worksheet"}
                      </button>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* Output */}
        <div className="relative min-h-[22rem] overflow-hidden rounded-2xl border bg-white p-5 sm:p-6" style={{ borderColor: C.line }} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            {step < 4 ? (
              <motion.div
                key={busy ? "busy" : "empty"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[19rem] flex-col items-center justify-center text-center"
              >
                {busy ? (
                  <div className="w-full max-w-xs space-y-3" aria-label="Generating">
                    {[0.9, 0.7, 0.8, 0.5].map((w, k) => (
                      <div key={k} className="h-3 animate-pulse rounded-full" style={{ width: `${w * 100}%`, backgroundColor: C.tealSoft }} />
                    ))}
                  </div>
                ) : (
                  <>
                    <p className="font-display text-lg font-bold" style={{ color: C.ink }}>Your printout appears here.</p>
                    <p className="mt-2 max-w-xs text-sm" style={{ color: "#54635F" }}>Four clicks, no prompt-writing. Start with step 1.</p>
                  </>
                )}
              </motion.div>
            ) : (
              <motion.div key="sheet" initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-bold" style={{ color: C.ink }}>Fractions on a Number Line</p>
                    <p className="mt-1 text-xs" style={{ color: "#54635F" }}>
                      Grade 3 Math · <span className="rounded px-1.5 py-0.5 font-semibold" style={{ backgroundColor: C.tealSoft, color: C.teal }}>TEKS 3.3B</span>
                    </p>
                  </div>
                  <div className="text-right text-xs" style={{ color: "#54635F" }}>
                    <span className="inline-block rounded-full px-2.5 py-1 font-bold text-white" style={{ backgroundColor: "#4C9A72" }}>✓ Ready to print</span>
                    <p className="mt-1">Worksheet · 15 items</p>
                  </div>
                </div>
                <div className="mt-4 space-y-4 border-t border-dashed pt-4 text-sm" style={{ borderColor: C.line, color: C.ink }}>
                  <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
                    <p className="font-semibold">1. Plot 2/4 on the number line below.</p>
                    <NumberLine labels={["0", "", "", "", "1"]} />
                  </motion.div>
                  <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
                    <p className="font-semibold">2. Which fraction is greater?</p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {["A) 1/3", "B) 2/3", "C) 1/6"].map((o) => (
                        <span key={o} className="rounded-md px-2 py-1.5 text-center text-xs" style={{ backgroundColor: "#F6EFE3" }}>{o}</span>
                      ))}
                    </div>
                  </motion.div>
                  <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
                    <p className="font-semibold">3. Label each tick mark with the correct fraction.</p>
                    <NumberLine labels={["0", "___", "___", "___", "1"]} />
                  </motion.div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                    {[["Below grade", "#FFE6DF", C.coral], ["On grade", C.tealSoft, C.teal], ["Above grade", "#FDF0D5", "#9A6B00"], ["ELL support", "#E4F2EA", "#2F6E4E"]].map(([l, bg, fg]) => (
                      <span key={l} className="rounded-full px-2 py-1" style={{ backgroundColor: bg, color: fg }}>{l}</span>
                    ))}
                  </div>
                  <button type="button" onClick={reset} className="text-sm font-bold underline underline-offset-4" style={{ color: C.teal }}>
                    Start over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-5 text-xs" style={{ color: "#54635F" }}>
        A working replica of the flow, using the sample worksheet from teksbuilder.com. {DEMO_NOTE}{" "}
        <a href="https://teksbuilder.com" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4" style={{ color: C.teal }}>
          Try the real thing free ↗
        </a>
      </p>
    </div>
  );
}
