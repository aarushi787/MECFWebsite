import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BOARD_JOURNEY } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';
import { DURATION, EASE, LAYOUT } from '../motion/tokens';

const AMBER = '#D88A45';
const SAGE = '#2F6F52';
const INK = '#0B162C';
const MUTED = '#52525B';
const TRACE_IDLE = '#A1A1AA';

const TRACE_PATHS = [
  'M 95 85 L 145 85 L 160 100',
  'M 95 105 L 138 105 L 152 115',
  'M 208 105 L 255 105 L 270 90',
  'M 208 125 L 250 125 L 265 145',
  'M 180 142 L 180 172 L 225 172',
] as const;
const TRACE_STAGGER_S = 0.06;
/** Fraction of the viewport height where the active stage is read. */
const READING_LINE = 0.5;

interface JourneyOfBoardSectionProps {
  onBookStage?: (stageTitle: string) => void;
}

export function JourneyOfBoardSection({ onBookStage }: JourneyOfBoardSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const currentStage = BOARD_JOURNEY[activeIndex] ?? BOARD_JOURNEY[0];
  const animate = !prefersReducedMotion();
  const isFinal = activeIndex === BOARD_JOURNEY.length - 1;

  // One source of truth for the readout, the scrubber and the active card border: the card whose
  // centre is nearest the reading line, re-evaluated on every frame the page scrolls.
  useEffect(() => {
    let frame = 0;
    const pick = () => {
      frame = 0;
      const readingLine = window.innerHeight * READING_LINE;
      let best = 0;
      let bestDistance = Infinity;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - readingLine);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = idx;
        }
      });
      setActiveIndex(best);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      aria-label="Journey of a Board — four services and a certified pass under one roof"
      className="relative w-full bg-[#FAFAF9] py-20 text-[#0B162C] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Journey of a board</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] sm:text-4xl">
            From raw schematic to NABL-certified hardware without leaving Pune.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B]">
            Scroll through how a single PCB moves across MECF&rsquo;s operating partners &mdash;
            revealing and resolving invisible electromagnetic, thermal, and mechanical risks at
            every floor: four services, then the certified pass.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Sticky PCB visualiser: pure CSS sticky, so mobile falls back to normal flow */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-lg border border-[#E5E5E0] bg-white p-6">
              <div className="flex items-center justify-between border-b border-[#E5E5E0] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#0B162C]">
                  Stage {currentStage.step} / 05
                </span>
                <span
                  className="font-mono text-xs uppercase tracking-[0.14em]"
                  style={{ color: isFinal ? SAGE : MUTED }}
                >
                  {currentStage.badgeText}
                </span>
              </div>

              <div className="my-6 flex items-center justify-center">
                <svg viewBox="0 0 360 230" className="h-auto w-full max-w-[340px]" role="img" aria-label={`Stage ${currentStage.step}: ${currentStage.title}`}>
                  {/* Stage 04: vibration axis arrows */}
                  <g className="transition-opacity duration-500" opacity={activeIndex === 3 ? 1 : 0}>
                    <path d="M 24 65 L 24 165 M 18 73 L 24 65 L 30 73 M 18 157 L 24 165 L 30 157" stroke={AMBER} strokeWidth="1.5" fill="none" />
                    <path d="M 336 65 L 336 165 M 330 73 L 336 65 L 342 73 M 330 157 L 336 165 L 342 157" stroke={AMBER} strokeWidth="1.5" fill="none" />
                  </g>

                  <rect x="52" y="38" width="256" height="154" rx="8" fill="#FAFAF9" stroke={isFinal ? SAGE : '#D4D4CF'} strokeWidth="1.5" className="transition-colors duration-500" />

                  {[[64, 50], [296, 50], [64, 180], [296, 180]].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="4" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1.2" />
                  ))}

                  <g key={`traces-${activeIndex}`} stroke={isFinal ? SAGE : activeIndex === 0 ? AMBER : TRACE_IDLE} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {TRACE_PATHS.map((d, i) => (
                      <motion.path
                        key={d}
                        d={d}
                        initial={animate ? { pathLength: 0 } : false}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: DURATION.slow, ease: EASE, delay: i * TRACE_STAGGER_S }}
                      />
                    ))}
                  </g>

                  <rect x="146" y="88" width="68" height="56" rx="6" fill="#FFFFFF" stroke={isFinal ? SAGE : INK} strokeWidth="1.5" className="transition-colors duration-500" />
                  <text x="180" y="106" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK} fontFamily="var(--font-mono)">
                    DUT CORE
                  </text>

                  <rect x="74" y="74" width="34" height="44" rx="4" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1.2" />
                  <text x="91" y="99" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="var(--font-mono)">
                    SMPS
                  </text>

                  <rect x="256" y="78" width="36" height="74" rx="4" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1.2" />
                  <text x="274" y="118" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="var(--font-mono)">
                    I/O
                  </text>

                  {(activeIndex === 0 || activeIndex === 1) && (
                    <g key={`rings-${activeIndex}`} fill="none" stroke={AMBER}>
                      <circle cx="180" cy="116" r="44" strokeWidth="1" strokeDasharray="4 3" />
                      <circle className={animate ? 'field-pulse' : undefined} cx="180" cy="116" r="44" strokeWidth="1" />
                      <circle cx="91" cy="96" r="28" strokeWidth="1" strokeDasharray="3 3" />
                      <circle className={animate ? 'field-pulse' : undefined} cx="91" cy="96" r="28" strokeWidth="1" style={{ animationDelay: '0.6s' }} />
                    </g>
                  )}

                  {activeIndex === 2 && (
                    <g fill="none" stroke={INK} strokeWidth="1.2">
                      <path d="M 120 26 Q 180 12 240 26" />
                      <path d="M 100 18 Q 180 0 260 18" opacity="0.5" />
                      <path d="M 120 204 Q 180 218 240 204" />
                    </g>
                  )}

                  {activeIndex === 3 && (
                    <circle cx="180" cy="116" r="54" fill={AMBER} fillOpacity="0.1" stroke={AMBER} strokeWidth="1" />
                  )}

                  {isFinal && (
                    <g>
                      <circle cx="180" cy="127" r="12" fill="#ECFDF3" stroke={SAGE} strokeWidth="1.5" />
                      <motion.path
                        d="M 174 127 L 178.5 131.5 L 187 122.5"
                        fill="none"
                        stroke={SAGE}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={animate ? { pathLength: 0 } : false}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: DURATION.base, ease: EASE, delay: 0.3 }}
                      />
                    </g>
                  )}
                </svg>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-medium text-[#52525B]">{currentStage.partner}</p>
                <div className="border-t border-[#E5E5E0] pt-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">What becomes visible</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B162C]">{currentStage.invisibleReveal}</p>
                </div>

                {/* Hairline stage scrubber with a gliding active marker */}
                <div className="relative pt-2">
                  <div className="relative h-11">
                    <div className="absolute left-0 right-0 top-[10px] h-px -translate-y-1/2 bg-[#E5E5E0]" />
                    {BOARD_JOURNEY.map((stage, idx) => {
                      const leftPct = (idx / (BOARD_JOURNEY.length - 1)) * 100;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          aria-label={`Jump to stage ${stage.step}: ${stage.title}`}
                          onClick={() => cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                          className="absolute top-0 flex h-full w-8 -translate-x-1/2 cursor-pointer flex-col items-center gap-3 pt-[6px]"
                          style={{ left: `${leftPct}%` }}
                        >
                          {idx === activeIndex && (
                            <span className="pointer-events-none absolute inset-x-0 top-[10px] flex -translate-y-1/2 justify-center">
                              <motion.span
                                layoutId="journey-dot"
                                transition={LAYOUT}
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: isFinal ? SAGE : AMBER }}
                              />
                            </span>
                          )}
                          <span className={`h-2 w-px ${idx <= activeIndex ? 'bg-[#0B162C]' : 'bg-[#E5E5E0]'}`} />
                          <span className={`font-mono text-[10px] ${idx === activeIndex ? 'text-[#0B162C]' : 'text-[#52525B]'}`}>
                            {stage.step}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {BOARD_JOURNEY.map((stage, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={stage.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  data-stage-index={index}
                  aria-current={isActive ? 'step' : undefined}
                  className={`border-l py-2 pl-6 transition-[border-color,opacity] duration-300 sm:pl-8 ${
                    isActive ? 'border-l-[#D88A45]' : 'border-l-[#E5E5E0] opacity-60'
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">
                    Stage {stage.step} &middot; {stage.floorTag}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[#0B162C] sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#52525B]">{stage.description}</p>

                  <dl className="mt-5 grid grid-cols-1 border-t border-[#E5E5E0] sm:grid-cols-2">
                    {stage.metrics.map((m, mi) => (
                      <div key={m.label} className={`py-3 ${mi > 0 ? 'sm:border-l sm:border-[#E5E5E0] sm:pl-5' : ''}`}>
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">{m.label}</dt>
                        <dd className="mt-1 font-mono text-sm font-medium text-[#0B162C]">{m.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {onBookStage && (
                    <button
                      type="button"
                      onClick={() => onBookStage(stage.title)}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#8A4F16] underline-offset-4 hover:text-[#0B162C] hover:underline"
                    >
                      Enquire about this stage
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
