import { ImageResponse } from "next/og";
import { getArticle } from "@/lib/articles";

export const alt = "Thoughts Of the Day — Article";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const article = await getArticle((await params).slug);
  const title = (article?.title ?? "Thoughts Of the Day").slice(0, 90);
  const excerpt = (article?.excerpt ?? "Essays on faith, philosophy, and the occasional line of code.").slice(0, 140);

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
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, letterSpacing: 4 }}>
          <div style={{ display: "flex", background: "#d5ef42", padding: "8px 20px", borderRadius: 999 }}>TOD</div>
          <span>THOUGHTS OF THE DAY</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 980 }}>
          <span style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>{title}</span>
          <span style={{ fontSize: 30, color: "#706f69", lineHeight: 1.3 }}>{excerpt}</span>
        </div>
        <div style={{ display: "flex", fontSize: 26 }}>BY ANDRE</div>
      </div>
    ),
    { ...size }
  );
}
