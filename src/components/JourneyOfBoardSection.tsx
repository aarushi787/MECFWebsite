import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { BOARD_JOURNEY } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';
import { DURATION, EASE, LAYOUT } from '../motion/tokens';
import { SectionEyebrow } from './SectionEyebrow';

const AMBER = 'var(--accent-copper)';
const SAGE = 'var(--status-pass)';
const INK = 'var(--ink-primary)';
const MUTED = 'var(--ink-muted)';
const TRACE_IDLE = 'var(--ink-faint)';

const TRACE_PATHS = [
  'M 95 85 L 145 85 L 160 100',
  'M 95 105 L 138 105 L 152 115',
  'M 208 105 L 255 105 L 270 90',
  'M 208 125 L 250 125 L 265 145',
  'M 180 142 L 180 172 L 225 172',
] as const;
const TRACE_STAGGER_S = 0.06;
/** What leaves the building after the last stage. */
const REPORT_PACK = ['NABL ISO/IEC 17025 test report', 'Calibrated instrument traceability', 'Formal compliance report'] as const;
const REPORT_MARKS = ['BIS', 'CE', 'FCC', 'MIL-STD'] as const;
/** Fraction of the viewport height where the active stage is read. */
const READING_LINE = 0.5;

export function JourneyOfBoardSection() {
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
      className="relative w-full bg-[var(--canvas-inset)] py-16 text-[var(--ink-primary)] lg:py-24"
    >
      <div className="page-container">
        <div className="max-w-3xl">
          <SectionEyebrow>Journey of a board</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
            One board, four floors, one certified pass.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            Scroll through how a single PCB moves across MECF&rsquo;s operating partners &mdash;
            revealing and resolving invisible electromagnetic, thermal, and mechanical risks at
            every floor: four services, then the certified pass.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 lg:items-start lg:gap-x-8">
          {/* Sticky PCB visualiser: pure CSS sticky, so mobile falls back to normal flow */}
          <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-lg border border-[var(--border-hairline)] bg-white p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  Stage {currentStage.step} / 05
                </span>
                <span
                  className={`font-mono text-xs uppercase tracking-[0.14em] ${isFinal ? 'text-[var(--status-pass)]' : 'text-[var(--ink-muted)]'}`}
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

                  <rect x="52" y="38" width="256" height="154" rx="8" fill="var(--canvas-inset)" stroke={isFinal ? SAGE : 'var(--line-strong)'} strokeWidth="1.5" className="transition-colors duration-500" />

                  {[[64, 50], [296, 50], [64, 180], [296, 180]].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="4" fill="var(--canvas)" stroke="var(--line-strong)" strokeWidth="1.2" />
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

                  <rect x="146" y="88" width="68" height="56" rx="6" fill="var(--canvas)" stroke={isFinal ? SAGE : INK} strokeWidth="1.5" className="transition-colors duration-500" />
                  <text x="180" y="106" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK} fontFamily="var(--font-mono)">
                    DUT CORE
                  </text>

                  <rect x="74" y="74" width="34" height="44" rx="4" fill="var(--canvas)" stroke="var(--line-strong)" strokeWidth="1.2" />
                  <text x="91" y="99" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="var(--font-mono)">
                    SMPS
                  </text>

                  <rect x="256" y="78" width="36" height="74" rx="4" fill="var(--canvas)" stroke="var(--line-strong)" strokeWidth="1.2" />
                  <text x="274" y="118" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="var(--font-mono)">
                    I/O
                  </text>

                  {(activeIndex === 0 || activeIndex === 1) && (
                    <g key={`rings-${activeIndex}`} fill="none" stroke={AMBER}>
                      <circle cx="180" cy="116" r="44" strokeWidth="1" strokeDasharray="4 3" />
                      <circle className={animate ? 'field-pulse' : undefined} cx="180" cy="116" r="44" strokeWidth="1" />
                      <circle cx="91" cy="96" r="28" strokeWidth="1" strokeDasharray="3 3" />
                      <circle className={animate ? 'field-pulse field-pulse-delayed' : undefined} cx="91" cy="96" r="28" strokeWidth="1" />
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
                      <circle cx="180" cy="127" r="12" fill="var(--status-pass-tint)" stroke={SAGE} strokeWidth="1.5" />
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
                <p className="text-xs font-medium text-[var(--ink-muted)]">{currentStage.partner}</p>
                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">What becomes visible</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">{currentStage.invisibleReveal}</p>
                </div>

                {/* Hairline stage scrubber with a gliding active marker */}
                <div className="relative pt-2">
                  <div className="relative h-11">
                    <div className="absolute left-0 right-0 top-[10px] h-px -translate-y-1/2 bg-[var(--border-hairline)]" />
                    {BOARD_JOURNEY.map((stage, idx) => {
                      const leftPct = (idx / (BOARD_JOURNEY.length - 1)) * 100;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          aria-label={`Jump to stage ${stage.step}: ${stage.title}`}
                          onClick={() => cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                          className="absolute top-0 flex h-full w-11 -translate-x-1/2 cursor-pointer flex-col items-center gap-3 pt-[6px]"
                          style={{ left: `${leftPct}%` }}
                        >
                          {idx === activeIndex && (
                            <span className="pointer-events-none absolute inset-x-0 top-[10px] flex -translate-y-1/2 justify-center">
                              <motion.span
                                layoutId="journey-dot"
                                transition={LAYOUT}
                                className={`h-2.5 w-2.5 rounded-full ${isFinal ? 'bg-[var(--status-pass)]' : 'bg-[var(--accent-copper)]'}`}
                              />
                            </span>
                          )}
                          <span className={`h-2 w-px ${idx <= activeIndex ? 'bg-[var(--ink-primary)]' : 'bg-[var(--border-hairline)]'}`} />
                          <span className={`font-mono text-[11px] ${idx === activeIndex ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)]'}`}>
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

          <div className="col-span-12 space-y-6 lg:col-span-7 lg:min-w-0">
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
                  className={`scroll-mt-28 border-l py-2 pl-6 transition-[border-color,opacity] duration-300 sm:pl-8 ${
                    isActive ? 'border-l-[var(--accent-copper)]' : 'border-l-[var(--border-hairline)] opacity-60'
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    Stage {stage.step} &middot; {stage.floorTag}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">{stage.description}</p>

                  {stage.photo && (
                    <figure className="m-0 mt-5 aspect-[16/9] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
                      <img
                        src={stage.photo}
                        alt={stage.photoAlt ?? ''}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </figure>
                  )}

                  {!stage.photo && index === BOARD_JOURNEY.length - 1 && (
                    <figure aria-label="What you leave with" className="m-0 mt-5 rounded-lg border border-[var(--border-hairline)] bg-white p-6">
                      <figcaption className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">What you leave with</figcaption>
                      <ul className="m-0 mt-4 list-none p-0">
                        {REPORT_PACK.map((item) => (
                          <li key={item} className="flex items-center gap-3 border-t border-[var(--border-hairline)] py-3 text-sm font-medium text-[var(--ink-primary)]">
                            <CheckCircle2 className="h-4 w-4 flex-none text-[var(--brand-green)]" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <ul aria-label="Approvals supported" className="m-0 flex list-none flex-wrap gap-2 border-t border-[var(--border-hairline)] p-0 pt-4">
                        {REPORT_MARKS.map((mark) => (
                          <li key={mark} className="rounded-md border border-[var(--brand-green)] px-3 py-1 font-mono text-xs font-medium text-[var(--brand-green)]">
                            {mark}
                          </li>
                        ))}
                      </ul>
                    </figure>
                  )}

                  <dl className="m-0 mt-5 flex flex-col border-t border-[var(--border-hairline)] sm:flex-row">
                    {stage.metrics.map((m, mi) => (
                      <div key={m.label} className={`py-3 sm:flex-1 ${mi > 0 ? 'sm:border-l sm:border-[var(--border-hairline)] sm:pl-5' : ''}`}>
                        <dt className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">{m.label}</dt>
                        <dd className="mt-1 font-mono text-sm font-medium text-[var(--ink-primary)]">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
