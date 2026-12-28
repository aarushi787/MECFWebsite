interface StandardsSkeletonProps {
  rows: number;
}

const BAR = 'animate-pulse rounded bg-[var(--border-hairline)] motion-reduce:animate-none';

/** Placeholder for the standards table (and the detail panel on large screens) while data loads. */
export function StandardsSkeleton({ rows }: StandardsSkeletonProps) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8">
      <span className="sr-only">Loading standards…</span>
      <div className="col-span-12 border-t border-[var(--border-hairline)] lg:col-span-7">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-4 border-b border-[var(--border-hairline)] px-4 py-4">
            <div className="min-w-0 flex-1">
              <div className={`h-4 w-2/5 ${BAR}`} />
              <div className={`mt-2.5 h-3 w-4/5 ${BAR}`} />
              <div className={`mt-2 h-3 w-1/4 lg:hidden ${BAR}`} />
            </div>
            <div className={`hidden h-3 w-1/5 lg:block ${BAR}`} />
            <div className={`hidden h-3 w-1/5 lg:block ${BAR}`} />
          </div>
        ))}
      </div>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="rounded-lg border border-[var(--border-hairline)] bg-white p-6">
          <div className={`h-4 w-1/3 ${BAR}`} />
          <div className={`mt-4 h-6 w-4/5 ${BAR}`} />
          <div className={`mt-4 h-3 w-1/2 ${BAR}`} />
          <div className={`mt-8 h-3 w-full ${BAR}`} />
          <div className={`mt-2.5 h-3 w-full ${BAR}`} />
          <div className={`mt-2.5 h-3 w-2/3 ${BAR}`} />
        </div>
      </div>
    </div>
  );
}
