import type { CSSProperties } from "react";

/**
 * 색과 공통 스타일. CSS 파일 대신 TypeScript 객체로 관리한다.
 * 실제 색 값은 CSS 변수에 있고(아래 THEME_CSS), 화이트/다크 모드를 바꾸면
 * <html data-theme="..."> 값만 바뀌어 모든 컴포넌트 색이 한 번에 바뀐다.
 */
export const C = {
  bg: "var(--bg)",
  panel: "var(--panel)",
  panel2: "var(--panel2)",
  ink: "var(--ink)",
  muted: "var(--muted)",
  line: "var(--line)",
  accent: "var(--accent)",
  ok: "var(--ok)",
  warn: "var(--warn)",
  navBg: "var(--nav-bg)",
  hover: "var(--hover)",
} as const;

export type Theme = "dark" | "light";
export const THEME_KEY = "theme";

/** 다크(기본) / 화이트 모드 색 정의 */
export const THEME_CSS = `
:root, [data-theme="dark"] {
  color-scheme: dark;
  --bg: #0a0f1c; --panel: #121a2e; --panel2: #18223b;
  --ink: #e8edf7; --muted: #8d9ab6; --line: #243050;
  --accent: #5b8cff; --ok: #3ddc97; --warn: #ffb454;
  --nav-bg: rgba(10,15,28,.88); --hover: rgba(255,255,255,.07);
  --stack-next: #EDEDED;
}
[data-theme="light"] {
  color-scheme: light;
  --bg: #f6f8fc; --panel: #ffffff; --panel2: #eef2f9;
  --ink: #141b2d; --muted: #5b6680; --line: #d9e0ee;
  --accent: #2f6bff; --ok: #1a9e66; --warn: #c77700;
  --nav-bg: rgba(246,248,252,.88); --hover: rgba(0,0,0,.05);
  --stack-next: #111111;
}
body { transition: background-color .2s, color .2s; }
`;

/** 페이지가 그려지기 전에 저장된 테마를 적용해 깜빡임을 막는 스크립트 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;

/** 기술별 대표 색 (그래프 막대·점). Next.js 는 배경에 따라 흰/검정으로 바뀐다. */
export const STACK_COLORS: Record<string, string> = {
  "Next.js": "var(--stack-next)",
  React: "#61DAFB",
  TypeScript: "#3178C6",
  MongoDB: "#47A248",
  HTML: "#E34F26",
  CSS: "#1572B6",
  JS: "#F7DF1E",
  Python: "#3776AB",
  C: "#7C8CF0",
};

export const FONT =
  'system-ui, -apple-system, "Segoe UI", "Malgun Gothic", "Noto Sans KR", sans-serif';

export const NAV_HEIGHT = 60;

export const S: Record<string, CSSProperties> = {
  body: { margin: 0, background: C.bg, color: C.ink, fontFamily: FONT, lineHeight: 1.7 },
  content: { maxWidth: 960, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px)" },
  block: { scrollMarginTop: NAV_HEIGHT, padding: "clamp(56px, 9vw, 88px) 0 clamp(40px, 6vw, 64px)", borderBottom: `1px solid ${C.line}` },
  h2: { margin: "0 0 28px", fontSize: 30, letterSpacing: "-0.01em" },
  panel: { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14 },
  ledgerRow: { display: "grid", gridTemplateColumns: "minmax(84px, 130px) minmax(0, 1fr)", gap: 16, padding: "14px 20px" },
  sub: { color: C.muted, fontSize: 14, margin: "6px 0" },
  link: { color: C.accent, fontWeight: 600 },
  chip: { display: "inline-flex", alignItems: "center", gap: 8, padding: "4px 12px", borderRadius: 999, background: C.panel2, border: `1px solid ${C.line}`, fontSize: 14 },
  btn: { display: "inline-block", padding: "10px 18px", borderRadius: 10, border: `1px solid ${C.line}`, background: C.panel, color: C.ink, textDecoration: "none", fontWeight: 600, fontSize: 15 },
  btnPrimary: { display: "inline-block", padding: "10px 18px", borderRadius: 10, border: `1px solid ${C.accent}`, background: C.accent, color: "#07101f", textDecoration: "none", fontWeight: 700, fontSize: 15 },
};
