import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';
import { REVEAL } from '../motion/tokens';

/**
 * One calm entrance for every inner-page section after the hero, using the shared REVEAL preset.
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

    // Anything already on screen is left alone: hiding it now would blank content the visitor can see.
    const rest = Array.from(root.querySelectorAll<HTMLElement>('section > .page-container'))
      .slice(1)
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const ctx = gsap.context(() => {
      rest.forEach((el) => {
        gsap.set(el, { opacity: 0, y: REVEAL.y });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () =>
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: REVEAL.duration,
              ease: REVEAL.gsapEase,
              clearProps: 'opacity,transform',
            }),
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
