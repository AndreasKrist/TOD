import Link from "next/link";
import { readingMinutes, type Article } from "@/lib/articles";
import { dayOf } from "@/lib/day";

/** Thoughts under the month they were written in. `brief` leaves out summaries and pictures. */
export default function ThoughtList({ articles, brief = false }: { articles: Article[]; brief?: boolean }) {
  const months = new Map<string, Article[]>();
  for (const article of articles) months.set(month(article), [...(months.get(month(article)) ?? []), article]);

  return [...months].map(([name, written]) => (
    <section className="td-month" key={name} aria-label={name}>
      <h2>{name}</h2>
      <ol data-brief={brief}>
        {written.map((article) => {
          const day = dayOf(article.published_at);
          return (
            <li key={article.id}>
              <Link href={`/articles/${article.slug}`}>
                <span className="td-day" data-sunday={day.sunday}><b>{day.number}</b> {day.weekday}</span>
                <span className="td-entry">
                  <strong>{article.title}</strong>
                  {!brief && <span>{article.excerpt}</span>}
                  <small>{readingMinutes(article)} min read</small>
                </span>
                {!brief && article.featured_image && <img src={article.featured_image} alt="" loading="lazy" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  ));
}

function month(article: Article) {
  const day = dayOf(article.published_at);
  return `${day.month} ${day.year}`;
}
