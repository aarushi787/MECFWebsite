import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';

const REVEAL_Y_PX = 14;
const REVEAL_S = 0.38;

/**
 * One calm entrance for every inner-page section after the hero: opacity 0 → 1 and translateY(14px) → 0 in 0.38 s.
 * Transforms are cleared afterwards so sticky children keep working. Skipped entirely under reduced motion.
 */
export function SubPageReveal({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    // Alternate the section bands: slate, white, slate... (nested sections follow their parent).
    Array.from(root.querySelectorAll<HTMLElement>('section'))
      .filter((section) => !section.parentElement?.closest('section'))
      .forEach((section, index) => {
        section.dataset.band = index % 2 === 0 ? 'slate' : 'white';
      });

    const [, ...rest] = Array.from(root.querySelectorAll<HTMLElement>('section > .page-container'));
    const ctx = gsap.context(() => {
      rest.forEach((el) => {
        gsap.set(el, { opacity: 0, y: REVEAL_Y_PX });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () =>
            gsap.to(el, { opacity: 1, y: 0, duration: REVEAL_S, ease: 'power2.out', clearProps: 'opacity,transform' }),
        });
      });
    }, root);

    // Failsafe: if layout shifts after load make a trigger miss, anything on screen is shown after a short grace.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        window.setTimeout(() => {
          if (getComputedStyle(el).opacity === '0') gsap.set(el, { clearProps: 'opacity,transform' });
        }, 700);
      });
    });
    rest.forEach((el) => observer.observe(el));
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    return () => {
      observer.disconnect();
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
