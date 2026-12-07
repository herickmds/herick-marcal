import { ImageResponse } from "next/og";

export const alt = "Herick Marçal — Full Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#08090a",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e6eaec",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#34d399" }}>&gt; herick.marçal</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, color: "#ffffff", fontFamily: "sans-serif" }}>Herick Marçal</div>
          <div style={{ fontSize: 40, color: "#34d399", marginTop: 12 }}>Full Stack Software Engineer</div>
          <div style={{ fontSize: 28, color: "#a9b2b7", marginTop: 28, fontFamily: "sans-serif" }}>
            6 anos de experiência · Node.js · React · Java · C# · Python
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#8a949a" }}>Brasil — Remoto · Contratos PJ</div>
      </div>
    ),
    size,
  );
}
