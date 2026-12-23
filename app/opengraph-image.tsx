import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} · SDE · ML · GenAI`;

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#07080d 0%,#141634 60%,#2a1a4a 100%)", color: "#eceef6" }}>
        <div style={{ fontSize: 28, color: "#7c8cff", fontFamily: "monospace" }}>abhinav.jha</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>{profile.headline}</div>
        <div style={{ fontSize: 30, marginTop: 30, color: "#8d93a8" }}>M.Tech CSE · NIT Silchar · Recommenders · RAG · Multimodal ML</div>
      </div>
    ),
    size,
  );
}
