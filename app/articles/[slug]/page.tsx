import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import ArticleBody from "@/components/article-body";
import { formatDate, getArticle, siteUrl } from "@/lib/articles";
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
      ...(article.featured_image ? { images: [{ url: article.featured_image, alt: article.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(article.featured_image ? { images: [article.featured_image] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();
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

  return <><SiteHeader /><main className="article-page"><header><p className="eyebrow"><span /> THOUGHTS OF THE DAY</p><h1>{article.title}</h1><p className="article-dek">{article.excerpt}</p><div className="article-info"><span>{formatDate(article.published_at)}</span><span>BY ANDREAS M. KRISTIANTO</span></div></header>{article.featured_image && <img className="article-feature-image" src={article.featured_image} alt={article.title} />}<ArticleBody blocks={article.content || []} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></main></>;
}
