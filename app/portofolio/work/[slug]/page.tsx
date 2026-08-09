import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioMotion from "@/components/portfolio-motion";
import CaseStudyReel from "@/components/case-study-reel";
import { getPortfolioProject, portfolioProjects } from "@/lib/portfolio-projects";
import { siteUrl } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return portfolioProjects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getPortfolioProject((await params).slug);
  if (!project) return {};
  const url = siteUrl(`/portofolio/work/${project.slug}`);
  return {
    title: `${project.title} — Portfolio`,
    description: project.description,
    authors: [{ name: "Andreas Mardohar Kristianto", url: siteUrl("/portofolio") }],
    alternates: { canonical: url },
    openGraph: { type: "article", title: project.title, description: project.description, url, authors: ["Andreas Mardohar Kristianto"] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getPortfolioProject((await params).slug);
  if (!project) notFound();
  return <main className={`portfolio portfolio-motion-shell case-study case-${project.slug}`}>
    <PortfolioMotion />
    <nav className="portfolio-nav" aria-label="Portfolio navigation"><Link className="portfolio-monogram" href="/portofolio" aria-label="Andre's portfolio home">A<span>/</span></Link><div className="portfolio-nav-links"><Link href="/portofolio#work">Work</Link><Link href="/portofolio#about">About</Link><Link href="/TOD">TOD</Link></div><Link className="portfolio-hello" href="/portofolio#contact">Let&apos;s talk <span>↗</span></Link></nav>
    <header className="case-hero">
      <div className="case-hero-copy"><Link className="case-back" href="/portofolio#work">← BACK TO SELECTED WORK</Link><p className="portfolio-section-label">{project.number} / {project.kind}</p><h1 data-portfolio-reveal>{project.title}</h1><p className="case-summary" data-portfolio-reveal>{project.description}</p><div className="case-meta" data-portfolio-reveal><span>ROLE / {project.role}</span><span>STATUS / {project.status}</span></div></div>
      <div className="case-hero-art" aria-hidden="true"><div className="case-art-grid" /><span>{project.eyebrow}</span><strong>{project.mark}</strong><i>{project.orbit}</i><b>✦</b></div>
    </header>
    <section className="case-brief"><p className="portfolio-section-label">THE BRIEF</p><div><h2 data-portfolio-reveal>Make the work clear enough to <i>matter.</i></h2><p data-portfolio-reveal>{project.brief}</p></div></section>
    <CaseStudyReel steps={project.steps} />
    <section className="case-outcome"><p className="portfolio-section-label">OUTCOME / WHAT TO SHOW</p><div><h2 data-portfolio-reveal>The evidence belongs in the <i>story.</i></h2><p data-portfolio-reveal>{project.outcome}</p><ul data-portfolio-reveal>{project.metrics.map((metric) => <li key={metric}>{metric}</li>)}</ul></div></section>
    <section className="case-next"><p>CASE STUDY TEMPLATE</p><h2>Ready for your<br /><i>real details.</i></h2><Link href="/portofolio#contact">LET&apos;S TALK <span>↗</span></Link></section>
    <footer className="portfolio-footer"><Link className="portfolio-monogram" href="/portofolio">A<span>/</span></Link><p>© 2026 ANDREAS MARDOHAR KRISTIANTO</p><p>BUILT WITH CURIOSITY.</p></footer>
  </main>;
}
