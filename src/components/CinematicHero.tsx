import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE } from '../motion/tokens';
import { CircuitTraces } from './hero/CircuitTraces';
import { PartnerLogoStrip } from './hero/PartnerLogoStrip';
import { ResilientImage } from './ResilientImage';

interface CinematicHeroProps {
  onNavigate: (pageId: string) => void;
}

const FOCUS_RING = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)]';
const BUTTON_BASE = `group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold transition-[filter,background-color,box-shadow] duration-200 sm:min-w-[13.5rem] ${FOCUS_RING}`;

const RISE_PX = 18;
const RISE_S = 0.6;
const STEP_S = 0.09;

/** Entrance: each block fades up in sequence. With reduced motion everything is simply present. */
const rise = (isReduced: boolean, step: number) =>
  isReduced
    ? { initial: false as const }
    : {
        initial: { opacity: 0, y: RISE_PX },
        animate: { opacity: 1, y: 0 },
        transition: { duration: RISE_S, ease: EASE, delay: step * STEP_S },
      };

/**
 * Centred editorial hero on the off-white canvas: green eyebrow, a two-line navy headline, two actions,
 * and a static processor visual over a full-width motherboard, with delicate green traces behind.
 */
export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isReduced = useReducedMotion() ?? false;

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="MCCIA Electronic Cluster Foundation — Engineering the future of electronics"
      className="relative overflow-hidden bg-[var(--canvas-hero)]"
    >
      <CircuitTraces isReduced={isReduced} />

      <div className="page-container relative z-10 flex flex-col items-center pt-4 text-center md:pt-5 lg:pt-6">
        <motion.h1
          {...rise(isReduced, 0)}
          className="mt-2 max-w-6xl text-balance text-[clamp(1.75rem,4vw,3.5rem)] font-black uppercase leading-[0.96] tracking-[-0.04em] text-[var(--ink-primary)]"
        >
          <span className="sm:block">Engineering the future</span> <span className="sm:block">of electronics.</span>
        </motion.h1>

        <motion.p
          {...rise(isReduced, 1)}
          className="mt-3 max-w-3xl text-[15px] leading-snug text-[var(--ink-primary)] md:text-[clamp(0.95rem,1.2vw,1.125rem)]"
        >
          Advancing electronics through precision engineering, testing, research
          <br className="hidden md:block" /> and industry collaboration.
        </motion.p>

        <motion.div
          {...rise(isReduced, 2)}
          className="mt-4 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
        >
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className={`${BUTTON_BASE} border border-[var(--brand-green)] bg-[var(--brand-green)] text-white hover:brightness-110 hover:shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--brand-green)_70%,transparent)]`}
          >
            Explore Capabilities{' '}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={`${BUTTON_BASE} border border-[var(--brand-green)] bg-transparent text-[color-mix(in_srgb,var(--brand-green)_72%,var(--ink-primary))] hover:bg-[color-mix(in_srgb,var(--brand-green)_8%,transparent)]`}
          >
            Discover MECF
          </button>
        </motion.div>
      </div>

      {/* The source photo is 1365px wide, so the height is capped to avoid stretching it on wide screens. */}
      <figure className="relative z-0 m-0 mt-2 h-[240px] w-full overflow-hidden sm:h-[300px] md:-mt-4 lg:h-[360px] xl:h-[400px]">
        {/* Soft fade from the page canvas into the photo, so there is no hard edge under the text. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[42%] bg-[linear-gradient(to_bottom,var(--canvas-hero)_0%,color-mix(in_srgb,var(--canvas-hero)_55%,transparent)_40%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[20%] bottom-1 z-10 h-12 rounded-[50%] bg-[color-mix(in_srgb,var(--glow-cyan)_40%,transparent)] blur-2xl"
        />
        <ResilientImage
          src="/assets/images/hero/mecf-static-processor.webp"
          alt="Exploded processor package floating above a circuit board with fine gold pins and cyan light between the layers"
          loading="eager"
          fetchPriority="high"
          className="relative z-20 h-full w-full scale-[1.03] object-cover object-center"
        />
      </figure>

      <PartnerLogoStrip />

    </section>
  );
}
