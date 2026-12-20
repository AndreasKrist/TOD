"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, CheckIcon, Cross1Icon, LetterSpacingIcon, LoopIcon, PlayIcon, ResetIcon, ShuffleIcon } from "@radix-ui/react-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProjectReel, useReel, type ReelProject } from "./project-reel";
import "./design-desk.css";

const inks = [
  { name: "Cobalt", value: "#254aff" },
  { name: "Vermilion", value: "#ce391d" },
  { name: "Pine", value: "#007754" },
  { name: "Violet", value: "#7440cf" },
  { name: "Graphite", value: "#282729" },
];
const fonts = ["Newsreader", "Geist", "Newsreader Roman"];
const minSpacing = -8;
const maxSpacing = 5;
const titleMoveStart = 0.16;
const initial = { color: 0, face: 0, tracking: -4 };

function useWordPosition() {
  // Keep pointer movement separate from GSAP's rotation on the word itself.
  const layer = useRef<HTMLSpanElement>(null);
  const offset = useRef({ x: 0, y: 0 });
  const grip = useRef<{ word: HTMLElement; id: number; x: number; y: number } | null>(null);
  const bounds = useRef({ x: 0, top: 0, bottom: 0 });

  const place = useCallback((left: number, top: number) => {
    const limit = bounds.current;
    const x = gsap.utils.clamp(-limit.x, limit.x, left);
    const y = gsap.utils.clamp(limit.top, limit.bottom, top);
    offset.current = { x, y };
    layer.current!.style.translate = x || y ? `${x}px ${y}px` : "";
  }, []);

  const measure = useCallback(() => {
    const movable = layer.current!;
    if (movable.hasAttribute("data-composing")) return;
    const area = movable.closest(".desk-canvas")!.getBoundingClientRect();
    const box = movable.querySelector(".desk-word")!.getBoundingClientRect();
    const { x, y } = offset.current;
    bounds.current = {
      x: Math.max(0, (area.width - box.width) / 2 - 14),
      top: Math.min(0, area.top + 14 - box.top + y),
      bottom: Math.max(0, area.bottom - 14 - box.bottom + y),
    };
    place(x, y);
  }, [place]);

  useEffect(() => {
    // Font, tracking and viewport changes can move the handles outside the canvas.
    const observer = new ResizeObserver(measure);
    observer.observe(layer.current!.closest(".desk-canvas")!);
    observer.observe(layer.current!.querySelector(".desk-word")!);
    return () => observer.disconnect();
  }, [measure]);

  function start(event: PointerEvent<HTMLSpanElement>) {
    const word = event.currentTarget;
    if (!event.isPrimary || event.button !== 0 || event.target !== word) return;
    measure();
    word.setPointerCapture(event.pointerId);
    grip.current = { word, id: event.pointerId, x: event.clientX - offset.current.x, y: event.clientY - offset.current.y };
  }

  function move(event: PointerEvent<HTMLSpanElement>) {
    const start = grip.current;
    if (start?.id !== event.pointerId || !start.word.hasPointerCapture(event.pointerId)) return;
    place(event.clientX - start.x, event.clientY - start.y);
  }

  const release = useCallback(() => {
    const held = grip.current;
    grip.current = null;
    if (held?.word.hasPointerCapture(held.id)) held.word.releasePointerCapture(held.id);
  }, []);

  const compose = useCallback((progress: number, reduced: boolean) => {
    const movable = layer.current!;
    movable.toggleAttribute("data-composing", progress > 0);
    if (progress > 0 && grip.current) release();
    const { x, y } = offset.current;
    if (!x && !y) return;
    // Rejoin before the title moves and the white impression is revealed.
    const remaining = reduced && progress > 0 ? 0 : Math.max(0, 1 - progress / titleMoveStart) ** 3;
    movable.style.translate = remaining ? `${x * remaining}px ${y * remaining}px` : "";
    if (!remaining) offset.current = { x: 0, y: 0 };
  }, [release]);

  function reset() {
    release();
    place(0, 0);
  }

  return { layer, compose, reset, start, move, release };
}

function useComposition(compose: (progress: number, reduced: boolean) => void) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const desk = root.current!;
    const join = desk.querySelector<HTMLElement>(".desk-join")!;
    const paper = desk.querySelector<HTMLElement>(".desk-paper")!;
    const headline = desk.querySelector<HTMLElement>(".desk-title")!;
    const compact = () => paper.offsetHeight > paper.offsetWidth;
    const placement = {
      x: () => compact() ? 0 : -paper.offsetWidth * 0.19,
      y: () => compact() ? -paper.offsetHeight * 0.225 : 0,
      scale: () => paper.offsetWidth * (compact() ? 0.765 : 0.475) / headline.offsetWidth,
    };
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" }, context => {
      const reduced = context.conditions!.reduced;
      const timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onUpdate() { compose(this.progress(), reduced); },
        scrollTrigger: {
          trigger: desk, start: "top top",
          end: () => "+=" + join.offsetTop,
          scrub: reduced ? true : 0.4,
          invalidateOnRefresh: true,
        },
      });

      if (reduced) {
        timeline.set(".desk-tools, .desk-outline, .desk-pointer, .desk-prompt", { autoAlpha: 0 }, 0.5)
          .set(".desk-paper, .desk-actions", { autoAlpha: 1 }, 0.5)
          .set(".desk-word", { rotation: 0 }, 0.5)
          .set(".desk-title", placement, 0.5)
          .to({}, { duration: 1 }, 0);
        return;
      }

      // A clipped white impression follows the same path as the editable text.
      // The letters invert precisely where the edge of the paper passes over them.
      timeline.to(".desk-prompt", { autoAlpha: 0, y: 16, duration: 0.14 }, 0)
        .to(".desk-tool", { xPercent: i => i % 2 ? 75 : -75, yPercent: i => i < 2 ? -50 : 55,
          rotation: i => i % 2 ? 12 : -12, scale: 0.82, autoAlpha: 0, stagger: 0.035, duration: 0.32 }, 0)
        .to(".desk-word", { rotation: 0, duration: 0.29 }, 0.04)
        .to(".desk-pointer", { x: () => paper.offsetWidth * 0.08, y: () => -paper.offsetHeight * 0.25, duration: 0.33 }, 0.05)
        .to(".desk-guides", { opacity: 1, duration: 0.18 }, 0.06)
        .set(".desk-paper", { autoAlpha: 1 }, 0.26)
        .fromTo(".desk-paper", { clipPath: "inset(50% 0%)" }, { clipPath: "inset(0% 0%)", duration: 0.38 }, 0.26)
        .to(".desk-title", { ...placement, duration: 0.54 }, titleMoveStart)
        .to(".desk-outline, .desk-pointer", { autoAlpha: 0, duration: 0.13 }, 0.28)
        .fromTo(".desk-photo", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.32 }, 0.48)
        .fromTo(".desk-photo img", { scale: 1.18 }, { scale: 1, duration: 0.44 }, 0.43)
        .fromTo(".desk-byline, .desk-location", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.17, stagger: 0.05 }, 0.63)
        .to(".desk-guides", { opacity: 0, duration: 0.15 }, 0.67)
        .to(".desk-actions", { autoAlpha: 1, duration: 0.13 }, 0.77)
        .to({}, { duration: 0.1 }, 0.9);
    }, desk);

    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
    return () => {
      mounted = false;
      media.revert();
    };
  }, [compose]);
  return root;
}

export default function DesignDesk({ children, projects }: { children: React.ReactNode; projects: ReelProject[] }) {
  const position = useWordPosition();
  const root = useComposition(position.compose);
  const reel = useReel(root);
  const menu = useRef<HTMLDialogElement>(null);
  const drag = useRef({ x: 0, tracking: 0, direction: 1, pixels: 1 });
  const [design, setDesign] = useState(initial);
  const { color, face, tracking } = design;
  const ink = inks[color];
  const css = { "--tone": ink.value, "--spacing": tracking / 100 + "em" } as CSSProperties;

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (menu.current?.open) menu.current.close();
        else menu.current?.showModal();
      }
    };
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function jump(toEnd: boolean) {
    const desk = root.current!;
    const offset = toEnd ? desk.querySelector<HTMLElement>(".desk-join")!.offsetTop : 0;
    window.scrollTo({ top: window.scrollY + desk.getBoundingClientRect().top + offset });
  }

  function shuffle() {
    setDesign({ color: (color + 1 + Math.floor(Math.random() * (inks.length - 1))) % inks.length,
      face: (face + 1) % fonts.length, tracking: Math.floor(Math.random() * 9) - 5 });
  }

  return (
    <main id="content" style={css} data-type={face}>
      <section className="design-desk" ref={root} aria-label="Interactive typography studio">
        <span className="pf-start" aria-hidden="true" />
        <span className="desk-join" aria-hidden="true" />
        <div className="desk-runway">
          <div className="desk-stage">
            <div className="desk-canvas">
              <div className="desk-paper">
                <div className="desk-stock" />
                <div className="desk-title" aria-hidden="true">Software{" "}<span className="desk-word" data-face={face}>Designer</span></div>
                <div className="desk-photo">
                  <Image alt="Andre in profile" src="/andre2.jpg" sizes="(max-width: 760px) 92vw, 40vw" fill priority />
                </div>
                <span className="desk-byline">Andreas Mardohar Kristianto</span>
                <span className="desk-location">Web &amp; mobile <i /> Jakarta, Indonesia</span>
              </div>
              <div className="desk-guides" aria-hidden="true" />
              <h1 className="desk-title">
                Software{" "}
                <span className="desk-position" ref={position.layer}>
                  <span className="desk-word" data-face={face}
                    onPointerDown={position.start} onPointerMove={position.move}
                    onLostPointerCapture={position.release}>
                    Designer
                    <span className="desk-outline" aria-hidden="true">
                      {[0, 1, 2, 3].map(corner => (
                        <i key={corner}
                          onPointerDown={event => {
                            if (!event.isPrimary || event.button !== 0) return;
                            event.currentTarget.setPointerCapture(event.pointerId);
                            // The word expands evenly from the center, half a letter spacing per side.
                            const em = parseFloat(getComputedStyle(event.currentTarget).fontSize);
                            drag.current = { x: event.clientX, tracking, direction: corner % 2 ? 1 : -1, pixels: em * .04 };
                          }}
                          onPointerMove={event => {
                            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                            const start = drag.current;
                            const change = Math.round(start.direction * (event.clientX - start.x) / start.pixels);
                            setDesign(current => ({ ...current, tracking: Math.max(minSpacing, Math.min(maxSpacing, start.tracking + change)) }));
                          }}
                        />
                      ))}
                    </span>
                    <span className="desk-pointer" aria-hidden="true"><i /><b>Andre</b></span>
                  </span>
                </span>
              </h1>
              <div className="desk-tools">
                <div className="desk-tool desk-keys">
                  <button aria-label="Open quick actions" title="Quick actions (Ctrl or ⌘ + K)" aria-keyshortcuts="Meta+k Control+k" onClick={() => menu.current?.showModal()}>
                    <kbd>⌘</kbd><kbd>K</kbd>
                  </button>
                </div>
                <div className="desk-tool desk-type">
                  <button onClick={() => setDesign({ ...design, face: (face + 1) % fonts.length })}
                    aria-label={"Switch typeface, currently " + fonts[face]}>
                    <strong key={face} data-face={face}>Aa</strong>
                    <span>{face === 2 ? "Roman" : fonts[face]} <LoopIcon /></span>
                  </button>
                </div>
                <div className="desk-tool desk-fan" role="group" aria-label="Ink color">
                  {inks.map((item, i) => (
                    <button key={item.name} style={{ "--sample": item.value } as CSSProperties}
                      aria-label={item.name} aria-pressed={color === i}
                      onClick={() => setDesign({ ...design, color: i })}>
                      {color === i && <CheckIcon />}
                    </button>
                  ))}
                  <i aria-hidden="true" />
                </div>
                <div className="desk-tool desk-track">
                  <label>
                    <span><LetterSpacingIcon />Spacing <output>{tracking > 0 ? "+" : ""}{tracking}%</output></span>
                    <input type="range" min={minSpacing} max={maxSpacing} value={tracking} aria-label="Designer letter spacing"
                      onChange={event => setDesign({ ...design, tracking: Number(event.target.value) })} />
                  </label>
                </div>
              </div>
              <div className="desk-bottom">
                <button className="desk-prompt" onClick={() => jump(true)}>
                  <span><ArrowDownIcon /></span> Scroll to compose
                </button>
                <div className="desk-actions">
                  <button onClick={() => jump(false)}><ArrowUpIcon /> Edit</button>
                  <button className="reel-play" onClick={reel.play}><PlayIcon /> Play reel</button>
                  <a href="#work">Work <ArrowDownIcon /></a>
                </div>
              </div>
            </div>
            <ProjectReel projects={projects} controls={reel} />
          </div>
        </div>
        <dialog ref={menu} aria-label="Quick actions" className="desk-menu"
          onClick={e => { if (e.target === menu.current || (e.target as Element).closest("button, a")) menu.current?.close(); }}>
          <div>
            <header>Quick actions <button aria-label="Close"><Cross1Icon /></button></header>
            <button onClick={() => { shuffle(); jump(false); }}><ShuffleIcon /> Shuffle style</button>
            <button onClick={() => { position.reset(); setDesign(initial); jump(false); }}><ResetIcon /> Reset style</button>
            <button onClick={() => jump(true)}><ArrowRightIcon /> Preview composition</button>
            <a href="#work"><ArrowDownIcon /> Selected work</a>
            <a href="#journey"><ArrowDownIcon /> My journey</a>
            <a href="#contact"><ArrowDownIcon /> Get in touch</a>
          </div>
        </dialog>
      </section>
      {children}
    </main>
  );
}
