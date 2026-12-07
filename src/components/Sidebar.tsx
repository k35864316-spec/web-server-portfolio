"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { logoutAction } from "@/app/actions";
import { C, NAV_HEIGHT, THEME_KEY, type Theme } from "@/lib/theme";

const ITEMS = [
  { id: "main", label: "Main" },
  { id: "stack", label: "Stack" },
  { id: "project", label: "Project" },
  { id: "about", label: "About" },
];

/** 페이지 맨 위에 고정되는 메뉴. 버튼을 누르면 해당 내용으로 이동한다. */
export default function Sidebar({ name, userName }: { name: string; userName: string | null }) {
  const [active, setActive] = useState("main");
  const [hover, setHover] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>("dark");

  // 페이지 로드 시 <head> 스크립트가 적용한 테마를 버튼 상태에 맞춘다.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // 저장소를 쓸 수 없는 환경이면 이번 방문에만 적용한다.
    }
    setTheme(next);
  }

  useEffect(() => {
    // 화면 위쪽 35% 지점을 지난 마지막 섹션을 현재 위치로 본다.
    function update() {
      const line = window.innerHeight * 0.35;
      let cur = ITEMS[0].id;
      for (const i of ITEMS) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) cur = i.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        cur = ITEMS[ITEMS.length - 1].id;
      }
      setActive(cur);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        height: NAV_HEIGHT,
        background: C.navBg,
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${C.line}`,
        color: C.muted,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "0 clamp(12px, 3vw, 32px)",
        overflowX: "auto",
      }}
    >
      <strong style={{ color: C.ink, fontSize: 18, whiteSpace: "nowrap" }}>{name}</strong>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <nav aria-label="페이지 이동" style={{ display: "flex", gap: 4 }}>
        {ITEMS.map((i) => {
          const on = active === i.id;
          return (
            <button
              key={i.id}
              type="button"
              onClick={() => go(i.id)}
              onMouseEnter={() => setHover(i.id)}
              onMouseLeave={() => setHover(null)}
              aria-current={on ? "true" : undefined}
              style={{
                appearance: "none",
                border: 0,
                borderBottom: `3px solid ${on ? C.accent : "transparent"}`,
                borderRadius: "6px 6px 0 0",
                background: on || hover === i.id ? C.hover : "transparent",
                color: on ? C.ink : "inherit",
                fontFamily: "inherit",
                fontSize: 16,
                fontWeight: on ? 600 : 400,
                whiteSpace: "nowrap",
                padding: "8px 14px",
                cursor: "pointer",
              }}
            >
              {i.label}
            </button>
          );
        })}
      </nav>
      {userName ? (
        <form action={logoutAction} style={{ display: "flex", alignItems: "center", gap: 8, margin: 0 }}>
          <span style={{ color: C.ink, fontSize: 14, whiteSpace: "nowrap" }}>{userName}님</span>
          <button type="submit" style={smallBtn}>로그아웃</button>
        </form>
      ) : (
        <span style={{ display: "flex", gap: 6 }}>
          <Link href="/login" style={smallBtn}>로그인</Link>
          <Link href="/register" style={smallBtn}>회원가입</Link>
        </span>
      )}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "화이트 모드로 전환" : "다크 모드로 전환"}
        title={theme === "dark" ? "화이트 모드로 전환" : "다크 모드로 전환"}
        style={{
          appearance: "none",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 38,
          height: 38,
          flex: "0 0 auto",
          borderRadius: 10,
          border: `1px solid ${C.line}`,
          background: C.panel,
          color: C.ink,
          fontSize: 18,
          cursor: "pointer",
        }}
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
      </div>
    </header>
  );
}

const smallBtn: React.CSSProperties = {
  appearance: "none",
  display: "inline-flex",
  alignItems: "center",
  height: 38,
  padding: "0 12px",
  borderRadius: 10,
  border: `1px solid ${C.line}`,
  background: C.panel,
  color: C.ink,
  fontFamily: "inherit",
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "none",
  whiteSpace: "nowrap",
  cursor: "pointer",
};
