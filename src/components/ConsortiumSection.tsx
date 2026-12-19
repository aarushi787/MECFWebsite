import { useEffect, useRef } from 'react';
import { OPERATED_AND_SUPPORTED_BY } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { MecfMonogram } from './MecfMonogram';
import { revealOnScroll } from '../engine/reveal';

/** "Five partners, one unified facility": operating partners and institutional backers in one hairline row. */
export function ConsortiumSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 20, stagger: 0.08 });
  }, []);

  const lastIndex = OPERATED_AND_SUPPORTED_BY.length - 1;
  return (
    <section
      ref={sectionRef}
      aria-label="The MECF Consortium — five partners, one unified facility"
      className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">The MECF Consortium</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">Five partners, one unified facility.</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            Technical operating partners and institutional promoters, each a specialist in their
            own vertical, run under one roof at MIDC Bhosari.
          </p>
        </div>

        <div data-reveal className="mt-14 flex flex-col items-center">
          <span className="flex h-28 w-28 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white">
            <MecfMonogram variant="ink" className="h-14 w-auto" />
          </span>
          {/* Stem from the hub down to the connector bus (desktop only) */}
          <span aria-hidden="true" className="hidden h-8 w-px bg-[var(--line-strong)] lg:block" />

          <ul className="m-0 mt-8 flex w-full list-none flex-col gap-5 p-0 lg:mt-0 lg:flex-row">
            {OPERATED_AND_SUPPORTED_BY.map((partner, i) => (
              <li
                key={partner.id}
                className="relative flex flex-col rounded-lg border border-[var(--border-hairline)] bg-white p-6 lg:mt-8 lg:flex-1"
              >
                <span aria-hidden="true" className="hidden lg:block">
                  <span
                    className={`absolute -top-8 h-px bg-[var(--line-strong)] ${
                      i === 0
                        ? 'left-1/2 right-[-0.7rem]'
                        : i === lastIndex
                          ? 'left-[-0.7rem] right-1/2'
                          : 'left-[-0.7rem] right-[-0.7rem]'
                    }`}
                  />
                  <span className="absolute -top-8 left-1/2 h-[calc(2rem-6px)] w-px bg-[var(--line-strong)]" />
                  <span className="absolute -top-[6px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full border border-[var(--accent-copper)] bg-white" />
                </span>
                <div className="flex h-28 items-center justify-center">
                  <ResilientImage
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-16 w-auto max-w-full object-contain"
                    fallbackTitle={partner.name}
                  />
                </div>
                <h3 className="mt-5 border-t border-[var(--border-hairline)] pt-5 text-center text-sm font-semibold leading-snug text-[var(--ink-primary)]">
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
