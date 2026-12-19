export interface SpecPair {
  label: string;
  value: string;
}

interface SpecPairListProps {
  items: readonly SpecPair[];
  className?: string;
}

/**
 * Horizontal key–value specification rows separated only by 1px hairline borders.
 */
export function SpecPairList({ items, className = '' }: SpecPairListProps) {
  return (
    <dl className={`m-0 border-t border-[var(--border-hairline)] p-0 ${className}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-1 border-b border-[var(--border-hairline)] py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {item.label}
          </dt>
          <dd className="m-0 text-sm font-medium text-[var(--ink-primary)] sm:text-right">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
