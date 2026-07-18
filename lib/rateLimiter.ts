// Simple in-memory sliding-window rate limiter.
// Good enough for a single-instance deployment / demo.
// For multi-instance production (e.g. Vercel serverless with multiple
// regions/instances), swap this for a shared store like Upstash Redis
// (@upstash/ratelimit) so all instances share the same counters.

interface Bucket {
  timestamps: number[];
}

const buckets = new Map<string, Bucket>();
const WINDOW_MS = 60_000;

export function checkRateLimit(
  key: string,
  limitPerMinute: number
): { allowed: boolean; remaining: number; resetInMs: number } {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { timestamps: [] };

  // Drop timestamps outside the window
  bucket.timestamps = bucket.timestamps.filter((t) => now - t < WINDOW_MS);

  const allowed = bucket.timestamps.length < limitPerMinute;
  if (allowed) {
    bucket.timestamps.push(now);
  }
  buckets.set(key, bucket);

  const oldest = bucket.timestamps[0] ?? now;
  const resetInMs = Math.max(0, WINDOW_MS - (now - oldest));

  return {
    allowed,
    remaining: Math.max(0, limitPerMinute - bucket.timestamps.length),
    resetInMs,
  };
}

// Periodically clean up stale buckets so memory doesn't grow unbounded.
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of buckets.entries()) {
    bucket.timestamps = bucket.timestamps.filter((t) => now - t < WINDOW_MS);
    if (bucket.timestamps.length === 0) buckets.delete(key);
  }
}, WINDOW_MS).unref?.();
