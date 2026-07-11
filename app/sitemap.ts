import type { MetadataRoute } from "next";
import { getPublishedArticles, siteUrl } from "@/lib/articles";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const articles = await getPublishedArticles(); return [{ url: siteUrl(), lastModified: new Date() }, { url: siteUrl("/articles"), lastModified: new Date() }, { url: siteUrl("/commonplace"), lastModified: new Date() }, ...articles.map((article) => ({ url: siteUrl(`/articles/${article.slug}`), lastModified: new Date(article.updated_at) }))]; }
