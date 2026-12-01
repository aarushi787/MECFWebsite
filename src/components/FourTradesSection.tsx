import { useState } from 'react';
import { ArrowRight, Check, Sliders } from 'lucide-react';
import { CHAMBER_SPECS, TESTING_VERTICALS, TestingVertical } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

interface FourTradesSectionProps {
  onEnquireTrade: (tradeTitle: string) => void;
}

const MEMBERSHIP_TIERS = [
  { id: 'standard', label: 'Standard Rate (0% Off)', discount: 0, note: 'Pay-per-use, zero annual commitment' },
  { id: 'contributing', label: 'Contributing Member (Up to 30% Off)', discount: 30, note: 'Up to 30% additional subsidy on testing' },
  { id: 'mccia', label: 'MCCIA Member (Flat 50% Off)', discount: 50, note: 'Flat 50% discount for MCCIA members' },
] as const;

export function FourTradesSection({ onEnquireTrade }: FourTradesSectionProps) {
  const [activeId, setActiveId] = useState<TestingVertical['id']>('safety');
  const [selectedChamberId, setSelectedChamberId] = useState(CHAMBER_SPECS[0].id);
  const [tierIdx, setTierIdx] = useState<number>(2);

  const activeVertical =
    TESTING_VERTICALS.find((v) => v.id === activeId) ?? TESTING_VERTICALS[0];
  const activeChamber =
    CHAMBER_SPECS.find((c) => c.id === selectedChamberId) ?? CHAMBER_SPECS[0];
  const activeTier = MEMBERSHIP_TIERS[tierIdx] ?? MEMBERSHIP_TIERS[2];

  return (
    <section
      id="services"
      aria-labelledby="svc-h"
      className="bg-white py-24 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#575652]">
            Testing &amp; Engineering Verticals
          </p>
          <h2
            id="svc-h"
            className="mt-3 font-display text-4xl font-bold tracking-tight text-[#111215] md:text-5xl"
            style={{ lineHeight: 0.98 }}
          >
            Integrated product testing
            <br />
            with our operating partners
          </h2>
        </div>

        {/* Interactive Vertical List + Notched Portrait Stage */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <ol className="divide-y divide-[#E4E2DC] border-t border-b border-[#E4E2DC] lg:col-span-7">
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
                      isSelected ? 'text-[#111215]' : 'text-[#575652] hover:text-[#111215]'
                    }`}
                  >
                    <div className="flex items-start gap-5 md:gap-7">
                      <span
                        className={`mt-1 font-mono text-xs tabular-nums transition-colors ${
                          isSelected ? 'text-[#B2693F]' : 'text-[#575652]'
                        }`}
                      >
                        {vertical.index}
                      </span>

                      <div>
                        <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#575652]">
                          {vertical.partner}
                        </span>
                        <span className="mt-1 block font-display text-2xl font-bold tracking-tight text-[#111215] transition-colors group-hover:text-[#B2693F] md:text-3xl">
                          {vertical.title}
                        </span>
                        <span className="mt-2 block max-w-lg text-sm leading-relaxed text-[#575652] group-hover:text-[#111215]/85">
                          {vertical.blurb}
                        </span>

                        {isSelected && (
                          <div className="mt-4 space-y-3 border-t border-[#E4E2DC] pt-4">
                            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {vertical.details.map((d) => (
                                <li key={d} className="flex items-start gap-2 text-xs text-[#111215]/85">
                                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#575652]" />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                              <span className="text-[11px] text-[#575652]">
                                {vertical.platforms.join(' · ')}
                              </span>
                              <span
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onEnquireTrade(vertical.title);
                                }}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B2693F] hover:text-[#111215]"
                              >
                                Book Facility / Services
                                <ArrowRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <ArrowRight
                      className={`mt-2 h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-1 text-[#B2693F]'
                          : 'text-[#575652] group-hover:translate-x-1 group-hover:text-[#111215]'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Right Notched Portrait Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <figure className="aspect-[3/4] w-full overflow-hidden rounded-xl">
              <ResilientImage
                src={activeVertical.image}
                alt={activeVertical.imageAlt}
                className="h-full w-full object-cover transition-opacity duration-300"
                fallbackTitle={activeVertical.title}
              />
            </figure>
            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[#575652]">
              <span>
                {activeVertical.index} · {activeVertical.partner}
              </span>
              <span className="font-mono text-[#B2693F] shrink-0">{activeVertical.title}</span>
            </div>
          </div>
        </div>

        {/* Interactive Technical Specifications & Member Eligibility Preview */}
        <div className="mt-16 border border-[#E4E2DC] bg-[#FFFFFF] p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E4E2DC] pb-5 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#575652]">
                <Sliders className="h-3.5 w-3.5" />
                <span>Technical Specifications &amp; Membership Eligibility</span>
              </div>
              <p className="mt-1.5 font-display text-xl font-semibold text-[#111215]">
                Chamber capability &amp; subsidized MCCIA non-profit access at one view.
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
                    className={`min-h-[38px] rounded-lg border border-[#B2693F] px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#D68A52] text-[#111215] font-semibold'
                        : 'bg-white text-[#111215] hover:bg-[#D68A52]/10'
                    }`}
                  >
                    {chamber.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#575652]">
                  {activeChamber.rangeLabel}
                </p>
                <p className="mt-2 font-mono text-xl font-medium tabular-nums text-[#111215]">
                  {activeChamber.rangeValue}
                </p>
                <p className="mt-1 font-mono text-xs text-[#575652]">NABL Accredited</p>
              </div>
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#575652]">Standards</p>
                <p className="mt-2 font-mono text-sm font-medium text-[#111215]">
                  {activeChamber.standards}
                </p>
                <p className="mt-1 text-xs text-[#575652]">BIS · CE · FCC</p>
              </div>
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#575652]">Scheduling</p>
                <p className="mt-2 font-display text-sm font-semibold text-[#111215]">
                  {activeChamber.turnaround}
                </p>
                <p className="mt-1 text-xs text-[#575652]">Pay-Per-Use</p>
              </div>
              <div className="bg-white shadow-sm p-4">
                <p className="text-[11px] uppercase tracking-wider text-[#575652]">
                  Member Discount
                </p>
                <p className="mt-2 font-mono text-2xl font-medium tabular-nums text-[#B2693F]">
                  {activeTier.discount}%
                </p>
                <p className="mt-1 text-xs text-[#575652]">{activeChamber.partner}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-white shadow-sm p-4 lg:col-span-4">
              <p className="text-xs leading-relaxed text-[#575652]">{activeChamber.description}</p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="tier-slider" className="text-[#111215]">
                    Check Eligibility Tier
                  </label>
                  <span className="font-mono tabular-nums text-[#B2693F]">
                    {activeTier.discount}% Off
                  </span>
                </div>
                <input
                  id="tier-slider"
                  type="range"
                  min={0}
                  max={2}
                  step={1}
                  value={tierIdx}
                  onChange={(e) => setTierIdx(Number(e.target.value))}
                  className="mt-2 h-1.5 w-full cursor-pointer accent-[#D68A52]"
                />
                <p className="mt-1.5 text-[11px] text-[#575652]">{activeTier.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
