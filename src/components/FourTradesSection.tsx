import { useState } from 'react';
import { Check, ChevronDown, Sliders } from 'lucide-react';
import { CHAMBER_SPECS, TESTING_VERTICALS, TestingVertical } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { EmcSpectrumSimulator } from './EmcSpectrumSimulator';

interface FourTradesSectionProps {
  onEnquireTrade: (tradeTitle: string) => void;
}

export function FourTradesSection({ onEnquireTrade }: FourTradesSectionProps) {
  const [activeId, setActiveId] = useState<TestingVertical['id']>('safety');
  const [selectedChamberId, setSelectedChamberId] = useState(CHAMBER_SPECS[0].id);

  const activeVertical =
    TESTING_VERTICALS.find((v) => v.id === activeId) ?? TESTING_VERTICALS[0];
  const activeChamber =
    CHAMBER_SPECS.find((c) => c.id === selectedChamberId) ?? CHAMBER_SPECS[0];

  return (
    <section
      id="services"
      aria-labelledby="svc-h"
      className="bg-white py-24 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div>
          <h2
            id="svc-h"
            className="mt-3 font-display text-4xl font-bold tracking-tight text-[#263241] md:text-5xl"
            style={{ lineHeight: 0.98 }}
          >
            Integrated product testing
            <br />
            with our operating partners
          </h2>
        </div>

        {/* Interactive Vertical List + Notched Portrait Stage */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <ol className="divide-y divide-[#D9DFDA] border-t border-b border-[#D9DFDA] lg:col-span-7">
            {TESTING_VERTICALS.map((vertical) => {
              const isSelected = vertical.id === activeId;
              return (
                <li key={vertical.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(vertical.id)}
                    onFocus={() => setActiveId(vertical.id)}
                    onClick={() => setActiveId(vertical.id)}
                    className={`group flex w-full items-start justify-between gap-6 py-7 text-left transition-colors cursor-pointer ${
                      isSelected ? 'text-[#263241]' : 'text-[#667085] hover:text-[#263241]'
                    }`}
                  >
                    <div className="flex items-start gap-5 md:gap-7">
                      <span
                        className={`mt-1 font-mono text-xs tabular-nums transition-colors ${
                          isSelected ? 'text-[#9B5539]' : 'text-[#667085]'
                        }`}
                      >
                        {vertical.index}
                      </span>

                      <div>
                        <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#667085]">
                          {vertical.partner}
                        </span>
                        <span className="mt-1 block font-display text-2xl font-bold tracking-tight text-[#263241] transition-colors group-hover:text-[#9B5539] md:text-3xl">
                          {vertical.title}
                        </span>
                        <span className="mt-2 block max-w-lg text-sm leading-relaxed text-[#667085] group-hover:text-[#263241]/85">
                          {vertical.blurb}
                        </span>

                        {isSelected && (
                          <div className="mt-4 space-y-3 border-t border-[#D9DFDA] pt-4">
                            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {vertical.details.map((d) => (
                                <li key={d} className="flex items-start gap-2 text-xs text-[#263241]/85">
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#667085]" />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                              <ul className="flex flex-wrap items-center gap-y-1 text-[11px] text-[#667085]">
                                {vertical.platforms.map((platform, idx) => (
                                  <li
                                    key={platform}
                                    className={idx > 0 ? 'ml-2.5 border-l border-[#D9DFDA] pl-2.5' : ''}
                                  >
                                    {platform}
                                  </li>
                                ))}
                              </ul>
                              <span
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEnquireTrade(vertical.title);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9B5539] hover:text-[#263241]"
                              >
                                Book Facility / Services
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <ChevronDown
                      className={`mt-2 h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'rotate-180 text-[#9B5539]'
                          : 'text-[#667085] group-hover:text-[#263241]'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Right Notched Portrait Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <figure className="aspect-[3/4] w-full overflow-hidden rounded-md">
              <ResilientImage
                src={activeVertical.image}
                alt={activeVertical.imageAlt}
                className="h-full w-full object-cover transition-opacity duration-300"
                fallbackTitle={activeVertical.title}
              />
            </figure>
            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[#667085]">
              <span>
                {activeVertical.index} · {activeVertical.partner}
              </span>
              <span className="font-mono text-[#9B5539] shrink-0">{activeVertical.title}</span>
            </div>
          </div>
        </div>

        {/* Interactive Technical Specifications Preview */}
        <div className="mt-16 border border-[#D9DFDA] bg-[#FFFFFF] p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#D9DFDA] pb-5 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#667085]">
                <Sliders className="h-3.5 w-3.5" />
                <span>Technical Specifications</span>
              </div>
              <p className="mt-1.5 font-display text-xl font-semibold text-[#263241]">
                Chamber capability at one view.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CHAMBER_SPECS.map((chamber) => {
                const active = chamber.id === selectedChamberId;
                return (
                  <button
                    key={chamber.id}
                    type="button"
                    onClick={() => setSelectedChamberId(chamber.id)}
                    className={`min-h-[38px] rounded-lg border border-[#9B5539] px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#9B5539] text-[#263241] font-semibold'
                        : 'bg-white text-[#263241] hover:bg-[#9B5539]/10'
                    }`}
                  >
                    {chamber.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#667085]">
                  {activeChamber.rangeLabel}
                </p>
                <p className="mt-2 font-mono text-xl font-medium tabular-nums text-[#263241]">
                  {activeChamber.rangeValue}
                </p>
                <p className="mt-1 font-mono text-xs text-[#667085]">NABL Accredited</p>
              </div>
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#667085]">Standards</p>
                <p className="mt-2 font-mono text-sm font-medium text-[#263241]">
                  {activeChamber.standards}
                </p>
                <ul className="mt-1 flex items-center text-xs text-[#667085]">
                  {['BIS', 'CE', 'FCC'].map((cert, idx) => (
                    <li
                      key={cert}
                      className={idx > 0 ? 'ml-2 border-l border-[#D9DFDA] pl-2' : ''}
                    >
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#667085]">Scheduling</p>
                <p className="mt-2 font-display text-sm font-semibold text-[#263241]">
                  {activeChamber.turnaround}
                </p>
                <p className="mt-1 text-xs text-[#667085]">Pay-Per-Use</p>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-white shadow-sm p-4 lg:col-span-4">
              <p className="text-xs leading-relaxed text-[#667085]">{activeChamber.description}</p>
            </div>
          </div>

          <div className="mt-6">
            <EmcSpectrumSimulator onBookBenchTime={() => onEnquireTrade('EMC Pre-Compliance Bench Time')} />
          </div>
        </div>
      </div>
    </section>
  );
}
