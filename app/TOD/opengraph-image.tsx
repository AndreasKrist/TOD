import { ImageResponse } from "next/og";

export const alt = "TOD — Thoughts Of the Day";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f3ed",
          color: "#171719",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 32, letterSpacing: 4 }}>
          <span>PERSONAL CORNER OF THE INTERNET</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.95 }}>
          <span style={{ fontSize: 160, fontWeight: 700, letterSpacing: -4 }}>THOUGHTS</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <span style={{ fontSize: 64, fontStyle: "italic" }}>of the</span>
            <span style={{ fontSize: 160, fontWeight: 700, letterSpacing: -4 }}>DAY</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ display: "flex", background: "#d5ef42", padding: "8px 20px", borderRadius: 999 }}>TOD</div>
          <span>Essays on faith, philosophy, and the occasional line of code.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
