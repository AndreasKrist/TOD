import type { Metadata } from "next";
import ThoughtList from "@/components/thought-list";
import TodShell from "@/components/tod-shell";
import { getPublishedArticles, siteUrl } from "@/lib/articles";

const description = "Essays and articles by Andreas Mardohar Kristianto on philosophy, faith, software, and the examined life.";

export const metadata: Metadata = {
  title: "Articles — TOD",
  description,
  alternates: { canonical: siteUrl("/articles") },
  openGraph: { type: "website", url: siteUrl("/articles"), title: "Articles — Thoughts Of the Day", description },
};

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();
  return (
    <TodShell>
      <div className="td-wrap td-page">
        <h1>Every thought so far</h1>
        {articles.length ? <ThoughtList articles={articles} /> : <p className="td-empty">Nothing written yet.</p>}
      </div>
    </TodShell>
  );
}
