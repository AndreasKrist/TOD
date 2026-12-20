"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import { ArrowDownIcon, ArrowTopRightIcon, PauseIcon, PlayIcon } from "@radix-ui/react-icons";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import { prints, renderPrint } from "./project-prints";
import "./project-reel.css";

export type ReelProject = Pick<PortfolioProject, "slug" | "title">;

// The poster holds briefly before the first cut. Leave time for the final iris.
const start = .17;
const finish = .81;
const shot = (finish - start) / prints.length;

export function useReel(root: RefObject<HTMLElement | null>) {
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState(0);
  const trigger = useRef<ScrollTrigger | null>(null);
  const playback = useRef<gsap.core.Tween | null>(null);

  function stop() {
    playback.current?.kill();
    playback.current = null;
    setPlaying(false);
  }

  function seek(index: number) {
    stop();
    const track = trigger.current;
    if (!track) return;
    const progress = start + (index + .5) * shot;
    window.scrollTo({ top: track.start + (track.end - track.start) * progress, behavior: "instant" });
  }

  function play() {
    const track = trigger.current;
    if (!track || playback.current) return;
    setPlaying(true);
    const scroll = { y: window.scrollY };
    playback.current = gsap.to(scroll, {
      y: track.end + 1,
      duration: 3.6 * (1 - track.progress),
      ease: "none",
      onUpdate: () => window.scrollTo({ top: scroll.y, behavior: "instant" }),
      onComplete: stop,
    });
  }

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const desk = root.current!;
    const stage = desk.querySelector<HTMLElement>(".desk-stage")!;
    const reel = stage.querySelector<HTMLElement>(".project-reel")!;
    const canvas = reel.querySelector("canvas")!;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      let current = -1;
      const show = ({ progress }: ScrollTrigger) => {
        const visible = progress > .025 && progress < .998;
        stage.dataset.phase = progress >= .998 ? "work" : progress >= start ? "film" : "poster";
        reel.dataset.visible = String(visible);
        if (!visible) return;

        const opening = gsap.utils.clamp(0, 1, (progress - .025) / (start - .025));
        const edge = (opening * 1.55 - .55) * 100;
        reel.style.clipPath = opening === 1 ? "none" :
          "polygon(0 0," + (edge + 55) + "% 0," + edge + "% 100%,0 100%)";

        const position = gsap.utils.clamp(0, prints.length - .0001, (progress - start) / shot);
        const index = Math.floor(position);
        if (index !== current) {
          current = index;
          setFrame(index);
        }
        const exit = Math.max(0, (progress - finish) / (1 - finish));
        reel.style.setProperty("--played", String(position / prints.length));
        reel.dataset.controls = String(opening > .93 && exit < .1);
        renderPrint(canvas, index, position - index, exit);
      };

      function resize() {
        const scale = Math.min(2, window.devicePixelRatio, 1900 / Math.max(canvas.clientWidth, canvas.clientHeight));
        canvas.width = Math.round(canvas.clientWidth * scale);
        canvas.height = Math.round(canvas.clientHeight * scale);
      }

      const track = ScrollTrigger.create({
        trigger: desk.querySelector(".desk-join"),
        start: "top top", endTrigger: desk, end: "bottom top",
        onUpdate: show,
        onRefresh: self => { resize(); show(self); },
      });
      trigger.current = track;
      resize();
      show(track);
      // Small mobile resizes can change the svh runway without triggering
      // ScrollTrigger's window refresh. Watch the actual layout instead.
      const observer = new ResizeObserver(() => {
        if (Math.abs(track.end - desk.offsetHeight) > 1) ScrollTrigger.refresh();
      });
      observer.observe(desk);
      return () => {
        observer.disconnect();
        trigger.current = null;
        stop();
        delete stage.dataset.phase;
        delete reel.dataset.visible;
      };
    });

    return () => media.revert();
  }, [root]);

  useEffect(() => {
    if (!playing) return;
    const interrupt = (event: Event) => {
      if (event.type === "pointerdown" && event.target instanceof Element && event.target.closest(".reel-transport")) return;
      if (event instanceof KeyboardEvent && (event.key === "Enter" || event.key === " ") &&
        event.target instanceof Element && event.target.closest(".reel-transport button")) return;
      stop();
    };
    const events = ["wheel", "touchmove", "pointerdown", "keydown", "resize", "pagehide"];
    events.forEach(name => window.addEventListener(name, interrupt, { passive: true }));
    return () => events.forEach(name => window.removeEventListener(name, interrupt));
  }, [playing]);

  return { frame, play, playing, stop, seek };
}

export function ProjectReel({ projects, controls }: { projects: ReelProject[]; controls: ReturnType<typeof useReel> }) {
  const { frame, playing, play, stop, seek } = controls;
  const scenes = prints.map(({ slug }) => projects.find(project => project.slug === slug)
    ?? { slug, title: slug.replaceAll("-", " ").toUpperCase() });
  const project = scenes[frame];

  return (
    <div className="project-reel" role="group" aria-label="Selected work showreel" data-dark={prints[frame].dark}>
      <canvas aria-hidden="true" />
      <div className="reel-caption">
        <Link href={"/portofolio/work/" + project.slug} prefetch={false} onClick={stop}>
          {project.title} <ArrowTopRightIcon />
        </Link>
        <div className="reel-transport">
          <button aria-label={playing ? "Pause reel" : "Play reel"} onClick={playing ? stop : play}>
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <div className="reel-seek">
            {scenes.map((scene, i) => (
              <button key={scene.slug} aria-label={"Show " + scene.title} aria-current={frame === i ? "step" : undefined}
                title={scene.title} onClick={() => seek(i)} />
            ))}
          </div>
        </div>
        <a href="#work" onClick={stop}>Work <ArrowDownIcon /></a>
      </div>
    </div>
  );
}
