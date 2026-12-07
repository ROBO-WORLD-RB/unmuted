"use client";

import { animate, createTimeline, onScroll, stagger } from "animejs";
import { useEffect, useRef, type ReactNode } from "react";
import { DURATION, EASE } from "@/lib/motion/tokens";

const pick = (root: HTMLElement, name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-hero="${name}"]`));

/** Wraps the hero: entrance timeline, scroll parallax on the mic, pointer parallax (fine pointers only). */
export default function HeroMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !document.documentElement.classList.contains("motion")) return;

    const intro = createTimeline({ id: "Hero intro", autoplay: false });
    intro.add(pick(root, "kicker"), { id: "Kicker fade", opacity: { from: 0, to: 1 }, y: { from: 14, to: 0 }, duration: DURATION.base, ease: EASE.out }, 0);
    intro.label("Title in", 150);
    intro.add(pick(root, "line"), { id: "Title lines rise", opacity: { from: 0, to: 1 }, y: { from: 90, to: 0 }, duration: DURATION.hero, ease: EASE.out, delay: stagger(140) }, "Title in");
    intro.add(pick(root, "mic"), { id: "Mic reveal", opacity: { from: 0, to: 1 }, y: { from: 60, to: 0 }, scale: { from: 0.94, to: 1 }, duration: DURATION.hero, ease: EASE.out }, 300);
    intro.label("Details in", 1000);
    intro.add(pick(root, "declaration"), { id: "Declaration fade", opacity: { from: 0, to: 1 }, y: { from: 20, to: 0 }, duration: DURATION.base, ease: EASE.out }, "Details in");
    intro.add(pick(root, "meta"), { id: "Meta fade", opacity: { from: 0, to: 1 }, y: { from: 20, to: 0 }, duration: DURATION.base, ease: EASE.out }, "Details in+=120");
    intro.add(pick(root, "cta"), { id: "Actions fade", opacity: { from: 0, to: 1 }, y: { from: 20, to: 0 }, duration: DURATION.base, ease: EASE.out }, "Details in+=240");
    intro.add(pick(root, "scroll"), { id: "Scroll cue fade", opacity: { from: 0, to: 1 }, duration: DURATION.base, ease: "linear" }, "Details in+=500");
    intro.init();
    intro.play();

    const scrollMic = animate(pick(root, "scroll-mic"), {
      id: "Mic scroll drift",
      y: { from: 0, to: 120 },
      ease: "linear",
      autoplay: onScroll({ target: root, enter: "start start", leave: "start end", sync: true }),
    });

    let frame = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const layers = fine ? Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]")) : [];
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((el) => {
          const d = Number(el.dataset.parallax);
          el.style.transform = `translate3d(${nx * d}px, ${ny * d}px, 0)`;
        });
      });
    };
    if (layers.length) root.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      root.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
      layers.forEach((el) => (el.style.transform = ""));
      scrollMic.revert();
      intro.revert();
    };
  }, []);

  return (
    <section ref={ref} className={className} aria-labelledby="hero-title">
      {children}
    </section>
  );
}
