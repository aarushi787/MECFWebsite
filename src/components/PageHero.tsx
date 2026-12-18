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
    <section className="border-b border-[#E5E5E0] bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-10 md:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className={image ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">{eyebrow}</p>
          <h1 className="mt-4 overflow-hidden pb-1 font-sans text-[clamp(2.25rem,4.4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--lab-ink)] text-balance">
            <motion.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: 0 }}
              transition={{ duration: DURATION.base + 0.1, ease: EASE }}
            >
              {title}
            </motion.span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B] md:text-lg">{subtext}</p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
        </div>
        {image && (
          <figure className="m-0 lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
              <ResilientImage
                src={image.src}
                alt={image.alt}
                fetchPriority="high"
                className={`h-full w-full object-cover ${image.positionClass ?? 'object-center'}`}
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
              {image.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
