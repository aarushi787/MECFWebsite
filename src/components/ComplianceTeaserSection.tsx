import { useEffect, useRef } from 'react';
import { COMPLIANCE_STANDARDS } from '../data/konkData';
import { revealOnScroll } from '../engine/reveal';

interface ComplianceTeaserSectionProps {
  onNavigate: (pageId: string) => void;
}

const PREVIEW_COUNT = 5;

/** Preview of the Compliance Standards page: the actual standards MECF tests against, as hairline rows. */
export function ComplianceTeaserSection({ onNavigate }: ComplianceTeaserSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const standards = COMPLIANCE_STANDARDS.slice(0, PREVIEW_COUNT);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 16, stagger: 0.05 });
  }, []);

  return (
    <section ref={sectionRef} aria-label="Built around recognised standards" className="border-t border-[#E5E5E0] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div data-reveal className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Compliance &amp; standards</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] sm:text-4xl">Built around recognised standards.</h2>
          </div>
          <button type="button" onClick={() => onNavigate('compliance')} className="group inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-[#8A4F16] underline decoration-[#E5E5E0] underline-offset-[6px] transition-colors hover:text-[#0B162C] hover:decoration-[#D88A45]">
            Explore compliance <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </button>
        </div>

        <div className="divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
          {standards.map((std) => (
            <div key={std.code} data-reveal className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
              <span className="font-mono text-sm font-semibold text-[#0B162C] sm:col-span-4">{std.code}</span>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B] sm:col-span-3">{std.category}</span>
              <span className="text-sm leading-relaxed text-[#52525B] sm:col-span-5">{std.scope}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
