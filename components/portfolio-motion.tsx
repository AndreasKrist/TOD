"use client";

import { useEffect } from "react";

export default function PortfolioMotion() {
  useEffect(() => {
    // Measuring the hero can interrupt the initial smooth scroll to a deep link.
    const section = location.hash.slice(1);
    if (["work", "journey", "about", "contact"].includes(section)) {
      const target = document.getElementById(section);
      if (target && target.getBoundingClientRect().top > window.innerHeight * .5) {
        target.scrollIntoView({ behavior: "instant" });
      }
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;

    // Only animate content below the fold. All text stays visible without JS.
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!reduced.matches) {
          target.animate([{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], {
            duration: 650, easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          });
        }
      }
    });
    document.querySelectorAll("[data-portfolio-reveal]").forEach(item => {
      if (item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
