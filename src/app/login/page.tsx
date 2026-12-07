import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { loginAction } from "@/app/actions";
import AuthForm from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "로그인 · 김명준 포트폴리오" };

type Props = { searchParams: Promise<{ error?: string; retry?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  if (await getCurrentUser()) redirect("/#project");
  const { error, retry } = await searchParams;
  const message =
    error === "ratelimited"
      ? `로그인 시도가 너무 많습니다. ${retry ? `${retry}초 후` : "잠시 후"} 다시 시도해주세요.`
      : error === "server"
        ? "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요."
        : error
          ? "이메일 또는 비밀번호가 올바르지 않습니다."
          : null;

  return (
    <AuthForm
      title="로그인"
      action={loginAction}
      error={message}
      submitLabel="로그인"
      fields={[
        { name: "email", label: "이메일", type: "email", autoComplete: "email", maxLength: 100 },
        { name: "password", label: "비밀번호", type: "password", autoComplete: "current-password" },
      ]}
      footer={{ text: "계정이 없나요?", href: "/register", label: "회원가입" }}
    />
  );
}
