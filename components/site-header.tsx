"use client";

import { useEffect, useState } from "react";

export function Logo() { return <a href="/TOD" className="logo" aria-label="TOD home">T<span>O</span>D<em>®</em></a>; }

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = window.localStorage.getItem("tod-theme");
    const enabled = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(enabled); document.documentElement.dataset.theme = enabled ? "dark" : "light"; document.documentElement.style.colorScheme = enabled ? "dark" : "light";
  }, []);
  function toggle() { const enabled = !dark; setDark(enabled); document.documentElement.dataset.theme = enabled ? "dark" : "light"; document.documentElement.style.colorScheme = enabled ? "dark" : "light"; window.localStorage.setItem("tod-theme", enabled ? "dark" : "light"); }
  return <button key={dark ? "dark" : "light"} className="theme-switch" onClick={toggle} aria-label="Toggle colour theme" aria-pressed={dark}>{dark ? "☼" : "◐"}</button>;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <nav className="site-nav"><Logo /><div className={open ? "nav-links open" : "nav-links"}>
    <a href="/TOD">Home</a><a href="/articles">Articles</a><a href="/commonplace">Commonplace</a><a href="/TOD#about">About</a><a href="/portofolio">Portfolio</a>
  </div><div className="nav-tools"><ThemeToggle /><button className="menu-button" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? "×" : "≡"}</button></div></nav>;
}
