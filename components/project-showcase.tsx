"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolioProjects } from "@/lib/portfolio-projects";

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const active = portfolioProjects[activeIndex];

  useEffect(() => {
    let frame = 0;
    const updateActiveProject = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;
        triggerRefs.current.forEach((trigger, index) => {
          if (!trigger) return;
          const bounds = trigger.getBoundingClientRect();
          const distance = Math.abs((bounds.top + bounds.height / 2) - viewportCenter);
          if (distance < closestDistance) { closestIndex = index; closestDistance = distance; }
        });
        setActiveIndex(closestIndex);
      });
    };
    updateActiveProject();
    window.addEventListener("scroll", updateActiveProject, { passive: true });
    window.addEventListener("resize", updateActiveProject);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", updateActiveProject); window.removeEventListener("resize", updateActiveProject); };
  }, []);

  return <section className="project-scroll" id="work" aria-label="Selected work">
    <div className="project-scroll-sticky">
      <div className="project-scroll-heading"><p className="portfolio-section-label">02 / SELECTED WORK</p><p>SCROLL TO BROWSE<br />FOUR SHIPPED / ONE COMING SOON</p></div>
      <div className="project-position"><span>{active.number}</span><i /> <span>0{portfolioProjects.length}</span></div>
      <a className={`project-stage project-stage-${active.slug}`} href={`/portofolio/work/${active.slug}`} key={active.slug} aria-label={`Open ${active.title} case study`}>
        <div className="project-stage-media">
          <Image src={active.cover.src} alt={active.cover.alt} fill priority={activeIndex === 0} sizes="(max-width: 760px) 88vw, 58vw" />
          <span className="project-stage-eyebrow">{active.eyebrow}</span>
          <span className="project-stage-caption">{active.cover.caption}</span>
          <div className="project-stage-mark"><strong>{active.mark}</strong><span>{active.orbit}</span></div>
        </div>
        <div className="project-stage-copy"><p><span>{active.number} — {active.kind}</span><b>{active.availability}</b></p><h3>{active.cardTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h3><div><span>{active.description}</span><em>↗</em></div></div>
      </a>
      <p className="project-scroll-hint"><span>↓</span> KEEP SCROLLING</p>
    </div>
    <div className="project-scroll-triggers" aria-hidden="true">{portfolioProjects.map((project, index) => <div key={project.slug} data-project-index={index} ref={(element) => { triggerRefs.current[index] = element; }} />)}</div>
  </section>;
}
