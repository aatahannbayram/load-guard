import { headers } from "next/headers";

type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function getClientKey(scope: string) {
  return headers().then((h) => {
    const ip =
      h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      h.get("x-real-ip") ??
      "local";
    return `${scope}:${ip}`;
  });
}

export async function checkRateLimit(scope: string): Promise<{ ok: true } | { ok: false }> {
  const key = await getClientKey(scope);
  const now = Date.now();
  const bucket = store.get(key);

  if (!bucket || now > bucket.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true };
  }

  if (bucket.count >= MAX_REQUESTS) {
    return { ok: false };
  }

  bucket.count += 1;
  return { ok: true };
}
