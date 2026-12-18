import { useEffect, useRef } from 'react';
import { OPERATED_AND_SUPPORTED_BY } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { revealOnScroll } from '../engine/reveal';

/** "Five partners, one unified facility": operating partners and institutional backers in one hairline row. */
export function ConsortiumSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 20, stagger: 0.08 });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="The MECF Consortium — five partners, one unified facility"
      className="border-t border-[#E5E5E0] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div data-reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">The MECF Consortium</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] sm:text-4xl">Five partners, one unified facility.</h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            Technical operating partners and institutional promoters, each a specialist in their
            own vertical, run under one roof at MIDC Bhosari.
          </p>
        </div>

        <ul data-reveal className="mt-12 grid grid-cols-2 border-t border-[#E5E5E0] lg:grid-cols-5">
          {OPERATED_AND_SUPPORTED_BY.map((partner, i) => (
            <li
              key={partner.id}
              className={`flex flex-col items-start gap-5 border-b border-[#E5E5E0] px-5 py-8 lg:border-b-0 ${i % 2 === 1 ? 'border-l' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i === 0 ? 'lg:pl-0' : ''}`}
            >
              <div className="flex h-20 w-full items-center">
                <ResilientImage
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-16 w-auto max-w-full object-contain"
                  fallbackTitle={partner.name}
                />
              </div>
              <h3 className="text-sm font-semibold leading-snug text-[#0B162C]">{partner.name}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
