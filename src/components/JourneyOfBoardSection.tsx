import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BOARD_JOURNEY } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';
import { DURATION, EASE, LAYOUT } from '../motion/tokens';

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
      className="lab-canvas relative w-full py-20 text-[var(--mecf-chamber-text)] md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--mecf-chamber-text)] sm:text-4xl">
            From raw schematic to NABL-certified hardware without leaving Pune.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--mecf-chamber-muted)] sm:text-base">
            Scroll through how a single PCB moves across MECF&rsquo;s operating partners &mdash;
            revealing and resolving invisible electromagnetic, thermal, and mechanical risks at
            every floor: four services, then the certified pass.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Sticky PCB visualizer — pure CSS sticky, so mobile just falls back to normal flow */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-[var(--mecf-chamber-line)] bg-white p-6 shadow-[var(--lab-shadow)]">
              <div className="flex items-center justify-between border-b border-[var(--mecf-chamber-line)] pb-4">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: currentStage.accentColor }}
                  />
                  <span className="font-mono text-xs font-semibold text-[var(--mecf-chamber-text)]">
                    Step {currentStage.step} / 05
                  </span>
                </div>
                <span
                  className="rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider transition-colors duration-300"
                  style={{
                    borderColor: `color-mix(in srgb, ${currentStage.accentColor} 40%, transparent)`,
                    backgroundColor: `color-mix(in srgb, ${currentStage.accentColor} 14%, transparent)`,
                    color: currentStage.accentColor,
                  }}
                >
                  {currentStage.badgeText}
                </span>
              </div>

              <div className="relative my-6 flex items-center justify-center rounded-xl border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber)] p-5">
                <svg viewBox="0 0 360 230" className="h-auto w-full max-w-[340px]" role="img" aria-label={`Stage ${currentStage.step}: ${currentStage.title}`}>
                  <defs>
                    <pattern id="pcbGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                      <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="360" height="230" fill="url(#pcbGrid)" rx="8" />

                  {/* Stage 04: vibration axis arrows */}
                  <g className="transition-opacity duration-500" opacity={activeIndex === 3 ? 1 : 0}>
                    <path d="M 24 65 L 24 165 M 18 73 L 24 65 L 30 73 M 18 157 L 24 165 L 30 157" stroke="#F08A6C" strokeWidth="1.8" fill="none" />
                    <path d="M 336 65 L 336 165 M 330 73 L 336 65 L 342 73 M 330 157 L 336 165 L 342 157" stroke="#F08A6C" strokeWidth="1.8" fill="none" />
                  </g>

                  <rect x="52" y="38" width="256" height="154" rx="10" fill="var(--mecf-chamber-raised)" stroke={currentStage.accentColor} strokeWidth="1.8" className="transition-colors duration-500" />

                  {[[64, 50], [296, 50], [64, 180], [296, 180]].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="4" fill="var(--mecf-chamber)" stroke="#64748B" strokeWidth="1.5" />
                  ))}

                  <g
                    key={`traces-${activeIndex}`}
                    stroke={activeIndex === 0 ? 'var(--mecf-cyan)' : '#334155'}
                    strokeWidth="2"
                    fill="none"
                    className="transition-colors duration-500"
                  >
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

                  <rect x="146" y="88" width="68" height="56" rx="6" fill="var(--mecf-chamber)" stroke={currentStage.accentColor} strokeWidth="1.6" />
                  <text x="180" y="119" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--mecf-chamber-text)" fontFamily="var(--font-mono)">
                    DUT CORE
                  </text>

                  <rect x="74" y="74" width="34" height="44" rx="4" fill="var(--mecf-chamber)" stroke="#475569" strokeWidth="1.2" />
                  <text x="91" y="99" textAnchor="middle" fontSize="8" fill="var(--mecf-chamber-muted)" fontFamily="var(--font-mono)">
                    SMPS
                  </text>

                  <rect x="256" y="78" width="36" height="74" rx="4" fill="var(--mecf-chamber)" stroke="#475569" strokeWidth="1.2" />
                  <text x="274" y="118" textAnchor="middle" fontSize="8" fill="var(--mecf-chamber-muted)" fontFamily="var(--font-mono)">
                    I/O
                  </text>

                  {(activeIndex === 0 || activeIndex === 1) && (
                    <g key={`rings-${activeIndex}`} fill="none" stroke={currentStage.accentColor}>
                      <circle cx="180" cy="116" r="44" strokeWidth="1.2" strokeDasharray="4 3" />
                      <circle className={animate ? 'field-pulse' : undefined} cx="180" cy="116" r="44" strokeWidth="1.2" />
                      <circle cx="91" cy="96" r="28" strokeWidth="1.1" strokeDasharray="3 3" />
                      <circle className={animate ? 'field-pulse' : undefined} cx="91" cy="96" r="28" strokeWidth="1.1" style={{ animationDelay: '0.6s' }} />
                    </g>
                  )}

                  {activeIndex === 2 && (
                    <g fill="none" stroke="var(--mecf-cyan)" strokeWidth="1.4">
                      <path d="M 120 26 Q 180 12 240 26" />
                      <path d="M 100 18 Q 180 0 260 18" opacity="0.6" />
                      <path d="M 120 204 Q 180 218 240 204" />
                    </g>
                  )}

                  {activeIndex === 3 && (
                    <circle cx="180" cy="116" r="54" fill="#F08A6C" fillOpacity="0.16" stroke="#F08A6C" strokeWidth="1.2" />
                  )}

                  {activeIndex === 4 && (
                    <g transform="translate(246, 157) scale(0.75)">
                      <circle cx="24" cy="24" r="22" fill="color-mix(in srgb, var(--mecf-cyan) 20%, var(--mecf-chamber))" stroke="var(--mecf-cyan)" strokeWidth="2" />
                      <path d="M 15 24 L 21 30 L 34 17" fill="none" stroke="var(--mecf-cyan)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  )}
                </svg>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[var(--mecf-chamber-muted)]">{currentStage.partner}</p>
                <div className="rounded-xl border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber)] p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--mecf-chamber-muted)]">
                    What becomes visible
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--mecf-chamber-text)]">
                    {currentStage.invisibleReveal}
                  </p>
                </div>

                {/* Vernier-scale stage scrubber: hairline ruler with a gliding active marker */}
                <div className="relative pt-3">
                  <div className="relative h-11">
                    <div className="absolute left-0 right-0 top-[10px] h-px -translate-y-1/2 bg-[var(--mecf-chamber-line)]" />
                    {BOARD_JOURNEY.map((stage, idx) => {
                      const leftPct = (idx / (BOARD_JOURNEY.length - 1)) * 100;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          aria-label={`Jump to stage ${stage.step}: ${stage.title}`}
                          onClick={() => cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                          className="absolute top-0 flex h-full -translate-x-1/2 cursor-pointer flex-col items-center gap-3 pt-[6px]"
                          style={{ left: `${leftPct}%` }}
                        >
                          {idx === activeIndex && (
                            <span className="pointer-events-none absolute inset-x-0 top-[10px] flex -translate-y-1/2 justify-center">
                              <motion.span
                                layoutId="journey-dot"
                                transition={LAYOUT}
                                className="h-2.5 w-2.5 rounded-full"
                                style={{
                                  backgroundColor: currentStage.accentColor,
                                  boxShadow: `0 0 0 4px color-mix(in srgb, ${currentStage.accentColor} 20%, transparent)`,
                                }}
                              />
                            </span>
                          )}
                          <span className={`h-2 w-px ${idx <= activeIndex ? 'bg-[var(--mecf-cyan)]' : 'bg-[var(--mecf-chamber-line)]'}`} />
                          <span className={`font-mono text-[9px] ${idx === activeIndex ? 'text-[var(--mecf-chamber-text)]' : 'text-[var(--mecf-chamber-muted)]'}`}>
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
                  className={`rounded-2xl border p-6 transition-all duration-300 sm:p-8 ${
                    isActive
                      ? 'bg-[var(--mecf-chamber-raised)] shadow-xl'
                      : 'border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber-raised)]/40 opacity-80'
                  }`}
                  style={isActive ? { borderColor: `color-mix(in srgb, ${stage.accentColor} 50%, transparent)` } : undefined}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-widest text-[var(--mecf-cyan)]">
                      Step {stage.step} &middot; {stage.floorTag}
                    </span>
                    <span className="whitespace-nowrap rounded-md border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber)] px-2.5 py-1 font-mono text-[11px] text-[var(--mecf-chamber-muted)]">
                      {stage.partner}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[var(--mecf-chamber-text)] sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--mecf-chamber-muted)] sm:text-base">
                    {stage.description}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {stage.metrics.map((m) => (
                      <div key={m.label} className="rounded-xl border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber)] px-4 py-3">
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--mecf-chamber-muted)]">
                          {m.label}
                        </dt>
                        <dd className="mt-0.5 font-mono text-xs font-semibold text-[var(--mecf-chamber-text)]">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {onBookStage && (
                    <button
                      type="button"
                      onClick={() => onBookStage(stage.title)}
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-cyan)] underline-offset-4 hover:text-white hover:underline cursor-pointer"
                    >
                      Schedule {stage.floorTag} Slot <span aria-hidden="true" className="arrow-shift inline-block">&rarr;</span>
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
