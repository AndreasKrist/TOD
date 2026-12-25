import { ImageResponse } from "next/og";
import { getArticle, siteUrl } from "@/lib/articles";
import { dayOf } from "@/lib/day";

export const alt = "A calendar leaf with the date and title of this thought";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

const besley = async (weight: 700 | 900) => ({
  name: "Besley",
  weight,
  data: await fetch(siteUrl(`/fonts/besley-latin-${weight}-normal.woff`)).then((file) => file.arrayBuffer()),
});

export default async function Image({ params }: Props) {
  const [article, ...fonts] = await Promise.all([getArticle((await params).slug), besley(700), besley(900)]);
  const title = (article?.title ?? "Thoughts Of the Day").slice(0, 90);
  const day = dayOf(article?.published_at ?? null);
  const ink = "#15213f";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: "0 72px", background: "#f4a7b9", color: ink, fontFamily: "Besley", fontWeight: 700 }}>
        <div style={{ width: 380, display: "flex", flexDirection: "column", alignItems: "center", background: "white", borderTop: "28px solid #cf2418", padding: "24px 0 30px" }}>
          <span style={{ fontSize: 34 }}>{`${day.month} ${day.year}`}</span>
          <span style={{ fontSize: 290, fontWeight: 900, lineHeight: 1, letterSpacing: -22, marginLeft: -22, color: day.sunday ? "#cf2418" : ink }}>{day.number}</span>
          <span style={{ fontSize: 34 }}>{day.weekday}</span>
        </div>
        <div style={{ flex: 1, height: 460, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <span style={{ fontSize: title.length > 45 ? 60 : 78, fontWeight: 900, lineHeight: 1.06, letterSpacing: -2.5 }}>{title}</span>
          <span style={{ fontSize: 32 }}>Thoughts Of the Day, by Andreas Kristianto</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
