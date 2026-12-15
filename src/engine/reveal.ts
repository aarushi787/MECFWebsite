// Shared scroll-reveal primitive for editorial homepage sections. Every caller gets the same
// easing/timing vocabulary and the same ScrollTrigger cleanup story, so no component invents its
// own IntersectionObserver or leaks a trigger on unmount.
import { gsap, ScrollTrigger } from './scroll';
import { prefersReducedMotion } from './env';

interface RevealOptions {
  y?: number;
  stagger?: number;
  duration?: number;
  start?: string;
}

/**
 * Fades + lifts every element matching `selector` inside `scope` once it scrolls into view.
 * Returns a cleanup function — call it from a useEffect return so the ScrollTrigger (and its
 * scroll listener) is torn down when the section unmounts.
 */
export function revealOnScroll(
  scope: HTMLElement,
  selector: string,
  { y = 28, stagger = 0.08, duration = 0.7, start = 'top 85%' }: RevealOptions = {},
): () => void {
  const targets = scope.querySelectorAll<HTMLElement>(selector);
  if (!targets.length) return () => {};

  if (prefersReducedMotion()) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return () => {};
  }

  const ctx = gsap.context(() => {
    gsap.set(targets, { opacity: 0, y });
    gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: 'power3.out',
      scrollTrigger: { trigger: scope, start, once: true },
    });
  }, scope);

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };
