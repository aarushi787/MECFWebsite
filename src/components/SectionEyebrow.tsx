/** Shared H1 for every inner page, so size and weight no longer drift page to page. */
export const PAGE_H1_CLASS =
  'font-sans text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)] text-balance';

interface SectionEyebrowProps {
  readonly children: string;
  readonly isCentered?: boolean;
}

/** The hero's eyebrow: tracked uppercase brand green with a short leading line. */
export function SectionEyebrow({ children, isCentered = false }: SectionEyebrowProps) {
  return (
    <p
      className={`m-0 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--brand-green)] ${
        isCentered ? 'justify-center' : ''
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 flex-none bg-[var(--brand-green)] sm:w-10" />
      {children}
    </p>
  );
}
