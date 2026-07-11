import Link from "next/link";
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/articles";

export default function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return <article className={featured ? "featured-entry" : "compact-entry"}>
    <Link href={`/articles/${article.slug}`} className={featured ? "entry-art article-image" : "compact-art article-image"} style={article.featured_image ? { backgroundImage: `url(${article.featured_image})` } : undefined}>
      {!article.featured_image && <><span className="art-label">THOUGHT OF THE DAY</span><b>{article.title.slice(0, 25)}</b></>}
    </Link>
    <div className={featured ? "" : "compact-copy"}><div className="entry-meta"><span>{formatDate(article.published_at)}</span><span>THOUGHT</span></div>
      <h2 className={featured ? "" : "compact-title"}>{article.title}</h2><p className="entry-excerpt">{article.excerpt}</p><Link href={`/articles/${article.slug}`} className="read-more">READ THE THOUGHT <span>↗</span></Link>
    </div>
  </article>;
}
