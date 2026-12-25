"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/articles", label: "Thoughts" },
  { href: "/commonplace", label: "Commonplace" },
  { href: "/TOD#about", label: "About" },
  { href: "/portofolio", label: "Portfolio" },
];

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  function apply(enabled: boolean) {
    setDark(enabled);
    document.documentElement.dataset.theme = enabled ? "dark" : "light";
    document.documentElement.style.colorScheme = enabled ? "dark" : "light";
  }

  useEffect(() => {
    const saved = window.localStorage.getItem("tod-theme");
    apply(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  function toggle() {
    apply(!dark);
    window.localStorage.setItem("tod-theme", dark ? "light" : "dark");
  }

  return (
    <button className="theme-switch" onClick={toggle} aria-label="Dark mode" aria-pressed={dark}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        {dark
          ? <path d="M10 5.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm-.8-4.3h1.6v2.4H9.2V1.2Zm0 15.2h1.6v2.4H9.2v-2.4ZM1.2 9.2h2.4v1.6H1.2V9.2Zm15.2 0h2.4v1.6h-2.4V9.2Z" fill="currentColor" />
          : <path d="M8.2 2.2a8 8 0 1 0 9.6 9.6A6.6 6.6 0 0 1 8.2 2.2Z" fill="currentColor" />}
      </svg>
    </button>
  );
}

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="td-header" data-open={open}
      onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <Link href="/TOD" className="td-logo" aria-label="TOD home">TOD</Link>
      <nav id="td-links" aria-label="TOD" onClick={() => setOpen(false)}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <ThemeToggle />
      <button className="td-menu" aria-controls="td-links" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
    </header>
  );
}
