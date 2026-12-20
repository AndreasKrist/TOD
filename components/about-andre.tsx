"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowTopRightIcon, CameraIcon } from "@radix-ui/react-icons";
import { prepareMorph } from "./portrait-morph";
import "./about-andre.css";

const shots = [
  { src: "/portfolio/andre-01.jpg", alt: "Andre with his gown over one shoulder" },
  { src: "/portfolio/andre-02.jpg", alt: "Andre in a blue graduation gown at night" },
  { src: "/portfolio/andre-03.jpg", alt: "Andre adjusting his sunglasses" },
];

const jakarta = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit",
});

function JakartaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(jakarta.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const [hour, minute, second] = time ? time.split(":").map(Number) : [0, 0, 0];
  return (
    <div className="andre-location">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#fafaf8" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M20 2v3" stroke="#222" transform={`rotate(${i * 30} 20 20)`} />
        ))}
        <g stroke="#151518" strokeLinecap="round" strokeWidth="2.4">
          <path d="M20 20V11" transform={`rotate(${hour * 30 + minute / 2} 20 20)`} />
          <path d="M20 20V7" transform={`rotate(${minute * 6} 20 20)`} />
        </g>
        <path d="M20 24V5" stroke="#ef4021" strokeWidth="1.5" transform={`rotate(${second * 6} 20 20)`} />
        <circle cx="20" cy="20" r="2" fill="#ef4021" />
      </svg>
      Jakarta, Indonesia <time>{time.slice(0, 5)} WIB</time>
    </div>
  );
}

// Measure the stationary hit area so a tilted key never chases the pointer.
function aim(key: HTMLButtonElement, pointer?: PointerEvent<HTMLButtonElement>) {
  const box = key.getBoundingClientRect();
  const clamp = (n: number) => Math.max(-1, Math.min(1, n));
  const x = pointer ? clamp((pointer.clientX - box.left) * 2 / box.width - 1) : 0;
  const y = pointer ? clamp((pointer.clientY - box.top - box.height / 2) * 2 / key.firstElementChild!.clientHeight) : 0;
  key.style.setProperty("--press-x", String(x));
  key.style.setProperty("--press-y", String(y));
}

function CameraKey({ onSnap }: { onSnap: () => void }) {
  const cap = useRef<HTMLSpanElement>(null);
  const light = useRef<HTMLElement>(null);

  function press(key: HTMLButtonElement, pointer?: PointerEvent<HTMLButtonElement>) {
    cap.current!.getAnimations({ subtree: true }).forEach(a => a.cancel());
    aim(key, pointer);
    key.dataset.down = "true";
  }

  function release({ currentTarget }: { currentTarget: HTMLButtonElement }) {
    delete currentTarget.dataset.down;
  }

  return (
    <button type="button" className="andre-key" aria-label="Button, show next portrait" title="Show next portrait"
      onPointerDown={event => {
        if (event.isPrimary && event.button === 0) press(event.currentTarget, event);
      }}
      onPointerMove={event => {
        if (event.isPrimary && event.currentTarget.dataset.down) aim(event.currentTarget, event);
      }}
      onPointerUp={release} onPointerLeave={release} onPointerCancel={release} onBlur={release}
      onKeyDown={event => {
        if (!event.repeat && (event.key === " " || event.key === "Enter")) press(event.currentTarget);
      }}
      onKeyUp={release}
      onClick={event => {
        release(event);
        if (event.detail === 0) aim(event.currentTarget);
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          // Include the press in the release animation for taps faster than a paint.
          cap.current!.animate([
            { transform: "var(--pressed)", offset: 0 },
            { transform: "var(--pressed)", offset: .09 },
            { transform: "var(--rebound)", offset: .36 },
            { transform: "translateY(-.1em) scale(.99)", offset: .61 },
            { transform: "translateY(-.23em)", offset: .82 },
            { transform: "translateY(-.18em)" },
          ], { duration: 390, easing: "ease-out" });
          light.current!.animate([
            { transform: "scale(.04)", opacity: .8 },
            { transform: "scale(1)", opacity: 0 },
          ], { duration: 450, easing: "cubic-bezier(.2,.7,.3,1)" });
        }
        onSnap();
      }}>
      <span ref={cap}><CameraIcon /> button<i ref={light} aria-hidden="true" /></span>
    </button>
  );
}

export default function AboutAndre() {
  const stage = useRef<HTMLDivElement>(null);
  const morph = useRef<ReturnType<typeof prepareMorph>>(undefined);
  const [frame, setFrame] = useState(2);
  const [manual, setManual] = useState(false);

  // Follow the first scroll into the portrait until the visitor chooses a shot.
  useEffect(() => {
    if (manual || !stage.current || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!motion.matches || !entry.isIntersecting) return;
      const ratio = entry.intersectionRatio;
      setFrame(ratio < .27 ? 0 : ratio < .55 ? 1 : 2);
      if (ratio >= .55) observer.disconnect();
    }, { threshold: [0, .27, .55] });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [manual]);

  useEffect(() => {
    const target = stage.current!;
    if (!("IntersectionObserver" in window)) return;
    let mounted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Promise.all(Array.from(target.querySelectorAll("img"), photo => photo.decode()))
        .then(() => { if (mounted) morph.current = prepareMorph(target); })
        .catch(() => { /* The static photos still work if decoding fails. */ });
    }, { rootMargin: "380px" });
    observer.observe(target);
    return () => {
      mounted = false;
      observer.disconnect();
      morph.current?.dispose();
      morph.current = undefined;
    };
  }, []);

  function select(index: number) {
    setManual(true);
    if (stage.current) stage.current.dataset.fallback = String(!morph.current);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) morph.current?.play(frame, index);
    setFrame(index);
  }

  return (
    <section id="about" className="pf-about" aria-labelledby="andre-heading">
      <div className="andre-stage" ref={stage}>
        {shots.map(({ src, alt }, i) => (
          <Image key={src} src={src} alt={alt} width={1773} height={997} unoptimized
            className="andre-shot" aria-hidden={i !== frame} />
        ))}
        <canvas hidden aria-hidden="true" />
      </div>
      <div className="andre-copy" data-portfolio-reveal>
        <JakartaClock />
        <h2 id="andre-heading">I’m <em>Andre<svg aria-hidden="true" viewBox="0 0 400 38" preserveAspectRatio="none">
          <path pathLength="1" d="M5 32Q138 -1 370 8C433 11 287 7 128 32" />
        </svg></em>.</h2>
        <p>
          I design and build software for web and mobile. I’ll happily spend an afternoon getting the feel of one{" "}
          <CameraKey onSnap={() => select((frame + 1) % shots.length)} />{" "}just right.
        </p>
        <p>I also write about faith, philosophy and the occasional line of code.</p>
        <Link className="pf-text-link" href="/TOD">Read Thoughts Of the Day <ArrowTopRightIcon /></Link>
      </div>
      <div className="andre-frames" role="group" aria-label="Choose a portrait">
        {shots.map(({ src, alt }, i) => (
          <button key={src} aria-label={alt} aria-pressed={i === frame} onClick={() => select(i)}>
            <Image src={src} alt="" width={1773} height={997} unoptimized />
          </button>
        ))}
      </div>
    </section>
  );
}
