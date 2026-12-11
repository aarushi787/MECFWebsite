import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import {
  AdvantageCard,
  CORE_ADVANTAGES,
  FACILITY_HIGHLIGHTS,
  FacilityHighlight,
  OPERATING_PARTNERS,
} from '../data/konkData';
import { ResilientImage } from './ResilientImage';

export function MediaAndPressSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeHighlight, setActiveHighlight] = useState<FacilityHighlight | null>(null);
  const [activeAdvantage, setActiveAdvantage] = useState<AdvantageCard | null>(null);

  const scrollHighlights = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!activeHighlight && !activeAdvantage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveHighlight(null);
        setActiveAdvantage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeHighlight, activeAdvantage]);

  return (
    <>
      {/* Pune Common Facility Centre Floor Reel (.kv) */}
      <section
        aria-label="Pune Common Facility Centre"
        className="bg-white py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-9">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#667085]">
              Pune Common Facility Centre
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#263241] md:text-4xl">
              Inside our MIDC Bhosari labs
            </h2>
          </div>

          <div
            ref={railRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {FACILITY_HIGHLIGHTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveHighlight(item)}
                aria-label={`Inspect ${item.title}`}
                className={`group relative shrink-0 snap-start text-left cursor-pointer ${
                  item.orientation === 'portrait'
                    ? 'h-[380px] aspect-[9/16]'
                    : 'h-[320px] self-center aspect-[16/9]'
                }`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover brightness-90 transition-all duration-500 group-hover:scale-105 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111215]/85 via-transparent to-transparent" />

                  {/* Centered circular brass inspect affordance */}
                  <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#2F9C78] bg-white/90 text-[#2F9C78] transition-colors group-hover:bg-[#2F9C78] group-hover:text-[#263241]">
                    <Play className="ml-0.5 h-5 w-5 fill-current" />
                  </span>

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#E7B96F]">
                        {item.floor}
                      </p>
                      <p className="font-display text-sm font-semibold text-white">
                        {item.title}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] tabular-nums text-white/90">
                      {item.metric}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollHighlights(-1)}
              aria-label="Previous lab"
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#2F9C78] text-[#2F9C78] hover:border-[#2F9C78] hover:bg-[#2F9C78]/10 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollHighlights(1)}
              aria-label="Next lab"
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#2F9C78] text-[#2F9C78] hover:border-[#2F9C78] hover:bg-[#2F9C78]/10 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Core Advantages Grid (.ig) */}
      <section
        aria-label="Engineered for Speed, Precision, and Economy"
        className="bg-[#FFFFFF] py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#667085]">
                Why MECF Pune
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#263241] md:text-4xl">
                Engineered for Speed, Precision &amp; Economy
              </h2>
            </div>

            <a
              href="#enquire"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#263241] hover:text-[#2F9C78]"
            >
              <span>Plan a facility visit</span>
              <ArrowRight className="h-4 w-4 text-[#2F9C78]" />
            </a>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CORE_ADVANTAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveAdvantage(item)}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-sm bg-white text-left cursor-pointer"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111215]/90 via-[#111215]/25 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#E7B96F]">{item.tag}</p>
                  <p className="truncate text-xs font-semibold text-white">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Partners & Institutional Strip (.press) */}
      <section
        aria-label="Operating Partners and Institutional Support"
        className="bg-white py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <p className="text-center text-xs font-medium tracking-[0.18em] uppercase text-[#667085]">
            Operated in Partnership with Global &amp; National Leaders
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
            {OPERATING_PARTNERS.map((partner) => (
              <li
                key={partner}
                className="font-display text-base font-semibold tracking-wider uppercase text-[#263241]/70 transition-colors hover:text-[#2F9C78] md:text-lg"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Facility Highlight Lightbox */}
      {activeHighlight && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeHighlight.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111215]/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveHighlight(null)}
        >
          <div
            className="relative w-full max-w-2xl border border-[#E7E2D9] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveHighlight(null)}
              aria-label="Close facility highlight"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-lg border border-[#2F9C78] text-[#263241] hover:text-[#2F9C78] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs uppercase tracking-widest text-[#667085]">
              {activeHighlight.floor} · {activeHighlight.metric}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#263241]">
              {activeHighlight.title}
            </h3>
            <div className="mt-4 aspect-[16/9] overflow-hidden border border-[#E7E2D9]">
              <ResilientImage
                src={activeHighlight.image}
                alt={activeHighlight.title}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#667085]">
              {activeHighlight.summary}
            </p>
          </div>
        </div>
      )}

      {/* Advantage Card Lightbox */}
      {activeAdvantage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeAdvantage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111215]/45 p-4 backdrop-blur-sm"
          onClick={() => setActiveAdvantage(null)}
        >
          <div
            className="relative grid w-full max-w-3xl grid-cols-1 border border-[#E7E2D9] bg-white shadow-2xl md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveAdvantage(null)}
              aria-label="Close advantage detail"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-lg border border-[#2F9C78] bg-white/95 text-[#263241] hover:text-[#2F9C78] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[3/4] md:col-span-6">
              <ResilientImage
                src={activeAdvantage.image}
                alt={activeAdvantage.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-7 md:col-span-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#667085]">
                  MECF Pune · {activeAdvantage.tag}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#263241]">
                  {activeAdvantage.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#667085]">
                  {activeAdvantage.caption}
                </p>
              </div>
              <a
                href="#enquire"
                onClick={() => setActiveAdvantage(null)}
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#2F9C78] hover:text-[#263241]"
              >
                <span>Request Testing Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
