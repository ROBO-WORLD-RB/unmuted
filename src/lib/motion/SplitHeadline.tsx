"use client";

import { animate, onScroll, splitText, stagger } from "animejs";
import { useEffect, useRef, type ElementType } from "react";
import { DURATION, EASE, REVEAL_ENTER } from "./tokens";

interface SplitHeadlineProps {
  text: string;
  as?: ElementType;
  className?: string;
}

/** Word-masked headline that rises on scroll. Plain text is always present for SEO and no-motion users. */
export default function SplitHeadline({ text, as: Tag = "h2", className }: SplitHeadlineProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const split = splitText(el, { words: { wrap: "clip" }, chars: false });
    const anim = animate(split.words, {
      id: "Headline words",
      y: { from: "110%", to: "0%" },
      duration: DURATION.slow,
      delay: stagger(70),
      ease: EASE.out,
      autoplay: onScroll({ target: el, enter: REVEAL_ENTER, sync: "play none", repeat: false }),
    });
    return () => {
      anim.revert();
      split.revert();
    };
  }, [text]);

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}
