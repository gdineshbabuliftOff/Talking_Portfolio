import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#F5F7FA",
          background:
            "radial-gradient(circle at 78% 35%, rgba(79,140,255,0.45), transparent 40%), radial-gradient(circle at 90% 85%, rgba(146,92,255,0.35), transparent 35%), #07080D",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#A3ACBF" }}>HELLO, I&apos;M</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95 }}>G DINESH</div>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95 }}>BABU.</div>
          <div style={{ marginTop: 24, fontSize: 36, color: "#38D9F9" }}>FULL STACK AI ENGINEER</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#6B7385" }}>
          <span>{profile.location}</span>
          <span>github.com/{profile.githubUsername}</span>
        </div>
      </div>
    ),
    size,
  );
}
