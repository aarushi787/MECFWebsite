import { ArrowUpRight } from 'lucide-react';
import { INDUSTRY_SECTORS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface IndustriesGridProps {
  onSelectSectorForQuote: (sectorName: string) => void;
}

export function IndustriesGrid({ onSelectSectorForQuote }: IndustriesGridProps) {
  const headingRef = useReveal<HTMLDivElement>({ y: 24 });
  const gridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.06 });

  return (
    <section
      aria-label="Industries we serve"
      className="w-full border-b border-[#DCE3EC] bg-[#F7F9FC] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div ref={headingRef} className="mb-10 max-w-2xl space-y-3 md:mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1E3A63]">
            Who We Serve
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
            Industries We Serve
          </h2>
          <p className="text-sm leading-relaxed text-[#667085] sm:text-base">
            Ten industry segments, one Bhosari facility, pay-per-use access — no membership required.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {INDUSTRY_SECTORS.map((sector) => (
            <button
              key={sector.id}
              type="button"
              data-reveal-item
              onClick={() => onSelectSectorForQuote(sector.title)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE3EC] bg-white text-left transition-colors hover:border-[#1E3A63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A63]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={sector.image}
                  alt={sector.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0F1E36]/85 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                  {sector.index.split(' / ')[0]}
                </span>
              </div>
              <div className="flex min-h-[3.25rem] flex-1 items-center justify-between gap-2 p-3.5">
                <span className="text-sm font-semibold leading-snug text-[#0F1E36]">{sector.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#1E3A63] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndustriesGrid;
