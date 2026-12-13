import { useState } from 'react';
import { INDUSTRY_SECTORS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface IndustriesSectionProps {
  onSelectSectorForQuote: (sectorName: string) => void;
}

/**
 * Who MECF serves and what each sector needs from it, as one section: the
 * photo grid is the selector, the panel beside it is that sector's dossier.
 * Replaces the earlier IndustriesGrid + IndustryMatrix pair, which showed
 * the same ten sectors twice in a row.
 */
export function IndustriesSection({ onSelectSectorForQuote }: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = useState(INDUSTRY_SECTORS[0].id);
  const activeSector = INDUSTRY_SECTORS.find((s) => s.id === selectedId) ?? INDUSTRY_SECTORS[0];

  const headingRef = useReveal<HTMLDivElement>({ y: 24 });
  const gridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.05 });

  return (
    <section aria-label="Industries served and their compliance path" className="w-full border-b border-rule bg-paper-2 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div ref={headingRef} className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Ten sectors, one Bhosari facility
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Pick a sector to see the standards it answers to and the capability MECF maps against
            it &mdash; pay-per-use, no membership required.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div ref={gridRef} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-3">
            {INDUSTRY_SECTORS.map((sector) => {
              const isSelected = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  data-reveal-item
                  onMouseEnter={() => setSelectedId(sector.id)}
                  onClick={() => setSelectedId(sector.id)}
                  className={`group flex flex-col overflow-hidden rounded-card border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                    isSelected ? 'border-ink' : 'border-rule hover:border-ink-2'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={sector.image}
                      alt={sector.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex min-h-[2.75rem] items-center p-3">
                    <span className="text-sm font-semibold leading-snug text-ink">{sector.title}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-card border border-rule bg-paper p-6 shadow-card sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <span className="text-xs font-semibold text-muted">{activeSector.category}</span>
                  <span className="rounded-pill bg-paper-2 px-3 py-1 text-[11px] font-medium text-ink">
                    Pay-per-use
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-ink">{activeSector.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{activeSector.summary}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted">Applicable standards</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeSector.standards.split(' · ').map((std) => (
                      <span key={std} className="rounded-md border border-rule bg-paper-2 px-2.5 py-1 font-mono text-xs font-semibold text-ink">
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted">Mapped Bhosari capability</p>
                  <ul className="mt-2 space-y-1.5 text-xs font-medium text-ink">
                    {activeSector.scope.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-l-2 border-accent pl-3.5">
                  <p className="text-[11px] font-semibold text-accent-ink">Primary compliance risk</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-2">{activeSector.riskNote}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={() => onSelectSectorForQuote(activeSector.title)}
                  className="w-full rounded-lg bg-ink py-3.5 text-xs font-semibold text-paper transition-colors hover:bg-ink-2"
                >
                  Enquire now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IndustriesSection;
