/**
 * Shared motion tokens. One easing curve and one set of durations for the whole site,
 * so every animation reads as the same instrument. Only transform, opacity and SVG
 * pathLength are animated; no springs, no scroll-jacking.
 */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** Route cross-fade and small state changes. */
  fast: 0.15,
  base: 0.45,
  /** Trace drawing and count-ups. */
  slow: 0.9,
} as const;

/** Scroll-triggered animations play once, as soon as any part is on screen. */
export const VIEWPORT = { once: true, amount: 'some' } as const;

export const FADE = { duration: DURATION.fast, ease: EASE } as const;
export const LAYOUT = { duration: DURATION.base, ease: EASE } as const;
