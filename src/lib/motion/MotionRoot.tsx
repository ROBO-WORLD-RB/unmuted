"use client";

import { useEffect } from "react";

/**
 * Adds `html.motion` only when the visitor allows motion. CSS hides [data-reveal] elements
 * solely under that class, so content stays visible with reduced motion or without JS.
 */
export default function MotionRoot() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const sync = () => root.classList.toggle("motion", !mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      root.classList.remove("motion");
    };
  }, []);
  return null;
}
