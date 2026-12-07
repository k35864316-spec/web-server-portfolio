import Link from "next/link";
import { C, S } from "@/lib/theme";

type FieldDef = { name: string; label: string; type: string; autoComplete: string; minLength?: number; maxLength?: number };

const input: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  borderRadius: 10,
  border: `1px solid ${C.line}`,
  background: C.panel2,
  color: C.ink,
  font: "inherit",
  fontSize: 15,
};

/** 로그인/회원가입 페이지가 함께 쓰는 폼 화면 */
export default function AuthForm(props: {
  title: string;
  action: (formData: FormData) => Promise<void>;
  fields: FieldDef[];
  submitLabel: string;
  error?: string | null;
  footer: { text: string; href: string; label: string };
}) {
  return (
    <main style={{ ...S.content, minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <div style={{ ...S.panel, width: "100%", maxWidth: 400, padding: "clamp(22px, 4vw, 32px)", boxSizing: "border-box" }}>
        <p style={{ margin: "0 0 4px" }}>
          <Link href="/" style={{ ...S.sub, textDecoration: "none" }}>← 포트폴리오로</Link>
        </p>
        <h1 style={{ margin: "0 0 20px", fontSize: 26 }}>{props.title}</h1>
        {props.error && (
          <p role="alert" style={{ margin: "0 0 16px", padding: "10px 12px", borderRadius: 10, border: `1px solid ${C.warn}`, color: C.warn, fontSize: 14 }}>
            {props.error}
          </p>
        )}
        <form action={props.action} style={{ display: "grid", gap: 14 }}>
          {props.fields.map((f) => (
            <label key={f.name} style={{ display: "grid", gap: 6, fontSize: 14, color: C.muted }}>
              {f.label}
              <input
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                required
                minLength={f.minLength}
                maxLength={f.maxLength}
                style={input}
              />
            </label>
          ))}
          <button type="submit" style={{ ...S.btnPrimary, marginTop: 6, cursor: "pointer", fontFamily: "inherit" }}>
            {props.submitLabel}
          </button>
        </form>
        <p style={{ ...S.sub, marginTop: 18, textAlign: "center" }}>
          {props.footer.text}{" "}
          <Link href={props.footer.href} style={S.link}>{props.footer.label}</Link>
        </p>
      </div>
    </main>
  );
}
