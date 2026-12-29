// Scroll-reveal primitives built on the shared GSAP/ScrollTrigger clock in
// scroll.ts. Reduced motion -> elements render at their natural state, no
// animation registered at all (never hidden-then-shown).
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from './scroll';
import { ease, prefersReducedMotion } from './env';
import { REVEAL } from '../motion/tokens';

interface RevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

// Belt-and-suspenders: ScrollTrigger tracks scroll position, so if an
// element becomes visible through some path other than a real scroll event
// (e.g. a tool that resizes the viewport to full-page height after mount),
// its "once" onEnter can simply never fire and the element stays stuck at
// autoAlpha:0 forever. IntersectionObserver re-evaluates on any layout or
// viewport change, so it catches that case; a short grace period after it
// reports true lets the normal GSAP-animated reveal win first when both fire.
const FAILSAFE_GRACE_MS = 400;

function scheduleFailsafe(trigger: Element, targets: Element | Element[] | NodeListOf<Element>) {
  if (typeof IntersectionObserver === 'undefined') return () => {};

  const firstTarget: Element | undefined = Array.isArray(targets)
    ? targets[0]
    : targets instanceof NodeList
      ? targets[0]
      : targets;

  let graceTimer = 0;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      graceTimer = window.setTimeout(() => {
        if (firstTarget && window.getComputedStyle(firstTarget).opacity === '0') {
          gsap.set(targets, { clearProps: 'opacity,visibility,transform' });
        }
      }, FAILSAFE_GRACE_MS);
    },
    { threshold: 0 }
  );
  observer.observe(trigger);

  return () => {
    observer.disconnect();
    window.clearTimeout(graceTimer);
  };
}

export function useReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const { y = REVEAL.y, duration = REVEAL.duration, delay = 0, start = 'top 85%' } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: ease.soft,
          scrollTrigger: { trigger: el, start, once: true },
        }
      );
    });
    const clearFailsafe = scheduleFailsafe(el, el);
    return () => {
      ctx.revert();
      clearFailsafe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

// Stagger-reveals direct children marked with `itemSelector` (default
// [data-reveal-item]) when the container scrolls into view.
export function useStaggerReveal<T extends HTMLElement>(
  itemSelector = '[data-reveal-item]',
  options: RevealOptions & { stagger?: number } = {}
) {
  const ref = useRef<T | null>(null);
  const { y = 24, duration = 0.6, start = 'top 85%', stagger = 0.08 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const items = el.querySelectorAll(itemSelector);
    if (!items.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          stagger,
          ease: ease.soft,
          scrollTrigger: { trigger: el, start, once: true },
        }
      );
    });
    const clearFailsafe = scheduleFailsafe(el, items);
    return () => {
      ctx.revert();
      clearFailsafe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemSelector]);

  return ref;
}

// Count-up that only starts once its own element scrolls into view, instead
// of racing the page load before anyone has seen it.
export function useCountUpOnView<T extends HTMLElement>(target: number, duration = 1150) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(prefersReducedMotion() ? target : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }

    let raf = 0;
    let started = false;
    const runCountUp = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: runCountUp,
    });

    // Failsafe: if onEnter never fires (see the reveal/stagger primitives
    // above for why that can happen), still land on the real value once the
    // tile is genuinely visible, rather than leaving it stuck at 0 forever.
    let observer: IntersectionObserver | undefined;
    let graceTimer = 0;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          observer?.disconnect();
          graceTimer = window.setTimeout(runCountUp, FAILSAFE_GRACE_MS);
        },
        { threshold: 0 }
      );
      observer.observe(el);
    }

    return () => {
      trigger.kill();
      observer?.disconnect();
      window.clearTimeout(graceTimer);
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return { ref, value };
}

interface RevealOnScrollOptions {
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
  { y = REVEAL.y, stagger = 0.08, duration = REVEAL.duration, start = 'top 85%' }: RevealOnScrollOptions = {},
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
      ease: REVEAL.gsapEase,
      scrollTrigger: { trigger: scope, start, once: true },
    });
  }, scope);

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };
