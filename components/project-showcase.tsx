"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const projects = [
  { key: "tod", href: "/TOD", number: "01", kind: "DIGITAL PUBLICATION", eyebrow: "THOUGHTS / 2026", mark: "TOD", orbit: "THOUGHTS\nOF THE DAY", title: "TOD — Thoughts\nOf the Day", description: "A living home for observations, questions, and ideas worth keeping." },
  { key: "commonplace", href: "/commonplace", number: "02", kind: "KNOWLEDGE ARCHIVE", eyebrow: "COLLECT / KEEP", mark: "CM", orbit: "NOTES\nTHAT STICK", title: "Commonplace —\nAn idea library", description: "A calm, searchable space for the fragments that deserve a second thought." },
  { key: "studio", href: "/studio", number: "03", kind: "WRITING TOOL", eyebrow: "DRAFT / REFINE", mark: "ST", orbit: "MAKE\nTHE FIRST LINE", title: "Studio —\nThe writing room", description: "A focused editor for turning a loose thought into something you can publish." },
  { key: "archive", href: "/articles", number: "04", kind: "READING EXPERIENCE", eyebrow: "READ / RETURN", mark: "AR", orbit: "PAST\nTHOUGHTS", title: "Archive —\nEverything collected", description: "The complete record: a place to wander, revisit, and connect the dots." },
];

export default function ProjectShowcase() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const triggerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const active = projects[activeIndex];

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
          if (distance < closestDistance) { closestDistance = distance; closestIndex = index; }
        });
        setActiveIndex(closestIndex);
      });
    };
    updateActiveProject();
    window.addEventListener("scroll", updateActiveProject, { passive: true });
    window.addEventListener("resize", updateActiveProject);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", updateActiveProject); window.removeEventListener("resize", updateActiveProject); };
  }, []);

  function visitProject(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (isLeaving) return;
    setIsLeaving(true);
    window.setTimeout(() => router.push(active.href), 420);
  }

  return <section className="project-scroll" id="work" aria-label="Selected work">
    <div className="project-scroll-sticky">
      <div className="project-scroll-heading"><p className="portfolio-section-label">02 / SELECTED WORK</p><p>SCROLL TO BROWSE<br />FOUR LIVE EXPERIENCES</p></div>
      <div className="project-position"><span>{active.number}</span><i /> <span>0{projects.length}</span></div>
      <a className={`project-stage project-stage-${active.key}`} href={active.href} onClick={visitProject} key={active.key} aria-label={`Open ${active.title.replace("\n", " ")}`}>
        <div className="project-stage-art"><span className="project-stage-eyebrow">{active.eyebrow}</span><strong>{active.mark}</strong><span className="project-stage-orbit">{active.orbit}</span><b>✦</b></div>
        <div className="project-stage-copy"><p>{active.number} — {active.kind}</p><h3>{active.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3><div><span>{active.description}</span><em>↗</em></div></div>
      </a>
      <p className="project-scroll-hint"><span>↓</span> KEEP SCROLLING</p>
    </div>
    <div className="project-scroll-triggers" aria-hidden="true">{projects.map((project, index) => <div key={project.key} data-project-index={index} ref={(element) => { triggerRefs.current[index] = element; }} />)}</div>
    <div className={isLeaving ? "project-page-wipe is-leaving" : "project-page-wipe"} aria-hidden="true"><span>OPENING<br />PROJECT</span></div>
  </section>;
}
