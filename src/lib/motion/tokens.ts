/** Motion system tokens. Keep every duration/ease here so the whole site shares one rhythm. */
export const DURATION = {
  fast: 300,
  base: 700,
  slow: 1100,
  hero: 1400,
} as const;

export const EASE = {
  out: "out(4)",
  inOut: "inOut(3)",
  soft: "out(2.5)",
} as const;

export const STAGGER_MS = 90;

export const REVEAL_ENTER = "88% start";
