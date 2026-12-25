import Link from "next/link";
import BeruangPromo from "@/components/beruang-promo";
import DayCalendar from "@/components/day-calendar";
import ThoughtList from "@/components/thought-list";
import TodShell from "@/components/tod-shell";
import { getPublishedArticles, readingMinutes } from "@/lib/articles";
import { dayOf } from "@/lib/day";

export default async function TodHome() {
  const articles = await getPublishedArticles(true);
  const leaves = articles.slice(0, 7).map((article) => ({
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    image: article.featured_image,
    minutes: readingMinutes(article),
    day: dayOf(article.published_at),
  }));

  return (
    <TodShell>
      <section className="td-board">
        <div className="td-board-title">
          <h1><span>Thoughts</span> Of the Day</h1>
          <p>Essays on faith, philosophy, and the occasional line of code. In Indonesian or English, whichever the thought came in.</p>
        </div>
        {leaves.length
          ? <DayCalendar leaves={leaves} />
          : <p className="td-empty">Nothing written yet. The first thought will hang here.</p>}
      </section>

      {articles.length > 0 && (
        <section className="td-wrap td-section">
          <ThoughtList articles={articles.slice(0, 8)} brief />
          <Link className="td-button td-all" href="/articles">See every thought</Link>
        </section>
      )}

      <div className="td-wrap"><BeruangPromo /></div>

      <section className="td-wrap td-about" id="about">
        <h2>Nothing here has to be finished.</h2>
        <div>
          <p>I’m Andre, a software designer in Jakarta. I design and build apps during the day, and this is where I put what I can’t stop thinking about.</p>
          <Link className="td-button" href="/portofolio">See my portfolio</Link>
        </div>
      </section>
    </TodShell>
  );
}
