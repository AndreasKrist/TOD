import type { Metadata } from "next";
import Image from "next/image";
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
    openGraph: { type: "article", title: project.title, description: project.description, url, authors: ["Andreas Mardohar Kristianto"], images: [{ url: siteUrl(project.cover.src), alt: project.cover.alt }] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getPortfolioProject((await params).slug);
  if (!project) notFound();
  const isComingSoon = project.availability === "COMING SOON";
  return <main className={`portfolio portfolio-motion-shell case-study case-${project.slug}`}>
    <PortfolioMotion />
    <nav className="portfolio-nav" aria-label="Portfolio navigation"><Link className="portfolio-monogram" href="/portofolio" aria-label="Andre's portfolio home">A<span>/</span></Link><div className="portfolio-nav-links"><Link href="/portofolio#work">Work</Link><Link href="/portofolio#about">About</Link><Link href="/TOD">TOD</Link></div><Link className="portfolio-hello" href="/portofolio#contact">Let&apos;s talk <span>↗</span></Link></nav>
    <header className="case-hero">
      <div className="case-hero-copy"><Link className="case-back" href="/portofolio#work">← BACK TO SELECTED WORK</Link><p className="portfolio-section-label">{project.number} / {project.kind}</p><h1 data-portfolio-reveal>{project.title}</h1><p className="case-summary" data-portfolio-reveal>{project.description}</p><div className="case-meta" data-portfolio-reveal><span>ROLE / {project.role}</span><span>STATUS / {project.status}</span></div></div>
      <div className="case-hero-art"><Image className="case-hero-shot" src={project.cover.src} alt={project.cover.alt} fill priority sizes="(max-width: 760px) 100vw, 46vw" /><div className="case-art-grid" /><span>{project.eyebrow}</span><i>{project.cover.caption}</i><b>{project.mark}</b></div>
    </header>
    <section className="case-brief"><p className="portfolio-section-label">THE BRIEF</p><div><h2 data-portfolio-reveal>Make the work clear enough to <i>matter.</i></h2><p data-portfolio-reveal>{project.brief}</p></div></section>
    <section className={`case-gallery ${project.gallery.length > 1 ? "case-gallery-multiple" : ""}`} aria-label={`${project.title} product screens`}>
      <div className="case-gallery-heading"><p className="portfolio-section-label">PRODUCT / {isComingSoon ? "CURRENT BUILD" : "IN THE WILD"}</p><span>{project.gallery.length.toString().padStart(2, "0")} {isComingSoon ? "DEVELOPMENT" : "PRODUCTION"} VIEW{project.gallery.length > 1 ? "S" : ""}</span></div>
      <div className="case-gallery-grid">{project.gallery.map((visual) => <figure key={visual.src} data-portfolio-reveal><div><Image src={visual.src} alt={visual.alt} fill sizes={project.gallery.length > 1 ? "(max-width: 760px) 92vw, 46vw" : "92vw"} /></div><figcaption>{visual.caption}</figcaption></figure>)}</div>
    </section>
    <CaseStudyReel steps={project.steps} />
    <section className="case-outcome"><p className="portfolio-section-label">{isComingSoon ? "CURRENT FOUNDATION" : "OUTCOME / WHAT TO SHOW"}</p><div><h2 data-portfolio-reveal>The evidence belongs in the <i>story.</i></h2><p data-portfolio-reveal>{project.outcome}</p><ul data-portfolio-reveal>{project.metrics.map((metric) => <li key={metric}>{metric}</li>)}</ul></div></section>
    <section className="case-next"><p>{isComingSoon ? "IN DEVELOPMENT / COMING SOON" : "SHIPPED WORK / VIEW THE PRODUCT"}</p><h2>{isComingSoon ? <>A calmer clinic workflow<br /><i>is taking shape.</i></> : <>See it working<br /><i>in the wild.</i></>}</h2><div className="case-next-links">{isComingSoon ? <Link href="/portofolio#contact">Ask about the project <span>↗</span></Link> : project.links.map((link) => <a href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.label} <span>↗</span></a>)}</div></section>
    <footer className="portfolio-footer"><Link className="portfolio-monogram" href="/portofolio">A<span>/</span></Link><p>© 2026 ANDREAS MARDOHAR KRISTIANTO</p><p>BUILT WITH CURIOSITY.</p></footer>
  </main>;
}
