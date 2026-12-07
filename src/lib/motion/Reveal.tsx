"use client";

import { animate, onScroll, stagger } from "animejs";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { DURATION, EASE, REVEAL_ENTER, STAGGER_MS } from "./tokens";

type Variant = "rise" | "fade" | "mask";

interface RevealProps {
  children: ReactNode;
  variant?: Variant;
  as?: ElementType;
  className?: string;
  /** CSS selector of descendants to stagger instead of animating the wrapper. */
  items?: string;
  delay?: number;
}

const isMotionOn = () => document.documentElement.classList.contains("motion");

/** Scroll-triggered entrance. One literal id per variant; targets differ per instance. */
export default function Reveal({ children, variant = "rise", as: Tag = "div", className, items, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !isMotionOn()) return;
    const targets = items ? Array.from(root.querySelectorAll<HTMLElement>(items)) : [root];
    if (items) targets.forEach((t) => t.setAttribute("data-reveal", variant));
    else root.setAttribute("data-reveal", variant);
    const trigger = { target: root, enter: REVEAL_ENTER, sync: "play none", repeat: false } as const;

    const anim =
      variant === "mask"
        ? animate(targets, {
            id: "Reveal mask",
            clipPath: { from: "inset(0 0 100% 0)", to: "inset(0 0 0% 0)" },
            y: { from: 24, to: 0 },
            duration: DURATION.slow,
            delay: items ? stagger(STAGGER_MS) : delay,
            ease: EASE.out,
            autoplay: onScroll(trigger),
          })
        : variant === "fade"
          ? animate(targets, {
              id: "Reveal fade",
              opacity: { from: 0, to: 1 },
              duration: DURATION.base,
              delay: items ? stagger(STAGGER_MS) : delay,
              ease: EASE.soft,
              autoplay: onScroll(trigger),
            })
          : animate(targets, {
              id: "Reveal rise",
              opacity: { from: 0, to: 1 },
              y: { from: 36, to: 0 },
              duration: DURATION.base,
              delay: items ? stagger(STAGGER_MS) : delay,
              ease: EASE.out,
              autoplay: onScroll(trigger),
            });

    return () => {
      anim.revert();
    };
  }, [variant, items, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
