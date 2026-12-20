import { ArrowLeftIcon, ArrowRightIcon, ArrowTopRightIcon } from "@radix-ui/react-icons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioMotion from "@/components/portfolio-motion";
import { getPortfolioProject, portfolioProjects } from "@/lib/portfolio-projects";
import { siteUrl } from "@/lib/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return portfolioProjects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getPortfolioProject((await params).slug);
  if (!project) return {};
  const url = siteUrl(`/portofolio/work/${project.slug}`);
  return {
    title: `${project.title} | Software Design`,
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

  const next = portfolioProjects[(portfolioProjects.indexOf(project) + 1) % portfolioProjects.length];

  return (
    <main className="pf-case pf-wrap" id="content">
      <PortfolioMotion />
      <header>
        <Link className="pf-text-link" href="/portofolio#work"><ArrowLeftIcon /> Selected work</Link>
        <h1>{project.title}</h1>
        <div className="pf-case-info">
          <p>{project.description}</p>
          <dl>
            <dt>Role</dt><dd>{project.role}</dd>
            <dt>Status</dt><dd>{project.status}</dd>
          </dl>
        </div>
      </header>

      {project.gallery.map((visual, i) => (
        <div key={visual.src}>
          <figure className={"pf-case-shot pf-" + project.slug}>
            <a href={visual.src} target="_blank" rel="noreferrer" aria-label={"Open full-size image of " + visual.alt}>
              <Image src={visual.src} alt={visual.alt} width={1902} height={976} priority={i === 0} sizes="(max-width: 760px) 92vw, 80vw" />
            </a>
            <figcaption>{visual.caption} <ArrowTopRightIcon /></figcaption>
          </figure>
          {i === 0 && (
            <section className="pf-case-copy" data-portfolio-reveal>
              <h2>The <em>brief.</em></h2>
              <p>{project.brief}</p>
            </section>
          )}
        </div>
      ))}

      <section className="pf-case-copy">
        <h2>My <em>approach.</em></h2>
        <ol>
          {project.steps.map(step => (
            <li key={step.label} data-portfolio-reveal>
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pf-case-copy" data-portfolio-reveal>
        <h2>{isComingSoon ? <>Work in <em>progress.</em></> : <>The <em>result.</em></>}</h2>
        <div>
          <p>{project.outcome}</p>
          <ul>{project.metrics.map(metric => <li key={metric}>{metric}</li>)}</ul>
          <div className="pf-case-links">
            {isComingSoon ? <Link className="pf-pill" href="/portofolio#contact">Ask about the project <ArrowTopRightIcon /></Link>
              : project.links.map(link => (
                <a className="pf-pill" href={link.url} key={link.url} target="_blank" rel="noreferrer">
                  {link.label} <ArrowTopRightIcon />
                </a>
              ))}
          </div>
        </div>
      </section>
      <Link className="pf-next" href={"/portofolio/work/" + next.slug}>
        <span>Next project</span>
        {next.title} <ArrowRightIcon />
      </Link>
    </main>
  );
}
