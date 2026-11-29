import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { scoreSpam, type SpamVerdict } from "@/lib/spam";

/**
 * Contact / CPG / Get Started lead intake.
 *
 * Every lead goes out on two independent channels, email (Resend) and Slack
 * (incoming webhook), and each channel's result is CHECKED. We only tell the
 * visitor "thanks" if at least one channel actually accepted the lead.
 *
 * History: until Nov 28 2026 this route ignored Resend's response, and
 * beastcreativeagency.com was not a verified Resend domain, so every send was
 * rejected (403) while the visitor still saw /thank-you. Months of leads were
 * lost with no trace. Do not reintroduce a fire-and-forget send.
 */

const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  if (entry.count >= 5) return true;
  entry.count++;
  return false;
}

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(254),
  phone: z.string().max(30).optional(),
  company: z.string().max(200).optional(),
  service: z.string().max(100).optional(),
  services: z.array(z.string().max(100)).optional(),
  revenue: z.string().max(50).optional(),
  challenge: z.string().max(100).optional(),
  message: z.string().max(2000).optional(),
  website: z.string().max(0).optional(),
});

type Lead = z.infer<typeof schema>;

function leadLines(data: Lead): string[] {
  const { website: _hp, services, ...fields } = data;
  return [
    ...Object.entries(fields)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`),
    ...(services?.length ? [`services: ${services.join(", ")}`] : []),
  ];
}

async function sendEmail(data: Lead, page: string, spam: SpamVerdict): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY not set");
  const to = process.env.CONTACT_EMAIL || "hello@beastcreativeagency.com";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Beast Website <noreply@beastcreativeagency.com>",
      to: [to],
      reply_to: data.email,
      subject: `${spam.spam ? "[Likely spam] " : ""}New Lead: ${data.name} - ${data.company || data.email}`,
      text: [
        ...leadLines(data),
        `page: ${page}`,
        `spam score: ${spam.score}${spam.reasons.length ? ` (${spam.reasons.join(", ")})` : ""}`,
      ].join("\n"),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

async function sendSlack(data: Lead, page: string): Promise<void> {
  const webhook =
    process.env.SLACK_LEADS_WEBHOOK_URL || process.env.SLACK_CHAT_WEBHOOK_URL;
  if (!webhook) throw new Error("no Slack webhook set");
  const text = [
    `:incoming_envelope: *New lead — BEAST site* (${page})`,
    ...leadLines(data).map((l) => `> ${l}`),
  ].join("\n");
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Slack ${res.status}`);
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let data: Lead;
  try {
    data = schema.parse(await request.json());
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: accept quietly so bots learn nothing.
  if (data.website) {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const page = request.headers.get("referer") || "unknown page";
  const spam = scoreSpam(data);

  // Likely spam still gets emailed (labelled) so a misfire is never lost,
  // but it stays out of Slack, which is where people actually watch.
  const [email, slack] = await Promise.allSettled([
    sendEmail(data, page, spam),
    spam.spam ? Promise.reject(new Error("skipped: likely spam")) : sendSlack(data, page),
  ]);
  const slackSkipped = spam.spam;

  const failures = [
    email.status === "rejected" ? `email: ${email.reason}` : null,
    slack.status === "rejected" && !slackSkipped ? `slack: ${slack.reason}` : null,
  ].filter(Boolean);

  if (failures.length) {
    // Always visible in Vercel logs. If the email failed, this log line
    // carries the lead itself so it can still be recovered by hand.
    console.error(
      JSON.stringify({
        event: "contact_lead_delivery_failure",
        failures,
        lead: email.status === "rejected" ? { ...data, page, spam } : undefined,
      })
    );
  }

  // A spam-flagged lead whose email failed is logged above and still accepted,
  // so a bot gets no signal. A real lead with nothing delivered gets an error.
  if (email.status === "rejected" && (slack.status === "rejected" && !slackSkipped)) {
    return NextResponse.json(
      { error: "We could not send your message. Please text or email us." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
