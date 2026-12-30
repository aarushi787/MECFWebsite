import { useEffect, useRef } from 'react';
import { OPERATED_AND_SUPPORTED_BY } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { MecfMonogram } from './MecfMonogram';
import { revealOnScroll } from '../engine/reveal';
import { gsap } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';
import { CircuitTraceDecor } from './CircuitTraceDecor';

/** Each file carries a different amount of blank margin, so each is scaled to look the same weight. */
const LOGO_SCALE: Readonly<Record<string, number>> = {
  tuv: 1.2,
  cyronics: 1.15,
  '3d-engineering': 1.35,
  'mccia-card': 1.1,
};

/** "Five partners, one unified facility": operating partners and institutional backers in one hairline row. */
export function ConsortiumSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]');
  }, []);

  // Connector lines draw downward, then the five cards fade in on a 60 ms stagger.
  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const stems = scope.querySelectorAll('[data-stem]');
      const buses = scope.querySelectorAll('[data-bus]');
      const drops = scope.querySelectorAll('[data-drop]');
      const cards = scope.querySelectorAll('[data-card]');
      gsap.set([stems, drops], { scaleY: 0, transformOrigin: 'top center' });
      gsap.set(buses, { scaleX: 0, transformOrigin: 'center center' });
      gsap.set(cards, { opacity: 0, y: 12 });
      gsap
        .timeline({ scrollTrigger: { trigger: scope.querySelector('[data-tree]'), start: 'top 80%', once: true } })
        .to(stems, { scaleY: 1, duration: 0.25, ease: 'power2.out' })
        .to(buses, { scaleX: 1, duration: 0.3, ease: 'power2.out' })
        .to(drops, { scaleY: 1, duration: 0.2, ease: 'power2.out' })
        .to(cards, { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' }, '-=0.1');
    }, scope);
    return () => ctx.revert();
  }, []);

  const lastIndex = OPERATED_AND_SUPPORTED_BY.length - 1;
  return (
    <section
      ref={sectionRef}
      aria-label="The MECF Consortium — five partners, one unified facility"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)] py-16 lg:py-24"
    >
      <CircuitTraceDecor />
      <div className="page-container relative">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">Five partners, one unified facility.</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            Technical operating partners and institutional promoters, each a specialist in their
            own vertical, run under one roof at MIDC Bhosari.
          </p>
        </div>

        <div data-tree className="mt-14 flex flex-col items-center">
          <span data-reveal className="flex h-40 w-40 items-center justify-center rounded-full border-2 border-[color-mix(in_srgb,var(--brand-green)_45%,transparent)] bg-white md:h-48 md:w-48">
            <MecfMonogram variant="ink" className="h-20 w-auto md:h-24" />
          </span>
          {/* Stem from the hub down to the connector bus (desktop only) */}
          <span data-stem aria-hidden="true" className="hidden h-8 w-0.5 bg-[var(--line-strong)] lg:block" />

          <ul className="m-0 mt-8 flex w-full list-none flex-col gap-5 p-0 lg:mt-0 lg:flex-row">
            {OPERATED_AND_SUPPORTED_BY.map((partner, i) => (
              <li
                key={partner.id}
                data-card
                className="relative flex flex-col rounded-lg border-2 border-[color-mix(in_srgb,var(--brand-green)_45%,transparent)] bg-white p-6 transition-colors duration-200 hover:border-[var(--brand-green)] lg:mt-8 lg:flex-1"
              >
                <span aria-hidden="true" className="hidden lg:block">
                  <span
                    data-bus
                    className={`absolute -top-[34px] h-0.5 bg-[var(--line-strong)] ${
                      i === 0
                        ? 'left-1/2 right-[-0.8rem]'
                        : i === lastIndex
                          ? 'left-[-0.8rem] right-1/2'
                          : 'left-[-0.8rem] right-[-0.8rem]'
                    }`}
                  />
                  <span data-drop className="absolute -top-[34px] left-1/2 h-7 w-0.5 -translate-x-1/2 bg-[var(--line-strong)]" />
                  <span className="absolute -top-[6px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-[var(--brand-green)] bg-white" />
                </span>
                <div className="flex h-36 items-center justify-center">
                  {partner.id === 'meity-maharashtra' ? (
                    <ResilientImage
                      src={partner.logo}
                      alt={partner.name}
                      className="aspect-square w-32 max-w-full rounded-full border border-[var(--line-strong)] bg-[var(--line-strong)]/25 object-contain p-3"
                      fallbackTitle={partner.name}
                    />
                  ) : (
                    <span className="block h-32 w-full max-w-48" style={{ transform: `scale(${LOGO_SCALE[partner.id] ?? 1})` }}>
                      <ResilientImage src={partner.logo} alt={partner.name} className="h-full w-full object-contain" fallbackTitle={partner.name} />
                    </span>
                  )}
                </div>
                <h3 className="mt-5 border-t-2 border-[var(--border-hairline)] pt-5 text-center text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                  {partner.name}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
