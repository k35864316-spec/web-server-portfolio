"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession, destroySession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { checkRateLimit } from "@/lib/rateLimit";

// Server Action 은 Next.js 가 요청의 Origin 을 검사하므로 다른 사이트에서 위조한 요청(CSRF)은 거부된다.
// 폼 값은 언제든 조작될 수 있으므로 모든 검증은 여기(서버)에서 다시 한다.

const SALT_ROUNDS = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 사용자가 없을 때도 bcrypt 비교를 한 번 해서, 응답 시간으로 "가입된 이메일인지" 알아내지 못하게 한다.
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", SALT_ROUNDS);

function field(formData: FormData, name: string) {
  const v = formData.get(name);
  return typeof v === "string" ? v : "";
}

export async function registerAction(formData: FormData) {
  const name = field(formData, "name").trim();
  const email = field(formData, "email").trim().toLowerCase();
  const password = field(formData, "password");
  const confirm = field(formData, "confirm");

  if (!name || !email || !password) redirect("/register?error=missing");
  if (name.length > 30) redirect("/register?error=name");
  if (!EMAIL_RE.test(email) || email.length > 100) redirect("/register?error=email");
  // bcrypt 는 72바이트까지만 쓰므로 그보다 긴 비밀번호는 받지 않는다.
  if (password.length < 8 || new TextEncoder().encode(password).length > 72) redirect("/register?error=password");
  if (password !== confirm) redirect("/register?error=confirm");

  let userId: string;
  try {
    await connectDB();
    if (await User.exists({ email })) redirect("/register?error=exists");
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, email, passwordHash });
    userId = String(user._id);
  } catch (err) {
    if (isRedirect(err)) throw err;
    if ((err as { code?: number })?.code === 11000) redirect("/register?error=exists");
    console.error("[register] 실패:", err);
    redirect("/register?error=server");
  }

  await createSession(userId);
  redirect("/#project");
}

export async function loginAction(formData: FormData) {
  const email = field(formData, "email").trim().toLowerCase();
  const password = field(formData, "password");
  if (!email || !password) redirect("/login?error=invalid");

  const { allowed, retryAfterSec } = checkRateLimit(email);
  if (!allowed) redirect(`/login?error=ratelimited&retry=${retryAfterSec}`);

  let userId: string | null = null;
  try {
    await connectDB();
    const user = await User.findOne({ email }).lean();
    const ok = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
    if (user && ok) userId = String(user._id);
  } catch (err) {
    console.error("[login] 실패:", err);
    redirect("/login?error=server");
  }
  // 이메일이 없는지, 비밀번호가 틀렸는지 구분하지 않고 같은 메시지를 보여 준다.
  if (!userId) redirect("/login?error=invalid");

  await createSession(userId);
  redirect("/#project");
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

function isRedirect(err: unknown) {
  return typeof err === "object" && err !== null && "digest" in err && String((err as { digest: unknown }).digest).startsWith("NEXT_REDIRECT");
}
