// Shared timing, easing, and spring constants for Motion & GSAP
// Ensures consistent cinematic feel across all components without library conflicts.

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.4,
  base: 0.75,
  slow: 1.1,
  cinematic: 1.35,
} as const;

export const MOTION_STAGGER = {
  tight: 0.05,
  base: 0.08,
  relaxed: 0.12,
} as const;

export const MOTION_SPRING = {
  cursorDot: { stiffness: 900, damping: 45, mass: 0.25 },
  cursorRing: { stiffness: 260, damping: 28, mass: 0.6 },
  magnetic: { stiffness: 240, damping: 20, mass: 0.45 },
  preview: { stiffness: 220, damping: 26, mass: 0.5 },
  layout: { type: "spring" as const, stiffness: 320, damping: 32 },
} as const;

export const GSAP_EASE = {
  out: "power3.out",
  expo: "expo.out",
  inOut: "power3.inOut",
} as const;

export const GSAP_DURATION = {
  reveal: 1.0,
  hero: 1.25,
  line: 1.1,
  bgTransition: 0.8,
} as const;

export const GSAP_STAGGER = {
  lines: 0.08,
  words: 0.05,
  cards: 0.1,
} as const;
