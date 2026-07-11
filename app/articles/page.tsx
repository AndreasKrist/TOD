import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import ArticleCard from "@/components/article-card";
import { getPublishedArticles, siteUrl } from "@/lib/articles";
export const metadata: Metadata = { title: "Articles — TOD", description: "Every published thought from Thoughts Of the Day.", alternates: { canonical: siteUrl("/articles") } };
export default async function ArticlesPage() { const articles = await getPublishedArticles(); return <><SiteHeader /><main className="articles-page"><p className="eyebrow"><span /> THE COMPLETE ARCHIVE</p><h1>ALL<br/><i>THOUGHTS</i></h1>{articles.length ? <div className="articles-grid">{articles.map((article) => <ArticleCard article={article} key={article.id} />)}</div> : <p className="empty-state">The archive is waiting for its first thought.</p>}</main></>; }
