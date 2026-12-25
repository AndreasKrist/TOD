"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import type { Day } from "@/lib/day";

export type Leaf = { slug: string; title: string; excerpt: string; image: string | null; minutes: number; day: Day };

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pulled = (x: number, y: number) => `translate(${x}px, ${y}px) rotate(${x * -.025 + y * .02}deg)`;

/** A tear-off day calendar. The newest thought is on top, older ones are underneath. */
export default function DayCalendar({ leaves }: { leaves: Leaf[] }) {
  const [torn, setTorn] = useState(0);
  const pad = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const falling = useRef(false);
  const finished = torn === leaves.length;

  async function tear(x = 0, y = 0) {
    const leaf = pad.current?.querySelector<HTMLElement>("[data-top=true]");
    if (!leaf || falling.current) return;
    falling.current = true;
    if (!still()) {
      const side = x < 0 ? -1 : 1;
      await leaf.animate([
        { transform: pulled(x, y), opacity: 1 },
        { transform: `translate(${x + side * 26}px, ${y + 50}px) rotate(${side * 5}deg)`, opacity: 1, offset: .3 },
        { transform: `translate(${x + side * 190}px, ${y + 640}px) rotate(${side * 24}deg)`, opacity: 0 },
      ], { duration: 620, easing: "cubic-bezier(.45, .05, .75, .6)" }).finished.catch(() => {});
    }
    leaf.style.transform = "";
    falling.current = false;
    setTorn((count) => count + 1);
  }

  function pull(event: PointerEvent<HTMLElement>) {
    const start = drag.current;
    if (!start) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (!start.moved && Math.hypot(x, y) < 6) return;
    if (!start.moved) event.currentTarget.setPointerCapture(event.pointerId);
    start.moved = true;
    event.currentTarget.style.transform = pulled(x, Math.max(0, y));
  }

  function release(event: PointerEvent<HTMLElement>) {
    const start = drag.current;
    if (!start?.moved) { drag.current = null; return; }
    const leaf = event.currentTarget;
    const x = event.clientX - start.x;
    const y = Math.max(0, event.clientY - start.y);
    // The click that follows a drag must not open the thought.
    setTimeout(() => { drag.current = null; });
    if (event.type === "pointerup" && Math.hypot(x, y) > 110) { void tear(x, y); return; }
    leaf.style.transform = "";
    if (!still()) leaf.animate([{ transform: pulled(x, y) }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(.2, .8, .2, 1)" });
  }

  return (
    <div className="td-calendar">
      <div className="td-pad" ref={pad} data-torn={torn > 0}>
        <div className="td-binding" aria-hidden="true" />
        <div className="td-leaves">
          <div className="td-leaf td-last" inert={!finished}>
            <p>That’s the whole pad.</p>
            <button className="td-button" onClick={() => setTorn(0)}>Put them all back</button>
          </div>
          {leaves.map((leaf, index) => (
            <article key={leaf.slug} className="td-leaf" data-sunday={leaf.day.sunday}
              data-top={index === torn} data-under={index === torn + 1}
              inert={index !== torn}
              style={{ zIndex: leaves.length - index }}
              onPointerDown={(event) => {
                if (event.pointerType !== "touch" && event.button === 0 && !falling.current)
                  drag.current = { x: event.clientX, y: event.clientY, moved: false };
              }}
              onPointerMove={pull} onPointerUp={release} onPointerCancel={release}
              onDragStart={(event) => event.preventDefault()}
              onClickCapture={(event) => { if (drag.current?.moved) event.preventDefault(); }}>
              <header>
                <span>{leaf.day.month}</span>
                <span lang="id">{leaf.day.bulan}</span>
                <span>{leaf.day.year}</span>
              </header>
              <div className="td-date" data-digits={leaf.day.number.length}>
                <p className="td-number">{leaf.day.number}</p>
                {leaf.image && <img src={leaf.image} alt="" />}
              </div>
              <p className="td-weekday">{leaf.day.weekday} <span lang="id">{leaf.day.hari}</span></p>
              <h2><Link href={`/articles/${leaf.slug}`}>{leaf.title}</Link></h2>
              <p className="td-excerpt">{leaf.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="td-controls">
        {finished ? <span /> : (
          <>
            <Link className="td-button td-button-solid" href={`/articles/${leaves[torn].slug}`}>
              Read it, {leaves[torn].minutes} min
            </Link>
            <button className="td-button" onClick={() => tear()}>Tear off this day</button>
          </>
        )}
        <p role="status" className="td-hidden">
          {torn > 0 && (finished ? "No more days." : `${leaves[torn].day.month} ${leaves[torn].day.number}: ${leaves[torn].title}`)}
        </p>
      </div>
    </div>
  );
}
