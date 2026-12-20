"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowTopRightIcon, GitHubLogoIcon, LinkedInLogoIcon, LoopIcon } from "@radix-ui/react-icons";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import JourneyPath from "./journey-path";
import "./journey.css";

type Entry = {
  place: string;
  role: string;
  dates?: string;
  note?: string;
  links?: { label: string; href: string }[];
};

const entries: Entry[] = [
  {
    place: "ITEL", role: "Software Developer Executive", dates: "Feb 2026 – Present",
    note: "I work on ITEL’s website and mobile app, from the way people find a course to how they check their schedule.",
    links: [
      { label: "Website", href: "/portofolio/work/itel-web" },
      { label: "Mobile app", href: "/portofolio/work/itel-app" },
    ],
  },
  {
    place: "ITEL", role: "Web Developer Intern", dates: "Feb 2025 – Feb 2026",
    note: "I maintained CMS sites, built pages in Next.js and worked on mobile learning with Flutter and Moodle.",
  },
  { place: "BINUS University", role: "Computer Science" },
  { place: "Research", role: "Augmented reality and cultural heritage", note: "In a study with 33 participants, we used Adobe Aero to let people explore a painting through an interactive AR layer." },
  { place: "Teach For Indonesia", role: "Volunteer", dates: "Nov 2024", note: "I helped sort plastic bottles for recycling at the Tzu Chi center." },
  { place: "BINUS Finance Club", role: "Creative Designer", dates: "2023", note: "I made posters, banners and backgrounds for the club." },
  { place: "BINUS Finance Club", role: "Activist", dates: "2022 – 2023" },
  { place: "SMA Kolese Gonzaga", role: "High school", note: "I joined the Gonzaga Computer Club, helped with the festival’s Valorant committee and took part in School Ministry." },
  {
    place: "Gonzaga Festival", role: "Web Developer", dates: "Aug – Oct 2019",
    note: "I worked on the school festival website using HTML and CSS.",
  },
];

function Pass() {
  const cord = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; angle: number; moved: boolean } | null>(null);
  const [back, setBack] = useState(false);

  function swing(angle: number) {
    const node = cord.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.getAnimations().forEach(animation => animation.cancel());
    node.animate([angle, -angle * .54, angle * .25, -angle * .11, 0].map(offset => ({
      transform: `rotate(${offset - 5}deg)`, easing: "ease-in-out",
    })), { duration: 1480 });
  }

  useEffect(() => {
    const node = cord.current!;
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.intersectionRatio >= .3;
      node.toggleAttribute("data-visible", visible);
      if (visible && !drag.current) swing(13);
    }, { threshold: .3 });
    observer.observe(node.querySelector(".pass-holder")!);
    return () => observer.disconnect();
  }, []);

  function start(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { start: e.clientX, angle: 0, moved: false };
  }

  function move(e: PointerEvent<HTMLButtonElement>) {
    const pointer = drag.current;
    if (!pointer || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = pointer.start - e.clientX;
    if (!pointer.moved && Math.abs(dx) < 5) return;
    pointer.moved = true;
    const node = cord.current!;
    node.getAnimations().forEach(animation => animation.cancel());
    pointer.angle = Math.max(-11, Math.min(17, dx * 72 / node.offsetHeight));
    node.style.transform = `rotate(${pointer.angle - 5}deg)`;
  }

  function end() {
    if (!drag.current) return;
    cord.current!.style.removeProperty("transform");
    if (drag.current.moved) swing(drag.current.angle);
  }

  return (
    <div className="pass-stage">
      <div className="pass-cord" ref={cord}>
        <div className="pass-strap" aria-hidden="true"><span>A/　 A/　 A/　 A/　 A/　 A/　 A/　 A/</span></div>
        <div className="pass-holder" data-back={back}>
          <button type="button" className="pass-card" aria-label={back ? "Show Andreas Mardohar Kristianto’s badge" : "Flip Andreas Mardohar Kristianto’s badge for profile links"}
            aria-pressed={back} onPointerDown={start} onPointerMove={move} onPointerUp={end}
            onPointerCancel={() => { end(); drag.current = null; }}
            onClick={e => {
              if (!drag.current?.moved || !e.detail) {
                setBack(!back);
                swing(back ? 5 : -5);
              }
              drag.current = null;
            }}>
            <span className="pass-front" aria-hidden={back}>
              <Image src="/portfolio/andre-formal.jpg" width={472} height={709} sizes="(max-width:760px) 30vw, 160px" alt="Andre in a suit and tie" draggable={false} />
              <span className="pass-print">
                <b>A<sup>/</sup></b>
                <strong>Andreas<br />Mardohar<br />Kristianto</strong>
                <span>Software Designer</span>
              </span>
              <span className="pass-strip">Jakarta, ID <span>Flip <LoopIcon /></span></span>
            </span>
            <span className="pass-back" aria-hidden={!back}>
              <span>Andreas Mardohar Kristianto</span>
              <span className="pass-return">Flip back <LoopIcon /></span>
            </span>
          </button>
          <div className="pass-social" aria-hidden={!back}>
            <a href="https://github.com/AndreasKrist" tabIndex={back ? 0 : -1}><GitHubLogoIcon /> @AndreasKrist <ArrowTopRightIcon /></a>
            <a href="https://www.linkedin.com/in/andreas-mardohar-kristianto-34951a230/" tabIndex={back ? 0 : -1}><LinkedInLogoIcon /> LinkedIn <ArrowTopRightIcon /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="journey" aria-labelledby="journey-heading">
      <JourneyPath />
      <Pass />
      <div className="journey-copy">
        <h2 id="journey-heading">My <em>journey.</em></h2>
        <ol className="journey-stories">
          {entries.map(({ role, place, dates, note, links }) => (
            <li key={place + role}>
              <div><h3><i aria-hidden="true" />{place}</h3>{dates && <span>{dates}</span>}</div>
              <strong>{role}</strong>
              {note && <p>{note}</p>}
              {links?.map(({ label, href }) => <Link key={href} href={href}>{label} <ArrowTopRightIcon /></Link>)}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
