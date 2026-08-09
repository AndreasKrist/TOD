import type { MetadataRoute } from "next";
import { getPublishedArticles, siteUrl } from "@/lib/articles";
import { portfolioProjects } from "@/lib/portfolio-projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles();

  return [
    { url: siteUrl("/portofolio") },
    ...portfolioProjects.map((project) => ({ url: siteUrl(`/portofolio/work/${project.slug}`) })),
    { url: siteUrl("/TOD") },
    { url: siteUrl("/articles") },
    { url: siteUrl("/commonplace") },
    ...articles.map((article) => ({
      url: siteUrl(`/articles/${article.slug}`),
      lastModified: new Date(article.updated_at),
    })),
  ];
}
