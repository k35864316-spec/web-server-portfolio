import type { Metadata } from "next";
import { S, THEME_CSS, THEME_INIT_SCRIPT } from "@/lib/theme";

export const metadata: Metadata = {
  title: "김명준 · 포트폴리오",
  description: "정보보호학과 학생의 개인 포트폴리오 (Next.js + MongoDB)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme 은 아래 스크립트가 브라우저에서 바꾸므로 hydration 경고를 끈다.
    <html lang="ko" data-theme="dark" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body style={S.body}>{children}</body>
    </html>
  );
}
