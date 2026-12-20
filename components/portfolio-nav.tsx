"use client";

import { ArrowTopRightIcon, Cross1Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const sections = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "about", label: "About" },
];

export default function PortfolioNav() {
  const home = usePathname() === "/portofolio";
  const base = home ? "" : "/portofolio";
  const [active, setActive] = useState("top");
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!home) return;
    const position = new IntersectionObserver(([entry]) => setAtTop(entry.isIntersecting));
    const start = document.querySelector(".pf-start");
    if (start) position.observe(start);
    // Use the same reading position in both directions, even when two
    // sections are visible at once or a jump skips the intersection band.
    const targets = sections.map(({ id }) => document.getElementById(id));
    const update = () => {
      const line = Math.max(90, window.innerHeight * .26);
      const current = targets.filter(el => el && el.getBoundingClientRect().top <= line).pop();
      setActive(current?.id ?? "top");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      position.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  return (
    <nav className="pf-nav" aria-label="Portfolio" data-open={open}
      data-top={home && atTop && !open}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={event => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
      <Link className="pf-brand" href={base + "#top"}>
        <span aria-hidden="true">A<sup>/</sup></span> Andreas Kristianto
      </Link>
      <button className="pf-menu" ref={toggle} aria-controls="pf-links" aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        {open ? <Cross1Icon /> : <HamburgerMenuIcon />}
      </button>
      <div className="pf-links" id="pf-links">
        {sections.map(({ id, label }) => (
          <Link key={id} href={base + "#" + id}
            aria-current={(home ? active : "work") === id ? "location" : undefined}>{label}</Link>
        ))}
        <Link href="/TOD" aria-label="TOD, Thoughts Of the Day">TOD <ArrowTopRightIcon /></Link>
      </div>
      <Link className="pf-pill" href={base + "#contact"}>Let’s talk <ArrowTopRightIcon /></Link>
    </nav>
  );
}
