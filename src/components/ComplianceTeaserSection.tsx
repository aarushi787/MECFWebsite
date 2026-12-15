import { useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';
import { COMPLIANCE_STANDARDS } from '../data/konkData';
import { revealOnScroll } from '../engine/reveal';

interface ComplianceTeaserSectionProps {
  onNavigate: (pageId: string) => void;
}

const PREVIEW_COUNT = 5;

/**
 * Editorial preview of the Compliance Standards page: a structured list of the actual
 * standards MECF tests against, not a generic icon-card grid.
 */
export function ComplianceTeaserSection({ onNavigate }: ComplianceTeaserSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const standards = COMPLIANCE_STANDARDS.slice(0, PREVIEW_COUNT);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 20, stagger: 0.06 });
  }, []);

  return (
    <section ref={sectionRef} aria-label="Built around recognised standards" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div data-reveal className="flex flex-col gap-4 border-b border-[#CBD5E1] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
              Compliance &amp; Standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
              Built around recognised standards.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('compliance')}
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0B162C] cursor-pointer"
          >
            <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#0B162C]">
              Explore compliance
            </span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </div>

        <div className="divide-y divide-[#CBD5E1]">
          {standards.map((std) => (
            <div
              key={std.code}
              data-reveal
              className="group grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex items-center gap-3 sm:col-span-4">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#477B60]" />
                <span className="font-mono text-sm font-semibold text-[#0B162C]">{std.code}</span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#D88A45] sm:col-span-3">
                {std.category}
              </span>
              <span className="text-sm text-[#475569] sm:col-span-5">{std.scope}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
