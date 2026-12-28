import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ResilientImage } from './ResilientImage';
import { DURATION, EASE } from '../motion/tokens';
import { ParallaxFrame } from '../motion/ParallaxFrame';
import { PAGE_H1_CLASS, SectionEyebrow } from './SectionEyebrow';
import { CircuitTraceDecor } from './CircuitTraceDecor';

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
  /** Replaces the photo, e.g. a diagram. */
  visual?: ReactNode;
  /** Cool, desaturated grade for warm daylight photographs. */
  isCoolGraded?: boolean;
}

/** Shared editorial hero for the inner pages: eyebrow, masked line-rise H1, short subtext, one framed photo. */
export function PageHero({ eyebrow, title, subtext, actions, image, visual, isCoolGraded = false }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
      <CircuitTraceDecor />
      <div className="page-container hero-y relative grid grid-cols-12 gap-x-6 gap-y-10 lg:items-center lg:gap-x-8">
        <div className={image || visual ? 'col-span-12 lg:col-span-6' : 'col-span-12 lg:col-span-9'}>
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className={`mt-4 overflow-hidden pb-1 ${PAGE_H1_CLASS}`}>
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
        {visual && <div className="col-span-12 lg:col-span-6">{visual}</div>}
        {image && (
          <figure className="col-span-12 m-0 lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-[var(--canvas-inset)] sm:aspect-[4/3]">
              <ParallaxFrame>
                <ResilientImage
                  src={image.src}
                  alt={image.alt}
                  fetchPriority="high"
                  className={`h-full w-full object-cover ${isCoolGraded ? 'saturate-[0.55]' : ''} ${image.positionClass ?? 'object-center'}`}
                />
              </ParallaxFrame>
              {isCoolGraded && (
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[var(--ink-primary)] opacity-[0.12] mix-blend-multiply" />
              )}
            </div>
          </figure>
        )}
      </div>
    </section>
  );
}
