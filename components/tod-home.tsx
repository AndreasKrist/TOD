import Link from "next/link";
import SiteHeader from "@/components/site-header";
import ArticleCard from "@/components/article-card";
import { getPublishedArticles } from "@/lib/articles";

export default async function TodHome() {
  const articles = await getPublishedArticles(true);
  const [featured, ...rest] = articles;
  return <main><SiteHeader />
    <section id="top" className="hero hero-compact">
      <p className="eyebrow"><span /> PERSONAL CORNER OF THE INTERNET</p>
      <div className="hero-title"><h1>THOUGHTS</h1><div className="hero-row"><i>of the</i><h1>DAY</h1></div></div>
      <div className="hero-orbit">A place for <b>thinking out loud</b> and keeping the good bits.</div><div className="scribble scribble-one">∿</div><div className="scribble scribble-two">✳</div>
      <Link className="scroll-note" href="#writing">LATEST THOUGHTS <span>↓</span></Link><div className="hero-sticker"><span>EVERYDAY</span><strong>IDEAS</strong><span className="mark">✦</span></div>
    </section>
    <section id="writing" className="writing-section writing-section-tight reveal-on-scroll"><div className="section-heading"><p><span className="index">01</span> LATEST FROM THE MIND</p><Link href="/articles">ALL ARTICLES <span>→</span></Link></div>
      {featured ? <div className="feature-grid"><ArticleCard article={featured} featured /><div className="side-entries">{rest.slice(0, 2).map((article) => <ArticleCard article={article} key={article.id} />)}</div></div> : <div className="starter-thought"><p>THE FIRST THOUGHT IS WAITING.</p><Link href="/studio">OPEN THE WRITING ROOM <span>↗</span></Link></div>}
    </section>
    <section id="about" className="manifesto reveal-on-scroll"><div className="manifesto-shape" /><p className="eyebrow"><span /> A LITTLE BIT ABOUT THIS</p><h2>NOTHING HERE<br />HAS TO BE <i>finished.</i></h2><div className="manifesto-copy"><p>TOD is a collection of things that stay in my head a little too long: observations, questions, half-formed opinions, and the occasional very good idea.</p><Link href="/portofolio">BACK TO PORTFOLIO <span>→</span></Link></div><div className="round-note">MESSY<br />ON<br />PURPOSE</div></section>
    <section className="archive-cta reveal-on-scroll"><p>THE ARCHIVE IS OPEN</p><Link href="/articles">WANDER AROUND <span>↗</span></Link></section>
    <footer><Link className="logo" href="/TOD">T<span>O</span>D<em>®</em></Link><p>© 2026 · THOUGHTS OF THE DAY</p><p>MADE BY ANDRE, ONE THOUGHT AT A TIME.</p></footer>
  </main>;
}
