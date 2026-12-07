import Link from "next/link";
import { C, S } from "@/lib/theme";

/** 로그인하지 않았을 때 Project 자리에 보이는 안내. 프로젝트 내용은 서버에서 아예 보내지 않는다. */
export default function ProjectLocked() {
  return (
    <section id="project" style={{ ...S.block, minHeight: "40vh" }}>
      <h2 style={S.h2}>Project</h2>
      <div style={{ ...S.panel, padding: "clamp(24px, 4vw, 40px)", textAlign: "center" }}>
        <p style={{ fontSize: 32, margin: "0 0 8px" }} aria-hidden="true">🔒</p>
        <p style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 600 }}>로그인한 사용자만 볼 수 있어요</p>
        <p style={{ margin: "0 0 22px", color: C.muted }}>프로젝트 내용을 보려면 로그인하거나 회원가입해주세요.</p>
        <p style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, margin: 0 }}>
          <Link href="/login" style={S.btnPrimary}>로그인</Link>
          <Link href="/register" style={S.btn}>회원가입</Link>
        </p>
      </div>
    </section>
  );
}
