import { connection } from "next/server";
import { cache } from "react";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/server";

export type GridCell = { type: "text" | "image"; content: string; alt?: string };
export type ContentBlock = { id: string; type: "paragraph" | "heading" | "subheading" | "quote" | "list" | "numbered" | "callout" | "divider" | "image" | "image_text" | "grid"; content: string; alt?: string; text?: string; layout?: "image-left" | "image-right"; ratio?: "50-50" | "60-40" | "75-25" | "40-60" | "25-75"; left?: GridCell; right?: GridCell };
export type Article = {
  id: string; title: string; slug: string; excerpt: string; content: ContentBlock[];
  featured_image: string | null; seo_title: string | null; seo_description: string | null;
  show_on_home: boolean; published_at: string | null; updated_at: string; created_at: string;
};

export const getPublishedArticles = cache(async (homeOnly = false) => {
  if (!isSupabaseConfigured()) return [] as Article[];
  await connection(); // always read the latest, never a copy from build time
  const supabase = createPublicClient();
  let query = supabase.from("articles").select("*").eq("status", "published").order("published_at", { ascending: false });
  if (homeOnly) query = query.eq("show_on_home", true);
  const { data } = await query;
  return (data ?? []) as Article[];
});

export const getArticle = cache(async (slug: string) => {
  if (!isSupabaseConfigured()) return null;
  await connection(); // always read the latest, never a copy from build time
  const supabase = createPublicClient();
  const { data } = await supabase.from("articles").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data as Article | null;
});

const origin = process.env.NODE_ENV === "production" ? "https://andreaskristianto.com" : "http://localhost:3000";

export function siteUrl(path = "") {
  return path ? `${origin}/${path.replace(/^\/+/, "")}` : origin;
}

export function readingMinutes(article: Article) {
  const text = (article.content ?? [])
    .flatMap(({ type, content, text, left, right }) => [
      type.startsWith("image") ? "" : content,
      text,
      left?.type === "text" ? left.content : "",
      right?.type === "text" ? right.content : "",
    ])
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}
