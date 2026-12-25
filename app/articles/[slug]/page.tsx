import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ArticleBody from "@/components/article-body";
import BeruangPromo from "@/components/beruang-promo";
import TodShell from "@/components/tod-shell";
import { getArticle, getPublishedArticles, readingMinutes, siteUrl, type Article } from "@/lib/articles";
import { dayOf } from "@/lib/day";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const title = article.seo_title || `${article.title} — TOD`;
  const description = article.seo_description || article.excerpt;
  const url = siteUrl(`/articles/${article.slug}`);

  return {
    title,
    description,
    authors: [{ name: "Andreas Mardohar Kristianto", url: siteUrl("/portofolio") }],
    creator: "Andreas Mardohar Kristianto",
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Thoughts Of the Day",
      authors: ["Andreas Mardohar Kristianto"],
      publishedTime: article.published_at || undefined,
      modifiedTime: article.updated_at,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [article, all] = await Promise.all([getArticle(slug), getPublishedArticles()]);
  if (!article) notFound();
  const day = dayOf(article.published_at);
  const place = all.findIndex((other) => other.slug === slug);
  const newer = all[place - 1];
  const older = all[place + 1];
  const url = siteUrl(`/articles/${article.slug}`);
  const authorId = `${siteUrl()}/#andreas-mardohar-kristianto`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.seo_description || article.excerpt,
    datePublished: article.published_at,
    dateModified: article.updated_at,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Person",
      "@id": authorId,
      name: "Andreas Mardohar Kristianto",
      alternateName: ["Andreas Kristianto", "Andre Mardohar Kristianto", "Andre"],
      url: siteUrl("/portofolio"),
      sameAs: [
        "https://github.com/AndreasKrist",
        "https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/",
      ],
    },
    publisher: {
      "@type": "Organization",
      name: "Thoughts Of the Day",
      url: siteUrl("/TOD"),
      logo: { "@type": "ImageObject", url: siteUrl("/logo.png") },
    },
    isPartOf: { "@type": "Blog", "@id": `${siteUrl("/TOD")}#blog`, name: "TOD — Thoughts Of the Day" },
    image: article.featured_image ? [article.featured_image] : undefined,
  };

  return (
    <TodShell>
      <article className="td-wrap td-article">
        <header>
          <p className="td-small-leaf" data-sunday={day.sunday}>
            <span>{day.month} {day.year}</span>
            <b>{day.number}</b>
            <span>{day.weekday}</span>
          </p>
          <div>
            <h1>{article.title}</h1>
            <p className="td-dek">{article.excerpt}</p>
            <p className="td-byline">Andreas Kristianto, {readingMinutes(article)} min read</p>
          </div>
        </header>
        {article.featured_image && <img className="td-feature" src={article.featured_image} alt="" />}
        <ArticleBody blocks={article.content || []} />
      </article>
      {(newer || older) && (
        <nav className="td-wrap td-neighbors" aria-label="More thoughts">
          {older && <Neighbor article={older} label="Earlier" />}
          {newer && <Neighbor article={newer} label="Later" />}
        </nav>
      )}
      <div className="td-wrap"><BeruangPromo small /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </TodShell>
  );
}

function Neighbor({ article, label }: { article: Article; label: string }) {
  const day = dayOf(article.published_at);
  return (
    <Link href={`/articles/${article.slug}`}>
      <span className="td-day" data-sunday={day.sunday}><b>{day.number}</b> {day.month}</span>
      <span className="td-entry"><small>{label}</small><strong>{article.title}</strong></span>
    </Link>
  );
}
