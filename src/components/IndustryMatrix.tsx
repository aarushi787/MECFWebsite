import { useState } from 'react';
import { INDUSTRY_SECTORS } from '../data/konkData';

interface IndustryMatrixProps {
  onSelectSectorForQuote: (sectorName: string) => void;
}

export function IndustryMatrix({ onSelectSectorForQuote }: IndustryMatrixProps) {
  const [selectedId, setSelectedId] = useState(INDUSTRY_SECTORS[0].id);
  const activeSector = INDUSTRY_SECTORS.find((s) => s.id === selectedId) ?? INDUSTRY_SECTORS[0];

  return (
    <section aria-label="Ten industry segments and their compliance path" className="w-full border-b border-[#DCE3EC] bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DCE3EC] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1E3A63]">
              Ten Industry Segments &middot; Standard-to-Lab Mapping
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
              Select your sector to map its exact compliance path.
            </h2>
            <p className="text-sm leading-relaxed text-[#667085] sm:text-base">
              Every vertical faces distinct regulatory thresholds. Choose an industry to see the
              governing standards and the Bhosari labs configured to test them.
            </p>
          </div>
          <p className="font-mono text-xs text-[#667085]">NABL Accredited &middot; BIS &middot; CE &middot; FCC &middot; MIL-STD</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
            {INDUSTRY_SECTORS.map((sector) => {
              const isSelected = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(sector.id)}
                  onClick={() => setSelectedId(sector.id)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                    isSelected ? 'border-[#0F1E36] bg-[#0F1E36] text-white shadow-md' : 'border-[#DCE3EC] bg-white text-[#0F1E36] hover:border-[#1E3A63]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`font-mono text-xs font-bold ${isSelected ? 'text-[#1E3A63]' : 'text-[#667085]'}`}>
                      {sector.index.split(' / ')[0]}
                    </span>
                    <span className="text-sm font-semibold">{sector.title}</span>
                  </span>
                  <span className={`font-mono text-xs ${isSelected ? 'text-[#1E3A63]' : 'text-[#667085]'}`}>&rarr;</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#DCE3EC] pb-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1E3A63]">
                    Sector {activeSector.index.split(' / ')[0]} Dossier
                  </span>
                  <span className="rounded-full bg-[#F7F9FC] px-3 py-1 font-mono text-[11px] font-medium text-[#0F1E36]">
                    Pay-Per-Use
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0F1E36]">{activeSector.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">{activeSector.summary}</p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                    Applicable Standards
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeSector.standards.split(' · ').map((std) => (
                      <span key={std} className="rounded-md border border-[#DCE3EC] bg-[#F7F9FC] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F1E36]">
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                    Mapped Bhosari Capability
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs font-medium text-[#0F1E36]">
                    {activeSector.scope.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1E3A63]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#C89446]/40 bg-[#C89446]/10 p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#8A6327]">
                    Primary Compliance Risk
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E4A1F]">{activeSector.riskNote}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#DCE3EC] pt-4">
                <button
                  type="button"
                  onClick={() => onSelectSectorForQuote(activeSector.title)}
                  className="w-full cursor-pointer rounded-xl bg-[#1E3A63] py-3.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#2B4A78]"
                >
                  Request {activeSector.title} Test Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
