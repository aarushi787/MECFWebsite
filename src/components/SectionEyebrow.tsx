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
