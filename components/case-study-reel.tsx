"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseStudyStep } from "@/lib/portfolio-projects";

export default function CaseStudyReel({ steps }: { steps: CaseStudyStep[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);
  const active = steps[activeIndex];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveIndex(Number((entry.target as HTMLElement).dataset.stepIndex));
      });
    }, { rootMargin: "-42% 0px -42% 0px", threshold: 0 });
    stepRefs.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return <section className="case-reel" aria-label="Case study story">
    <div className="case-reel-sticky">
      <p className="case-reel-label">PROJECT STORY / SCROLL TO MOVE THROUGH IT</p>
      <div className="case-reel-card" key={active.label}>
        <span>{active.label}</span>
        <b>{String(activeIndex + 1).padStart(2, "0")}</b>
        <h2>{active.title}</h2>
        <p>{active.copy}</p>
        <div className="case-reel-dots" aria-hidden="true">{steps.map((step, index) => <i className={index === activeIndex ? "active" : ""} key={step.label} />)}</div>
      </div>
    </div>
    <div className="case-reel-triggers" aria-hidden="true">{steps.map((step, index) => <div data-step-index={index} key={step.label} ref={(element) => { stepRefs.current[index] = element; }} />)}</div>
  </section>;
}
