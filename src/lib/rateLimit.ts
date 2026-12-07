/**
 * 로그인 무차별 대입(brute-force) 방어용 간단한 시도 횟수 제한.
 * 같은 키(이메일)로 1분에 5번까지만 시도할 수 있다.
 * 서버 메모리에만 저장하므로 서버가 여러 개(Vercel 서버리스)면 인스턴스마다 따로 센다 — 수업용 단순 구현.
 */
const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;
const buckets = new Map<string, { count: number; start: number }>();

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now - b.start >= WINDOW_MS) {
    buckets.set(key, { count: 1, start: now });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (b.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((b.start + WINDOW_MS - now) / 1000)) };
  }
  b.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}
