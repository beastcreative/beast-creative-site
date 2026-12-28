/**
 * Slows down password guessing: 10 wrong tries per visitor per 15 minutes.
 * Counted per server instance, so it is a brake and not a wall. The password
 * itself still has to be a strong one.
 */
const WINDOW_MS = 15 * 60_000;
const MAX_WRONG = 10;
const wrong = new Map<string, { count: number; resetAt: number }>();

function key(req: Request, gate: string): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return `${gate}:${ip}`;
}

export function tooManyWrong(req: Request, gate: string): boolean {
  const entry = wrong.get(key(req, gate));
  return !!entry && entry.resetAt > Date.now() && entry.count >= MAX_WRONG;
}

export function countWrong(req: Request, gate: string): void {
  const now = Date.now();
  if (wrong.size > 5000) for (const [k, v] of wrong) if (v.resetAt <= now) wrong.delete(k);
  const k = key(req, gate);
  const entry = wrong.get(k);
  if (!entry || entry.resetAt <= now) wrong.set(k, { count: 1, resetAt: now + WINDOW_MS });
  else entry.count++;
}
