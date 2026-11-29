type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 10 * 60 * 1000; // 10 menit
const MAX_REQUESTS = 5;

/**
 * Pembatasan laju sederhana per IP (Keamanan 4.1 langkah 3).
 * Catatan: disimpan di memori proses. Pada serverless, setiap instans punya
 * hitungan sendiri; pasang pembatas berbasis penyimpanan bersama bila trafik
 * sudah ramai.
 */
export function checkRateLimit(key: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (bucket.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

/** Bersihkan entri lama agar Map tidak tumbuh tanpa batas. */
export function pruneRateLimit() {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}
