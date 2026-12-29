/** Initials on a blueprint grid, used where a team member has no photograph yet. */
export function Monogram({ name, className = '' }: { name: string; className?: string }) {
  const words = name.replace(/^(Shri|Ms\.|Mr\.|Dr\.)\s+/, '').replace(/\./g, ' ').split(/\s+/).filter(Boolean);
  const initials = `${words[0]?.[0] ?? ''}${words.length > 1 ? words[words.length - 1][0] : ''}`.toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center bg-[linear-gradient(color-mix(in_srgb,var(--ink-primary)_8%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--ink-primary)_8%,transparent)_1px,transparent_1px)] bg-white bg-[size:16px_16px] font-mono font-medium tracking-[0.08em] text-[var(--ink-muted)] ${className}`}
    >
      {initials}
    </span>
  );
}
