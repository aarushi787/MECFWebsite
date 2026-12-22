import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ResilientImage } from './ResilientImage';
import { DURATION, EASE } from '../motion/tokens';

export interface PageHeroImage {
  src: string;
  alt: string;
  caption: string;
  /** Full Tailwind object-position class, e.g. "object-[50%_40%]" (written out so Tailwind scans it). */
  positionClass?: string;
}

interface PageHeroProps {
  eyebrow: string;
  /** Headline, including its trailing period. */
  title: string;
  subtext: ReactNode;
  actions?: ReactNode;
  image?: PageHeroImage;
}

/** Shared editorial hero for the inner pages: eyebrow, masked line-rise H1, short subtext, one framed photo. */
export function PageHero({ eyebrow, title, subtext, actions, image }: PageHeroProps) {
  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="page-container hero-y grid grid-cols-12 gap-x-6 gap-y-10 lg:items-center lg:gap-x-8">
        <div className={image ? 'col-span-12 lg:col-span-6' : 'col-span-12 lg:col-span-9'}>
          <p className="font-mono text-xs tracking-[0.12em] text-[var(--ink-muted)]">{eyebrow}</p>
          <h1 className="mt-4 overflow-hidden pb-1 font-sans text-[clamp(2.25rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--ink-primary)] text-balance">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: DURATION.base + 0.1, ease: EASE }}
            >
              {title}
            </motion.span>
          </h1>
          <p className="mt-5 max-w-[38rem] text-base leading-[1.65] text-[var(--ink-muted)] md:text-[17px]">{subtext}</p>
          {actions && <div className="page-hero-actions mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">{actions}</div>}
        </div>
        {image && (
          <figure className="col-span-12 m-0 lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--canvas-inset)] sm:aspect-[4/3]">
              <ResilientImage
                src={image.src}
                alt={image.alt}
                fetchPriority="high"
                className={`h-full w-full object-cover ${image.positionClass ?? 'object-center'}`}
              />
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
