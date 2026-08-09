import { cache } from "react";
import { isSupabaseConfigured } from "./supabase/config";
import { createClientForRequest } from "./supabase/server";

export type GridCell = { type: "text" | "image"; content: string; alt?: string };
export type ContentBlock = { id: string; type: "paragraph" | "heading" | "subheading" | "quote" | "list" | "numbered" | "callout" | "divider" | "image" | "image_text" | "grid"; content: string; alt?: string; text?: string; layout?: "image-left" | "image-right"; ratio?: "50-50" | "60-40" | "75-25" | "40-60" | "25-75"; left?: GridCell; right?: GridCell };
export type Article = {
  id: string; title: string; slug: string; excerpt: string; content: ContentBlock[];
  featured_image: string | null; seo_title: string | null; seo_description: string | null;
  show_on_home: boolean; published_at: string | null; updated_at: string; created_at: string;
};

export const getPublishedArticles = cache(async (homeOnly = false) => {
  if (!isSupabaseConfigured()) return [] as Article[];
  const supabase = await createClientForRequest();
  let query = supabase.from("articles").select("*").eq("status", "published").order("published_at", { ascending: false });
  if (homeOnly) query = query.eq("show_on_home", true);
  const { data } = await query;
  return (data ?? []) as Article[];
});

export const getArticle = cache(async (slug: string) => {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClientForRequest();
  const { data } = await supabase.from("articles").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data as Article | null;
});

export function siteUrl(path = "") {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const configuredIsLocal = configuredUrl ? /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredUrl) : false;
  const baseUrl = (
    configuredUrl && (!configuredIsLocal || !vercelProductionUrl)
      ? configuredUrl
      : vercelProductionUrl
        ? `https://${vercelProductionUrl}`
        : "http://localhost:3000"
  ).replace(/\/+$/, "");
  const normalizedPath = path ? `/${path.replace(/^\/+/, "")}` : "";
  return `${baseUrl}${normalizedPath}`;
}
export function formatDate(value: string | null) {
  if (!value) return "UNPUBLISHED";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date(value)).toUpperCase();
}
