import type { ReactNode } from 'react';
import { SectionEyebrow } from './SectionEyebrow';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  /** Set when a section points at the heading with aria-labelledby. */
  id?: string;
  intro?: ReactNode;
  className?: string;
}

/** The one section opener for inner pages: eyebrow, h2 and optional intro at a single scale. */
export function SectionHeading({ eyebrow, title, id, intro, className = 'max-w-3xl' }: SectionHeadingProps) {
  return (
    <div className={className}>
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <h2
        id={id}
        className="mt-4 text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-[var(--ink-primary)] md:text-4xl"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">{intro}</p>}
    </div>
  );
}
