"use client";

import { useEffect } from "react";

export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("portfolio-is-ready");

    if (reducedMotion) return () => root.classList.remove("portfolio-is-ready");

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-portfolio-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("portfolio-in-view", entry.isIntersecting));
    }, { threshold: 0.14, rootMargin: "0px 0px -8%" });
    revealItems.forEach((item) => observer.observe(item));

    let frame = 0;
    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--portfolio-scroll-y", String(window.scrollY));
        root.classList.toggle("portfolio-has-scrolled", window.scrollY > 18);
      });
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      root.classList.remove("portfolio-is-ready");
      root.classList.remove("portfolio-has-scrolled");
    };
  }, []);

  return null;
}
