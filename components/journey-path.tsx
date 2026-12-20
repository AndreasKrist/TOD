"use client";

import { useLayoutEffect, useRef } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

// The lanyard stays in the viewport while the milestones move past it.
// Keep the loose end of the line attached to the moving pen.
function thread(x: number, y: number, end: DOMPoint) {
  const gap = end.x - x;
  const bend = Math.min(72, gap * .19);
  const turn = end.x - gap * .25;
  const mid = y + (end.y - y) * .65;
  return `M${x} ${y}
    C${x + gap * .55} ${y + bend * .7} ${turn - bend * .5} ${mid + bend} ${turn} ${mid}
    C${turn + bend * .8} ${mid - bend * 1.6} ${turn - bend * 1.5} ${mid - bend * 1.1} ${turn} ${mid}
    C${turn + bend * .6} ${mid + bend * .44} ${end.x - bend * .45} ${end.y} ${end.x} ${end.y}`;
}

export default function JourneyPath() {
  const svg = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const drawing = svg.current!;
    const section = drawing.closest<HTMLElement>(".journey")!;
    const stage = section.querySelector<HTMLElement>(".pass-stage")!;
    const cord = section.querySelector<HTMLElement>(".pass-cord")!;
    const rows = Array.from(section.querySelectorAll<HTMLElement>(".journey-stories li"));
    const [guide, ink, connector] = drawing.querySelectorAll("path");
    const tip = drawing.querySelector("circle")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = matchMedia("(max-width: 760px)");
    let stops: number[] = [];
    let lengths: number[] = [];
    let length = 0;
    let lead = 0;
    let badgeX = 0;
    let badgeY = 0;
    let frame = 0;
    let progress = 0;
    let goal = 0;

    function draw() {
      frame = 0;
      const distance = reduced.matches ? length : progress;
      const point = ink.getPointAtLength(Math.max(0, distance - lead));
      ink.style.strokeDashoffset = String(length - Math.max(distance, lead));
      if (lead && !reduced.matches) {
        connector.setAttribute("d", thread(badgeX, badgeY, point));
        connector.style.strokeDashoffset = String(1 - clamp(distance / lead));
      } else {
        connector.removeAttribute("d");
      }
      tip.setAttribute("cx", String(point.x));
      tip.setAttribute("cy", String(point.y));
      tip.style.opacity = distance > lead && distance < length ? "1" : "0";

      let current = -1;
      lengths.forEach((end, i) => {
        if (distance >= end - 4) current = i;
      });
      rows.forEach((row, i) => {
        const state = reduced.matches || i < current ? "past" : i === current ? "current" : "next";
        if (row.dataset.stop !== state) row.dataset.stop = state;
      });

      if (!reduced.matches) {
        const fraction = distance / length;
        cord.style.rotate = (narrow.matches ? 1.6 : 3.5) * Math.sin(fraction * Math.PI * 5) + "deg";
        if (progress !== goal) {
          progress = Math.abs(goal - progress) < .3 ? goal : progress + (goal - progress) * .23;
          frame = requestAnimationFrame(draw);
        }
      } else {
        cord.style.removeProperty("rotate");
      }
    }

    function update(event?: Event) {
      if (reduced.matches && event?.type === "scroll") return;
      const { top, bottom } = drawing.getBoundingClientRect();
      if (event?.type === "scroll" && progress === goal &&
        ((goal === 0 && top > window.innerHeight) || (goal === length && bottom < 0))) return;
      if (lead) {
        badgeY = stage.getBoundingClientRect().top - top + cord.clientHeight - cord.clientWidth * .32;
      }
      const read = window.innerHeight * (narrow.matches ? .7 : .48) - top;
      let previous = 0;
      goal = 0;
      // Briefly hold the pen on a stop while its heading passes the reading line.
      for (let i = 0; i < lengths.length; i++) {
        const start = i ? stops[i - 1] + 18 : stops[0] - Math.min(255, window.innerHeight * .3);
        const amount = clamp((read - start) / (stops[i] - 14 - start));
        goal += (lengths[i] - previous) * amount;
        previous = lengths[i];
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function measure() {
      const bounds = drawing.getBoundingClientRect();
      const dots = rows.map(row => row.querySelector("h3 i")!.getBoundingClientRect());
      const x = dots[0].left + dots[0].width / 2 - bounds.left;
      stops = dots.map(dot => dot.top + dot.height / 2 - bounds.top);
      const y = stops[0];
      // On phones the badge sits above the heading, so use a short ink flourish.
      lead = narrow.matches ? 0 : 180;
      badgeX = stage.getBoundingClientRect().left - bounds.left + stage.clientWidth * .55;
      let path = lead ? `M${x} ${y}`
        : `M${x + 100} ${y - 44} Q${x} ${y - 44} ${x} ${y}`;
      lengths = stops.map((end, i) => {
        if (i) {
          const start = stops[i - 1];
          const bend = (i % 2 ? -1 : 1) * (narrow.matches ? 12 : 26);
          path += ` C${x} ${start + 44} ${x + bend} ${(start + end) / 2} ${x} ${end}`;
        }
        ink.setAttribute("d", path);
        return ink.getTotalLength() + lead;
      });
      length = lengths[lengths.length - 1];
      guide.setAttribute("d", path);
      ink.style.strokeDasharray = String(length - lead);
      progress = Math.min(progress, length);
      ink.style.strokeDashoffset = String(length - Math.max(progress, lead));
      update();
    }

    const observer = new ResizeObserver(measure);
    [section, stage, ...rows].forEach(node => observer.observe(node));
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <svg ref={svg} className="journey-path" aria-hidden="true">
      <path strokeDasharray="2 7" opacity=".4" />
      <path />
      <path pathLength="1" strokeDasharray="1" />
      <circle r="5" />
    </svg>
  );
}
