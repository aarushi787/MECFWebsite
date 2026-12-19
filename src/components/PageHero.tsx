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
    <section className="border-b border-[var(--border-hairline)] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-14 md:px-12 md:py-20 lg:flex-row lg:items-center lg:gap-14 lg:py-24">
        <div className={image ? 'lg:w-1/2' : 'lg:w-3/4'}>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">{eyebrow}</p>
          <h1 className="mt-4 overflow-hidden pb-1 font-sans text-[clamp(2.25rem,4.4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] text-balance">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: DURATION.base + 0.1, ease: EASE }}
            >
              {title}
            </motion.span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">{subtext}</p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
        </div>
        {image && (
          <figure className="m-0 lg:w-1/2">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
              <ResilientImage
                src={image.src}
                alt={image.alt}
                fetchPriority="high"
                className={`h-full w-full object-cover ${image.positionClass ?? 'object-center'}`}
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-faint)]">
              {image.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
