import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FACILITY_SHOWCASE } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { gsap, ScrollTrigger, scrollToTarget } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';
import { useReveal, useStaggerReveal } from '../engine/reveal';

const PANEL_COUNT = FACILITY_SHOWCASE.length;
const PIN_TRIGGER_ID = 'facility-showcase-pin';

/** True on desktop widths while motion is allowed; tracks resize, checked once for reduced motion. */
function usePinnedCarousel(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const update = () => setEnabled(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return enabled;
}

export function FacilityShowcase() {
  const pinnedMode = usePinnedCarousel();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 32, stagger: 0.1 });
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useReveal<HTMLDivElement>({ y: 24 });
  const [progress, setProgress] = useState(0);

  const activeIndex = PANEL_COUNT > 1 ? Math.round(progress * (PANEL_COUNT - 1)) : 0;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!pinnedMode || !section || !track) return;

    const ctx = gsap.context(() => {
      const distance = Math.max(0, track.scrollWidth - section.clientWidth);
      if (distance === 0) return;

      gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          id: PIN_TRIGGER_ID,
          trigger: section,
          start: 'top top',
          end: () => `+=${distance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });
    }, section);

    return () => {
      ScrollTrigger.getById(PIN_TRIGGER_ID)?.kill();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinnedMode]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (pinnedMode) return;
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(PANEL_COUNT - 1, index));
    const trigger = pinnedMode ? ScrollTrigger.getById(PIN_TRIGGER_ID) : null;

    if (trigger) {
      const target = trigger.start + (clamped / (PANEL_COUNT - 1)) * (trigger.end - trigger.start);
      scrollToTarget(target);
      return;
    }

    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const max = wrapper.scrollWidth - wrapper.clientWidth;
    const target = PANEL_COUNT > 1 ? (clamped / (PANEL_COUNT - 1)) * max : 0;
    wrapper.scrollTo({ left: target, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Advanced facilities showcase"
      className={`relative w-full overflow-hidden border-b border-[#DCE3EC] bg-white py-20 ${
        pinnedMode ? 'lg:h-screen lg:py-0' : ''
      }`}
    >
      <div className={pinnedMode ? 'w-full lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center' : 'w-full'}>
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div ref={headingRef} className="mb-8 flex flex-col gap-4 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E3A63]">
                Facility Showcase
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0F1E36] md:text-4xl">
                Explore Our Advanced Facilities
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#667085] md:text-base">
                Specialised testing and engineering infrastructure supporting the complete electronics
                development lifecycle.
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              <span className="font-mono text-xs text-[#667085]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(PANEL_COUNT).padStart(2, '0')}
              </span>
              <div className="relative h-1 w-32 overflow-hidden rounded-full bg-[#DCE3EC]">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-[#1E3A63] transition-[width] duration-200"
                  style={{ width: `${((activeIndex + 1) / PANEL_COUNT) * 100}%` }}
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous facility"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3EC] text-[#1E3A63] transition-colors hover:border-[#1E3A63] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  disabled={activeIndex === PANEL_COUNT - 1}
                  aria-label="Next facility"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3EC] text-[#1E3A63] transition-colors hover:border-[#1E3A63] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={wrapperRef}
            onScroll={handleScroll}
            tabIndex={0}
            role="group"
            aria-label="Facility categories, scrollable"
            className={
              pinnedMode
                ? 'overflow-hidden'
                : '-mx-4 overflow-x-auto px-4 snap-x snap-mandatory sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0'
            }
          >
            <div ref={trackRef} className="flex gap-6 pb-2 will-change-transform lg:gap-8 lg:pb-0">
              {FACILITY_SHOWCASE.map((item) => (
                <div
                  key={item.id}
                  data-reveal-item
                  className="group relative w-[85vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white sm:w-[60vw] md:w-[42vw] lg:w-[min(560px,38vw)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#1E3A63]/90 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      {item.index}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-[#0F1E36]">{item.title}</h3>
                    <ul className="mt-3 space-y-1.5">
                      {item.capabilities.map((cap) => (
                        <li key={cap} className="flex items-center gap-2 text-xs text-[#667085]">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-[#E67E22]" aria-hidden="true" />
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between lg:hidden">
            <span className="font-mono text-xs text-[#667085]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PANEL_COUNT).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous facility"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3EC] text-[#1E3A63] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                disabled={activeIndex === PANEL_COUNT - 1}
                aria-label="Next facility"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3EC] text-[#1E3A63] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FacilityShowcase;
