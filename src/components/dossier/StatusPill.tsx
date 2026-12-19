interface StatusPillProps {
  label: string;
}

/**
 * Minimal monospace status indicator strictly reserved for verified
 * NABL / ISO/IEC 17025 / PASS states (--status-pass).
 */
export function StatusPill({ label }: StatusPillProps) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--status-pass)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-pass)]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
