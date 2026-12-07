import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { registerAction } from "@/app/actions";
import AuthForm from "@/components/AuthForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "회원가입 · 김명준 포트폴리오" };

const MESSAGES: Record<string, string> = {
  missing: "이름, 이메일, 비밀번호를 모두 입력해주세요.",
  name: "이름은 30자 이하로 입력해주세요.",
  email: "올바른 이메일 주소를 입력해주세요.",
  password: "비밀번호는 8자 이상, 72바이트 이하로 입력해주세요.",
  confirm: "비밀번호 확인이 일치하지 않습니다.",
  exists: "이미 가입된 이메일입니다.",
  server: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
};

type Props = { searchParams: Promise<{ error?: string }> };

export default async function RegisterPage({ searchParams }: Props) {
  if (await getCurrentUser()) redirect("/#project");
  const { error } = await searchParams;

  return (
    <AuthForm
      title="회원가입"
      action={registerAction}
      error={error ? (MESSAGES[error] ?? MESSAGES.server) : null}
      submitLabel="가입하고 로그인"
      fields={[
        { name: "name", label: "이름", type: "text", autoComplete: "name", maxLength: 30 },
        { name: "email", label: "이메일", type: "email", autoComplete: "email", maxLength: 100 },
        { name: "password", label: "비밀번호 (8자 이상)", type: "password", autoComplete: "new-password", minLength: 8 },
        { name: "confirm", label: "비밀번호 확인", type: "password", autoComplete: "new-password", minLength: 8 },
      ]}
      footer={{ text: "이미 계정이 있나요?", href: "/login", label: "로그인" }}
    />
  );
}
