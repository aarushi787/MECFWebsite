import { useId, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../motion/tokens';
import { ResilientImage } from './ResilientImage';

const RISE_PX = 18;
const RISE_S = 0.6;
const STEP_S = 0.09;

/** Same entrance as the home hero. With reduced motion everything is simply present. */
const rise = (isReduced: boolean, step: number) =>
  isReduced
    ? { initial: false as const }
    : {
        initial: { opacity: 0, y: RISE_PX },
        animate: { opacity: 1, y: 0 },
        transition: { duration: RISE_S, ease: EASE, delay: step * STEP_S },
      };

interface EditorialHeroProps {
  eyebrow: string;
  title: string;
  subtext: ReactNode;
  image: { src: string; alt: string; /** Tailwind object-position class. */ positionClass?: string };
  /** Optional extras under the description. */
  children?: ReactNode;
  /** Optional card overlapping the bottom edge: quick facts or filters. */
  strip?: ReactNode;
  /** Leaves room for something outside the hero that overlaps its bottom edge. */
  hasOverlap?: boolean;
}

/** Inner-page opener modelled on the home hero: copy on the left, a photograph fading in from the right. */
export function EditorialHero({ eyebrow, title, subtext, image, children, strip, hasOverlap = false }: EditorialHeroProps) {
  const isReduced = useReducedMotion() ?? false;
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="relative bg-[var(--canvas-hero)]">
      <div className="relative overflow-hidden">
        <div
          className={`page-container relative z-10 flex flex-col items-start justify-center py-10 md:py-12 lg:min-h-[520px] lg:py-14 ${
            strip || hasOverlap ? 'lg:pb-24' : ''
          }`}
        >
          <motion.p
            {...rise(isReduced, 0)}
            className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--brand-green)] sm:text-[13px]"
          >
            <span aria-hidden="true" className="h-px w-8 flex-none bg-[var(--brand-green)] sm:w-14" />
            {eyebrow}
          </motion.p>
          <motion.h1
            {...rise(isReduced, 1)}
            id={headingId}
            className="mt-5 text-balance text-[clamp(1.85rem,4.2vw,3.75rem)] font-black uppercase leading-[0.98] tracking-[-0.035em] text-[var(--ink-primary)] lg:max-w-[52%]"
          >
            {title}
          </motion.h1>
          <motion.div {...rise(isReduced, 2)} className="lg:max-w-[min(46%,40.6rem)]">
            <p className="mt-6 max-w-[40.6rem] text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg">{subtext}</p>
            {children}
          </motion.div>
        </div>

        {/* Below the copy on phones and tablets; the right of the hero from 1024px up. */}
        <figure className="relative z-0 m-0 h-[260px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%]">
          <ResilientImage
            src={image.src}
            alt={image.alt}
            loading="eager"
            fetchPriority="high"
            className={`h-full w-full object-cover ${image.positionClass ?? ''}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 bg-[linear-gradient(to_right,var(--canvas-hero)_0%,color-mix(in_srgb,var(--canvas-hero)_70%,transparent)_45%,transparent_100%)] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_bottom,var(--canvas-hero),transparent)] lg:hidden"
          />
        </figure>
      </div>

      {strip && <div className="page-container relative z-20 -mt-10 pb-8 md:-mt-12 md:pb-10">{strip}</div>}
    </section>
  );
}
