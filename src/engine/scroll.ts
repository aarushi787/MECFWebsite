// Smooth scroll on ONE clock: Lenis is driven by gsap.ticker, ScrollTrigger reads Lenis.
// Reduced motion -> native scroll, no Lenis. Every scroll-driven component in this project
// reads scroll through ScrollTrigger (registered here), never its own scroll listener.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let booted = false;

export function initScroll() {
  if (booted) return;
  booted = true;
  if (prefersReducedMotion()) return;

  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** `offset` (px, negative = stop above the target) only applies to Lenis; native scrolling uses CSS scroll-margin. */
export const scrollToTarget = (target: string | HTMLElement | number, offset = 0) => {
  if (lenis) {
    lenis.scrollTo(target, { offset, duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

export const resetScroll = () => scrollToTarget(0);

/** Route changes start at the top at once: no glide, so the incoming page never appears mid-scroll. */
export const resetScrollInstant = () => {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
};

/** Fired on window with the target id once a jump target exists, so collapsed rows can open first. */
export const JUMP_EVENT = 'mecf:jump';

const JUMP_POLL_MS = 100;
const JUMP_MAX_TRIES = 40;
/** Lenis clamps to the page height it last measured, so let the new page lay out first. */
const JUMP_SETTLE_MS = 450;

/** After a route change, waits for the element to mount, then scrolls to it, clear of the sticky header. */
export function jumpWhenReady(id: string): void {
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    const found = document.getElementById(id) !== null;
    if (!found && tries < JUMP_MAX_TRIES) return;
    window.clearInterval(timer);
    if (!found) return;
    window.dispatchEvent(new CustomEvent(JUMP_EVENT, { detail: id }));
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const clearance =
        parseFloat(getComputedStyle(el).scrollMarginTop) +
        parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      scrollToTarget(el, -(Number.isFinite(clearance) ? clearance : 0));
    }, JUMP_SETTLE_MS);
  }, JUMP_POLL_MS);
}
export const refreshScroll = () => ScrollTrigger.refresh();

export { ScrollTrigger };
export { gsap };
