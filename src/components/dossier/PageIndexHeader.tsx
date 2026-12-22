import type { ReactNode } from 'react';
import { StatusPill } from './StatusPill';

interface PageIndexHeaderProps {
  eyebrow: string;
  title: string;
  subtext: string;
  status?: string;
  actions?: ReactNode;
  image?: {
    src: string;
    alt: string;
    caption: string;
    positionClass?: string;
  };
}

/**
 * Uniform editorial page opener shared across MECF routes.
 * Pure white canvas, single hairline bottom rule, crisp shadowless photography.
 */
export function PageIndexHeader({
  eyebrow,
  title,
  subtext,
  status,
  actions,
  image,
}: PageIndexHeaderProps) {
  return (
    <section className="border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="page-container grid grid-cols-12 gap-x-6 gap-y-10 py-14 lg:items-end lg:gap-x-8 lg:py-20">
        <div className={image ? 'col-span-12 lg:col-span-7' : 'col-span-12 max-w-3xl'}>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
              {eyebrow}
            </p>
            {status && <StatusPill label={status} />}
          </div>

          <h1 className="mt-5 font-sans text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
            {subtext}
          </p>

          {actions && (
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              {actions}
            </div>
          )}
        </div>

        {image && (
          <figure className="col-span-12 m-0 lg:col-span-5">
            <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
              <img
                src={image.src}
                alt={image.alt}
                loading="eager"
                decoding="async"
                className={`aspect-[16/10] w-full object-cover ${image.positionClass ?? 'object-center'}`}
              />
            </div>
            <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              {image.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
