import "server-only";

type Bucket = { minute: number[]; dayStart: number; dayCount: number };

const buckets = new Map<string, Bucket>();
const PER_MINUTE = 6;
const PER_DAY = 40;
const MINUTE = 60_000;
const DAY = 86_400_000;

/**
 * Best-effort per-IP limiter. It lives in the memory of each serverless instance, so it slows down
 * casual abuse; pair it with a Vercel Firewall rate-limit rule on /api/chat for a hard guarantee.
 */
export function rateLimit(key: string, now = Date.now()): { ok: boolean; retryAfter: number } {
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (now - b.dayStart > DAY) buckets.delete(k);
  }
  const b = buckets.get(key) ?? { minute: [], dayStart: now, dayCount: 0 };
  if (now - b.dayStart > DAY) {
    b.dayStart = now;
    b.dayCount = 0;
  }
  b.minute = b.minute.filter((ts) => now - ts < MINUTE);
  buckets.set(key, b);

  if (b.dayCount >= PER_DAY) return { ok: false, retryAfter: Math.ceil((b.dayStart + DAY - now) / 1000) };
  if (b.minute.length >= PER_MINUTE) return { ok: false, retryAfter: Math.ceil((b.minute[0] + MINUTE - now) / 1000) };
  b.minute.push(now);
  b.dayCount++;
  return { ok: true, retryAfter: 0 };
}
