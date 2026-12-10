import localFont from "next/font/local";

// Self-hosted fonts (files in app/fonts). These are the exact Latin files
// next/font/google used to download from Google on every build; that download
// failed intermittently and broke deploys, so the files now live in the repo.
// Same fonts, same weights, same CSS variables, same Arial-based fallback
// metrics to avoid layout shift. Latin only: the site is in English.

export const barlowCondensed = localFont({
  src: [
    { path: "../app/fonts/barlow-condensed-600.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/barlow-condensed-600-italic.woff2", weight: "600", style: "italic" },
    { path: "../app/fonts/barlow-condensed-700.woff2", weight: "700", style: "normal" },
    { path: "../app/fonts/barlow-condensed-700-italic.woff2", weight: "700", style: "italic" },
    { path: "../app/fonts/barlow-condensed-800.woff2", weight: "800", style: "normal" },
    { path: "../app/fonts/barlow-condensed-800-italic.woff2", weight: "800", style: "italic" },
    { path: "../app/fonts/barlow-condensed-900.woff2", weight: "900", style: "normal" },
    { path: "../app/fonts/barlow-condensed-900-italic.woff2", weight: "900", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

// Variable font: one file covers every weight (the site uses 400, 500, 600).
export const inter = localFont({
  src: "../app/fonts/inter-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

// Scoped mono for the redesign's "system readout" labels. Applied only via the
// .font-mono-brand class so existing pages are untouched. Variable font.
export const jetbrainsMono = localFont({
  src: "../app/fonts/jetbrains-mono-latin-variable.woff2",
  weight: "400 800",
  variable: "--font-mono-brand",
  display: "swap",
});
