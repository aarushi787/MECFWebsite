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
  image: { src: string; alt: string; /** Tailwind object-position class. */ positionClass?: string; /** Keeps more of the photo solid, for pictures with people on the left. */ hasShortFade?: boolean };
  /** Optional extras under the description. */
  children?: ReactNode;
  /** Leaves room for something outside the hero that overlaps its bottom edge. */
  hasOverlap?: boolean;
}

/** Inner-page opener modelled on the home hero: copy on the left, a photograph fading in from the right. */
export function EditorialHero({ eyebrow, title, subtext, image, children, hasOverlap = false }: EditorialHeroProps) {
  const isReduced = useReducedMotion() ?? false;
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="relative bg-[var(--canvas-hero)]">
      <div className="relative overflow-hidden">
        <div
          className={`page-container relative z-10 flex flex-col items-start justify-center py-10 md:py-12 lg:min-h-[520px] lg:py-14 ${
            hasOverlap ? 'lg:pb-24' : ''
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
        <figure className={`relative z-0 m-0 h-[260px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%] [mask-image:linear-gradient(to_bottom,transparent,black_4rem)] ${
          image.hasShortFade
            ? 'lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.25)_12%,black_34%)]'
            : 'lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.08)_21%,rgb(0_0_0/0.45)_38%,black_62%)]'
        }`}>
          <ResilientImage
            src={image.src}
            alt={image.alt}
            loading="eager"
            fetchPriority="high"
            className={`h-full w-full object-cover ${image.positionClass ?? ''}`}
          />
        </figure>
      </div>

    </section>
  );
}
