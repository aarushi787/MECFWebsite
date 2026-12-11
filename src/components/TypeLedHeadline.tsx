import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';

export function TypeLedHeadline() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const traceRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const trace = traceRef.current;
    if (!section || !headline || !trace) return;

    if (prefersReducedMotion()) {
      headline.style.fontVariationSettings = "'wght' 700";
      headline.style.fontWeight = '700';
      trace.style.strokeDashoffset = '0';
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const weight = Math.round(300 + self.progress * 500);
          headline.style.fontVariationSettings = `'wght' ${weight}`;
          headline.style.fontWeight = String(weight);
          const traceProgress = gsap.utils.clamp(0, 1, (self.progress - 0.2) / 0.6);
          trace.style.strokeDashoffset = String(1 - traceProgress);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="MECF"
      className="relative bg-white py-28 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-8">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#667085]">
          MCCIA Electronic Cluster Foundation
        </p>
        <h2
          ref={headlineRef}
          aria-hidden="true"
          className="mt-6 font-display tracking-tight text-[#263241]"
          style={{
            fontSize: 'clamp(4.5rem, 20vw, 14rem)',
            lineHeight: 0.92,
            fontVariationSettings: "'wght' 300",
            fontWeight: 300,
          }}
        >
          MECF
        </h2>
        <p className="sr-only">MCCIA Electronic Cluster Foundation</p>

        <svg
          aria-hidden="true"
          viewBox="0 0 600 40"
          className="mx-auto mt-4 h-6 w-full max-w-xl text-[#2F9C78]"
          fill="none"
        >
          <path
            ref={traceRef}
            d="M10 20 L140 20 L160 6 L220 6 L240 20 L360 20 L380 34 L440 34 L460 20 L590 20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#667085] md:text-base">
          Maximizing potential. Enabling innovation. Competitive &amp; faster. Facilitating
          industry — four pillars, one approved Common Facility Centre at MIDC Bhosari, Pune.
        </p>
      </div>
    </section>
  );
}
