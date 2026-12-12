import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { INDUSTRY_SECTORS, SectorItem } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

interface SelectedWorkRailProps {
  onEnquireProject: (projectTitle: string) => void;
}

export function SelectedWorkRail({ onEnquireProject }: SelectedWorkRailProps) {
  const railRef = useRef<HTMLUListElement>(null);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeSector, setActiveSector] = useState<SectorItem | null>(null);
  const [showAllModal, setShowAllModal] = useState(false);

  const updateRailState = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollWidth - el.clientWidth);
    setScrollRatio(el.scrollLeft / maxScroll);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
  };

  useEffect(() => {
    updateRailState();
    window.addEventListener('resize', updateRailState);
    return () => window.removeEventListener('resize', updateRailState);
  }, []);

  useEffect(() => {
    if (!activeSector && !showAllModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveSector(null);
        setShowAllModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSector, showAllModal]);

  const stepRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.querySelector('li');
    const stepSize = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.75;
    el.scrollBy({ left: dir * stepSize, behavior: 'smooth' });
  };

  return (
    <section
      id="work"
      aria-labelledby="rail-h"
      className="bg-white py-24 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="rail-h"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-[#263241] md:text-5xl"
              style={{ lineHeight: 0.98 }}
            >
              Ten industry
              <br />
              segments
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAllModal(true)}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#263241] transition-colors hover:text-[#9B5539] cursor-pointer"
          >
            <span>All 10 segments</span>
          </button>
        </div>
      </div>

      {/* Horizontal Notched Card Rail */}
      <div className="mt-12">
        <ul
          ref={railRef}
          onScroll={updateRailState}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 md:px-10"
        >
          {INDUSTRY_SECTORS.map((sector) => (
            <li
              key={sector.id}
              className="w-[74vw] max-w-[340px] shrink-0 snap-start sm:w-[300px] lg:w-[320px]"
            >
              <button
                type="button"
                onClick={() => setActiveSector(sector)}
                className="group block w-full text-left focus-visible:outline-none cursor-pointer"
              >
                <figure className="aspect-[3/4] w-full overflow-hidden rounded-md">
                  <ResilientImage
                    src={sector.image}
                    alt={`${sector.title} — ${sector.standards}`}
                    className="h-full w-full object-cover brightness-95 transition-all duration-500 group-hover:scale-[1.04] group-hover:brightness-100"
                  />
                </figure>

                <div className="mt-4 flex flex-col">
                  <span className="font-mono text-[11px] tabular-nums text-[#9B5539]">
                    {sector.index}
                  </span>
                  <span className="mt-1 font-display text-xl font-semibold text-[#263241] transition-colors group-hover:text-[#9B5539]">
                    {sector.title}
                  </span>
                  <ul className="mt-1 flex flex-wrap items-center gap-y-0.5 text-xs text-[#667085]">
                    {[...sector.standards.split(' · '), sector.category].map((item, idx) => (
                      <li
                        key={item}
                        className={idx > 0 ? 'ml-2 border-l border-[#D9DFDA] pl-2' : ''}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {/* Circular Brass Carousel Navigation + Progress */}
        <div className="mx-auto mt-8 flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-8">
          <div className="h-[2px] flex-1 bg-[#111215]/10">
            <div
              className="h-full bg-[#9B5539] transition-all duration-150"
              style={{ width: `${Math.max(12, scrollRatio * 100)}%` }}
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => stepRail(-1)}
              disabled={!canPrev}
              aria-label="Previous industry segment"
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#9B5539] text-[#9B5539] transition-colors hover:border-[#9B5539] hover:bg-[#9B5539]/10 disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepRail(1)}
              disabled={!canNext}
              aria-label="Next industry segment"
              className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#9B5539] text-[#9B5539] transition-colors hover:border-[#9B5539] hover:bg-[#9B5539]/10 disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Individual Industry Segment Modal */}
      {activeSector && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSector.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111215]/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveSector(null)}
        >
          <div
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-[#D9DFDA] bg-white shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveSector(null)}
              aria-label="Close sector details"
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-lg border border-[#9B5539] bg-white/95 text-[#263241] hover:text-[#9B5539] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/3] md:aspect-auto md:col-span-6">
              <ResilientImage
                src={activeSector.image}
                alt={activeSector.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7 md:col-span-6 md:p-9">
              <div>
                <p className="font-mono text-xs text-[#9B5539]">
                  {activeSector.index} · {activeSector.category}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#263241]">
                  {activeSector.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#667085]">
                  {activeSector.summary}
                </p>
                <div className="mt-6 border-t border-[#D9DFDA] pt-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#667085]">
                    Standards &amp; Testing Scope
                  </p>
                  <ul className="mt-2 flex flex-wrap items-center gap-y-1 text-xs leading-relaxed text-[#263241]">
                    {activeSector.scope.map((item, idx) => (
                      <li
                        key={item}
                        className={idx > 0 ? 'ml-2.5 border-l border-[#D9DFDA] pl-2.5' : ''}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const title = activeSector.title;
                    setActiveSector(null);
                    onEnquireProject(title);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#9B5539] bg-[#9B5539] px-5 py-2.5 text-xs font-semibold text-[#263241] hover:bg-[#C98A65] cursor-pointer"
                >
                  <span>Request a Testing Quote</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Industry Segments Directory Modal */}
      {showAllModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All 10 Industry Segments Served by MECF"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111215]/45 p-4 backdrop-blur-sm"
          onClick={() => setShowAllModal(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-5xl overflow-y-auto border border-[#D9DFDA] bg-white p-6 shadow-2xl md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D9DFDA] pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#667085]">
                  Industry Coverage
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#263241]">
                  All Industry Segments Served (10)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Close industry directory"
                className="grid h-10 w-10 place-items-center rounded-lg border border-[#9B5539] text-[#263241] hover:border-[#9B5539] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {INDUSTRY_SECTORS.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => {
                    setShowAllModal(false);
                    setActiveSector(sector);
                  }}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-md">
                    <ResilientImage
                      src={sector.image}
                      alt={sector.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2.5 font-mono text-[11px] text-[#9B5539]">{sector.index}</p>
                  <p className="font-display text-base font-semibold text-[#263241]">
                    {sector.title}
                  </p>
                  <ul className="mt-0.5 flex flex-wrap items-center gap-y-0.5 text-xs text-[#667085]">
                    {sector.standards.split(' · ').map((item, idx) => (
                      <li key={item} className={idx > 0 ? 'ml-2 border-l border-[#D9DFDA] pl-2' : ''}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
