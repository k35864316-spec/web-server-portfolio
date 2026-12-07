import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connectDB } from "./db";
import { Session, User } from "./models";

/**
 * 로그인 세션 관리.
 * - 로그인하면 추측할 수 없는 랜덤 토큰(32바이트)을 만들어 쿠키로 주고, DB 에는 그 해시만 저장한다.
 * - 쿠키는 HttpOnly(자바스크립트로 못 읽음 → XSS 로 탈취 방지), SameSite=Lax(다른 사이트의 요청에
 *   쿠키가 실리지 않음 → CSRF 방지), Secure(배포 환경에서 HTTPS 로만 전송)로 설정한다.
 */
const COOKIE = "session";
const MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7일

export type CurrentUser = { id: string; name: string; email: string };

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createSession(userId: string) {
  await connectDB();
  const token = randomBytes(32).toString("base64url");
  await Session.create({
    tokenHash: hashToken(token),
    userId,
    expiresAt: new Date(Date.now() + MAX_AGE_SEC * 1000),
  });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SEC,
  });
}

/** 현재 로그인한 사용자. 로그인 안 했거나, 세션이 만료됐거나, DB 를 쓸 수 없으면 null. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    await connectDB();
    const session = await Session.findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } }).lean();
    if (!session) return null;
    const user = await User.findById(session.userId).lean();
    if (!user) return null;
    return { id: String(user._id), name: user.name, email: user.email };
  } catch {
    return null;
  }
}

/** 로그아웃: DB 의 세션을 지워 토큰을 무효화하고, 쿠키도 지운다. */
export async function destroySession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) {
    try {
      await connectDB();
      await Session.deleteOne({ tokenHash: hashToken(token) });
    } catch {
      // DB 를 못 쓰더라도 쿠키는 지운다.
    }
  }
  store.delete(COOKIE);
}
