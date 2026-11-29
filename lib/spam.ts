/**
 * Contact-form spam scoring.
 *
 * Almost all contact-form "leads" are humans pasting cold vendor pitches
 * (link building, white-label dev, VAs, funding, review removal) plus the
 * fake-client "Google Ads MCC read-only access" phishing script. Bots are the
 * minority, so timing checks don't help; the message content does.
 *
 * Tuned against the 35 submissions recovered from Resend logs (Nov 3-28 2026):
 * every vendor pitch and the MCC phishing scored as spam, and the one plausible
 * real inquiry (a short "interested in Google Ads and Meta Ads, share pricing")
 * did not.
 *
 * Spam is NEVER dropped. The route still emails it with a "[Likely spam]"
 * subject so a misfire can be found; it just skips Slack.
 */

type Rule = { re: RegExp; weight: number; label: string };

const RULES: Rule[] = [
  // Phishing: fake brand asks for the agency's MCC to "grant read-only access".
  { re: /\b(mcc|manager account)\b/i, weight: 4, label: "mcc-ask" },
  { re: /read[- ]only access/i, weight: 3, label: "read-only-access" },
  { re: /google premier partner/i, weight: 2, label: "premier-partner" },

  // Vendor pitches aimed AT an agency.
  { re: /white[- ]?label/i, weight: 3, label: "white-label" },
  { re: /\b(guest posts?|link[- ]?building|backlinks?|niche edits?|publisher)/i, weight: 3, label: "links" },
  { re: /\b(DR|DA)\b/, weight: 1, label: "dr-da" },
  { re: /\b(virtual assistant|VAs?\b)/, weight: 2, label: "va" },
  { re: /\b(for|helping|help) (agencies|your agency)\b|\bagency partners?\b|overflow|back[- ]?end support|outsourc|technology partner/i, weight: 2, label: "agency-pitch" },
  { re: /free (trial|homepage|sample|logo|design)|free .{0,25}estimates?|complimentary|no cost|at no cost/i, weight: 2, label: "free-offer" },
  { re: /\b(funding|capital|payroll|credit)\b/i, weight: 2, label: "funding" },
  { re: /(negative )?review removal|remove (fake|negative) reviews|positive reviews provider/i, weight: 4, label: "reviews" },
  { re: /\bpaid per meeting|fill .{0,30}calendar|qualified meetings\b/i, weight: 3, label: "appointment-setting" },
  { re: /\b(my|our) (rates|charges|prices?) (are|start)|price starts|\$\d+\s*(\/hr|per|each)/i, weight: 2, label: "price-list" },
  { re: /\bportfolio\b|behance|awwwards|dribbble/i, weight: 1, label: "portfolio" },
  { re: /i (came across|found) (your|beastcreativeagency)|reaching out|sending you a private message|(been )?trying to reach you|checking in|sorry for the repeat|would it be cool if i shared/i, weight: 1, label: "cold-open" },
  { re: /help you (land|get|win) more (clients|customers)|land more .{0,15}clients/i, weight: 2, label: "growth-pitch" },
  { re: /article idea|guest article|write (an article|for your)/i, weight: 2, label: "content-pitch" },
  { re: /blockchain|crypto|fintech/i, weight: 1, label: "off-beat" },
  { re: /reply (["'‘’]?(stop|no|no thanks)["'‘’]?)|unsubscribe|won['’]t (follow up|reach out|contact)/i, weight: 3, label: "opt-out-line" },
  { re: /whats ?app|wa\.me\//i, weight: 2, label: "whatsapp" },
  { re: /company data|training data|ai humanizer|pass .{0,20}detector/i, weight: 3, label: "misc-vendor" },
  { re: /seo (plan|package|services?) .{0,40}(cost|price|cheap|affordable)|ai-driven seo/i, weight: 2, label: "seo-vendor" },
];

export type SpamVerdict = { spam: boolean; score: number; reasons: string[] };

export const SPAM_THRESHOLD = 3;

export function scoreSpam(input: {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}): SpamVerdict {
  const text = `${input.company ?? ""}\n${input.message ?? ""}`;
  const reasons: string[] = [];
  let score = 0;

  for (const r of RULES) {
    if (r.re.test(text)) {
      score += r.weight;
      reasons.push(r.label);
    }
  }

  const urls = text.match(/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|io|co|net|org)\b/gi) ?? [];
  if (urls.length >= 3) {
    score += 2;
    reasons.push(`urls:${urls.length}`);
  }

  // A wall of pitch text is rarely a client; real inquiries are short.
  if ((input.message ?? "").length > 900) {
    score += 1;
    reasons.push("long");
  }

  // "Company" field that is just their own name: a common pitch-bot habit.
  if (input.name && input.company && input.name.trim().toLowerCase() === input.company.trim().toLowerCase()) {
    score += 1;
    reasons.push("company=name");
  }

  return { spam: score >= SPAM_THRESHOLD, score, reasons };
}
