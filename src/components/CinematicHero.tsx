import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LAB_DOSSIERS } from '../data/labDossiers';
import { EASE } from '../motion/tokens';
import { ResilientImage } from './ResilientImage';
import { GoalStrip } from './GoalStrip';
import { TunnelStage } from './hero/TunnelStage';

interface CinematicHeroProps {
  onNavigate: (pageId: string) => void;
}

const LINE_RISE_S = 0.55;
const LINE_STAGGER_S = 0.09;
const HEADLINE_LINES = ['From raw schematic to', 'NABL-certified hardware', 'without leaving Pune.'] as const;

const CHAMBER = LAB_DOSSIERS.find((d) => d.slug === 'emi-emc') ?? LAB_DOSSIERS[LAB_DOSSIERS.length - 1];

const EYEBROW_CLASS = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const EYEBROW_COPPER = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]';

/**
 * Calm Swiss-editorial split hero: claim on the left, a CSS-3D tunnel through the four labs
 * on desktop (with real 10 m chamber photo fallback on mobile), and a hairline four-lab index beneath.
 */
export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="MECF — From raw schematic to NABL-certified hardware without leaving Pune"
      className="flex min-h-[calc(100vh-72px)] flex-col bg-white"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-8 md:px-12 lg:pt-10">
        <div className="flex flex-1 flex-col justify-center gap-10 py-8 lg:flex-row lg:items-center lg:gap-12 lg:py-10">
          <div className="lg:w-[48%]">
            <p className={EYEBROW_COPPER}>MCCIA Electronic Cluster Foundation</p>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl lg:text-[2.75rem] xl:text-[3.1rem]">
              {HEADLINE_LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: LINE_RISE_S, ease: EASE, delay: i * LINE_STAGGER_S }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--ink-muted)]">
              Design, diagnose, stress and certify under one roof in Pune. A 10&nbsp;m semi-anechoic
              chamber and ISO/IEC&nbsp;17025 test labs, open to every industry on a pay-per-use basis.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button type="button" onClick={() => onNavigate('contact')} className="btn-primary">
                Book a test slot <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('compliance')}
                className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-hairline)] underline-offset-[6px] transition-colors hover:decoration-[var(--accent-copper)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)]"
              >
                Find a standard &rarr;
              </button>
            </div>
          </div>

          {/* Desktop: 3D tunnel through the four labs, drawn directly on the white canvas */}
          <div className="hidden lg:flex lg:w-[52%]">
            <TunnelStage scroll={scrollYProgress} isReduced={isReduced} />
          </div>

          {/* Mobile / Tablet fallback: Depth-layered real 10 m chamber photo */}
          <figure className="relative lg:hidden">
            <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
              <ResilientImage
                src={CHAMBER.photo}
                alt={CHAMBER.photoAlt}
                loading="eager"
                fetchPriority="high"
                fallbackTitle="10 m semi-anechoic chamber"
                className={`aspect-[4/3] w-full object-cover ${CHAMBER.photoPosition}`}
              />
            </div>
            <figcaption className={`${EYEBROW_CLASS} mt-3 normal-case tracking-[0.04em]`}>
              10&nbsp;m semi-anechoic chamber &middot; EMI/EMC Lab, second floor
            </figcaption>
          </figure>
        </div>

        <GoalStrip onNavigate={onNavigate} />
      </div>
    </section>
  );
}
