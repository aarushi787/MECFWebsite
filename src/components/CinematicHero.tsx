import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE } from '../motion/tokens';
import { HeroCredibilityPanel } from './hero/HeroCredibilityPanel';
import { ResilientImage } from './ResilientImage';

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
 * Left-aligned editorial hero on the light canvas: eyebrow, a two-line navy headline and description
 * over a laboratory photograph (probes above a PCB) that fades in from the right. A credibility panel overlaps the
 * photograph's bottom edge. The photograph lives in one <figure>, so it can be swapped without touching the copy.
 */
export function CinematicHero({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  const isReduced = useReducedMotion() ?? false;

  return (
    <section
      id="top"
      aria-label="MCCIA Electronic Cluster Foundation — Engineering the future of electronics"
      className="relative bg-[var(--canvas-hero)]"
    >
      <div className="relative overflow-hidden">
        <div className="page-container relative z-10 flex flex-col items-start justify-center py-10 md:py-12 lg:min-h-[560px] lg:py-14 lg:pb-24">
          <motion.p
            {...rise(isReduced, 0)}
            className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-green)] sm:text-[13px] sm:tracking-[0.18em]"
          >
            <span aria-hidden="true" className="h-px w-8 flex-none bg-[var(--brand-green)] sm:w-14" />
            MCCIA Electronic Cluster Foundation · Pune, India
          </motion.p>

          <motion.h1
            {...rise(isReduced, 1)}
            className="mt-5 text-[clamp(1.85rem,4.6vw,4.25rem)] font-black uppercase leading-[0.98] tracking-[-0.035em] text-[var(--ink-primary)]"
          >
            <span className="sm:block">Engineering the future</span> <span className="sm:block">of electronics.</span>
          </motion.h1>

          <motion.p
            initial={false}
            className="mt-6 max-w-[40.6rem] text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg lg:max-w-[min(60%,40.6rem)] lg:text-[clamp(1rem,1.35vw,1.25rem)]"
          >
            Advancing electronics through precision engineering, testing, research and industry collaboration.
          </motion.p>

          <motion.div {...rise(isReduced, 2)} className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => onNavigate('contact')} className="btn-primary">
              Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-md border border-[var(--brand-green)] bg-white px-6 text-sm font-semibold text-[var(--brand-green)] transition-colors hover:bg-[color-mix(in_srgb,var(--brand-green)_8%,white)]"
            >
              Explore capabilities
            </button>
          </motion.div>
        </div>

        {/* Below the copy on phones and tablets; full-bleed behind it from 1024px up. The left of the photo is pale haze, kept calm for the copy. */}
        <figure className="relative z-0 m-0 h-[280px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:absolute lg:inset-0 lg:h-auto">
          <ResilientImage
            src="/assets/images/hero/mecf-hero-lab.webp"
            alt="Precision metal test probes positioned above a green circuit board with electronic components, in a softly blurred laboratory"
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-[85%_60%] lg:object-[100%_45%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/3 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--canvas-hero)_92%,transparent)_0%,color-mix(in_srgb,var(--canvas-hero)_70%,transparent)_55%,transparent_100%)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_bottom,var(--canvas-hero),transparent)] lg:hidden"
          />
        </figure>
      </div>

      <div className="page-container relative z-20 -mt-16 pb-8 md:-mt-20 md:pb-10">
        <HeroCredibilityPanel />
      </div>
    </section>
  );
}
