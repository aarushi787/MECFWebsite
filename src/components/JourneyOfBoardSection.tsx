import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';
import { JOURNEY_STAGES } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

export function JourneyOfBoardSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const solderRef = useRef<HTMLDivElement>(null);
  const copperRef = useRef<HTMLDivElement>(null);
  const componentsRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = prefersReducedMotion();
  const activeStage = JOURNEY_STAGES[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const explode = self.progress;
          if (solderRef.current) solderRef.current.style.transform = `translateZ(${(explode * -70).toFixed(1)}px)`;
          if (copperRef.current) copperRef.current.style.transform = `translateZ(${(explode * -20).toFixed(1)}px)`;
          if (componentsRef.current) componentsRef.current.style.transform = `translateZ(${(explode * 65).toFixed(1)}px)`;
          if (veilRef.current) {
            veilRef.current.style.transform = `translateZ(${(explode * 140).toFixed(1)}px) scale(0.78)`;
            veilRef.current.style.opacity = explode > 0.75 ? '0.9' : '0';
          }
          const idx = Math.min(JOURNEY_STAGES.length - 1, Math.floor(self.progress * JOURNEY_STAGES.length));
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section aria-label="Journey of a Board" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
            From schematic to certified product
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {JOURNEY_STAGES.map((stage) => (
              <div key={stage.id} className="border border-[#E2E8F0] bg-white p-6">
                <div className="aspect-[4/3] overflow-hidden mb-5">
                  <ResilientImage
                    src={stage.image}
                    alt={stage.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-mono text-xs text-[#B45309]">{stage.num}</span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Journey of a Board — from design to certification"
      className="relative h-[520vh] bg-[#F8FAFC]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center gap-10 px-4 sm:px-8 md:flex-row md:items-center md:gap-20 lg:gap-24">
          {/* Exploded PCB layer stack */}
          <div
            aria-hidden="true"
            className="relative mx-auto h-[260px] w-full max-w-[380px] shrink-0 md:h-[340px] md:w-[38%]"
            style={{ perspective: '1200px' }}
          >
            <div
              className="relative h-full w-full"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'rotateX(52deg) rotateZ(-32deg)',
              }}
            >
              {/* Solder mask (base board) */}
              <div
                ref={solderRef}
                className="absolute inset-0 rounded-lg border border-[#1F6B52] bg-[#B45309] shadow-2xl"
              />
              {/* Copper trace layer */}
              <div
                ref={copperRef}
                className="absolute inset-[6%] rounded-md border border-[#B2693F]/40 bg-[#C89446]/90"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(38,50,65,0.35) 0 2px, transparent 2px 14px), repeating-linear-gradient(0deg, rgba(38,50,65,0.35) 0 2px, transparent 2px 14px)',
                }}
              />
              {/* Component layer */}
              <div ref={componentsRef} className="absolute inset-[6%] grid grid-cols-6 grid-rows-5 gap-2 p-3">
                {Array.from({ length: 14 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-sm border border-[#111215]/30 bg-[#0F172A]"
                    style={{ gridColumn: `${(i % 6) + 1} / span 1`, gridRow: `${Math.floor(i / 6) + 1} / span 1` }}
                  />
                ))}
              </div>
              {/* Facility veil showing current stage photo */}
              <div
                ref={veilRef}
                className="absolute inset-0 overflow-hidden rounded-lg opacity-0 md:opacity-100"
                style={{ opacity: 0 }}
              >
                <ResilientImage
                  src={activeStage.image}
                  alt={activeStage.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Stage copy */}
          <div className="relative md:flex-1">
            <div className="relative min-h-[180px] md:min-h-[220px]">
              {JOURNEY_STAGES.map((stage, i) => (
                <div
                  key={stage.id}
                  aria-hidden={i !== activeIndex}
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{ opacity: i === activeIndex ? 1 : 0 }}
                >
                  <span className="font-mono text-xs text-[#475569]">{stage.num} / 05</span>
                  <h2
                    className="mt-2 font-display font-bold tracking-tight text-[#0F172A] text-balance"
                    style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1.05 }}
                  >
                    {stage.title}
                  </h2>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-[#475569]">
                    {stage.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive stage index rail */}
            <div className="mt-10 flex flex-wrap items-center gap-2">
              {JOURNEY_STAGES.map((stage, i) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Jump to stage ${stage.num}: ${stage.title}`}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    i === activeIndex
                      ? 'border-[#B45309] bg-[#B45309] text-white font-semibold'
                      : i < activeIndex
                        ? 'border-[#B45309]/40 bg-[#B45309]/10 text-[#0F172A]'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#B45309]'
                  }`}
                >
                  <span>{stage.num}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
