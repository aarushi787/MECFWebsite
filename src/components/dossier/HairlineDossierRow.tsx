import type { ReactNode } from 'react';
import { useReveal } from '../../engine/reveal';

interface HairlineDossierRowProps {
  id?: string;
  index: string;
  title: string;
  meta: string;
  children: ReactNode;
}

/** Full-width hairline list entry for dense specs: a numbered heading, then its content, always visible. */
export function HairlineDossierRow({ id, index, title, meta, children }: HairlineDossierRowProps) {
  const rowRef = useReveal<HTMLElement>({ y: 14, duration: 0.38 });
  return (
    <section ref={rowRef} id={id} aria-label={title} className="scroll-mt-28 border-b border-[var(--border-hairline)] py-10 md:py-12">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
          <span className="shrink-0 font-mono text-xs text-[var(--accent-copper-ink)]">{index}</span>
          <h3 className="m-0 text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] md:text-3xl">{title}</h3>
        </div>
        <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] md:inline">
          {meta}
        </span>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}
