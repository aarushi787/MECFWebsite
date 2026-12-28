import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
}

type PageItem = number | 'gap-start' | 'gap-end';

/** Page numbers to show: first, last, and a window around the current page. */
function pageItems(page: number, pageCount: number): PageItem[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
  const start = Math.max(2, page - 1);
  const end = Math.min(pageCount - 1, page + 1);
  const items: PageItem[] = [1];
  if (start > 2) items.push('gap-start');
  for (let n = start; n <= end; n += 1) items.push(n);
  if (end < pageCount - 1) items.push('gap-end');
  items.push(pageCount);
  return items;
}

const BUTTON =
  'flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-md border border-[var(--border-hairline)] px-3 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--canvas-inset)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent';

export function Pagination({ page, pageCount, total, pageSize, onChange }: PaginationProps) {
  if (pageCount <= 1) return null;
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <nav
      aria-label="Standards pagination"
      className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between"
    >
      <p className="font-mono text-xs text-[var(--ink-muted)]" aria-live="polite">
        {first}–{last} of {total}
      </p>
      <div className="flex items-center gap-2">
        <button type="button" className={BUTTON} onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page">
          <ChevronLeft aria-hidden="true" className="h-4 w-4" />
        </button>
        <span className="px-2 text-sm text-[var(--ink-muted)] sm:hidden">
          Page {page} of {pageCount}
        </span>
        <ul className="m-0 hidden list-none items-center gap-2 p-0 sm:flex">
          {pageItems(page, pageCount).map((item) =>
            typeof item === 'number' ? (
              <li key={item}>
                <button
                  type="button"
                  className={`${BUTTON} ${item === page ? 'border-[var(--accent-copper)] bg-[var(--canvas)]' : ''}`}
                  onClick={() => onChange(item)}
                  aria-current={item === page ? 'page' : undefined}
                  aria-label={`Page ${item}`}
                >
                  {item}
                </button>
              </li>
            ) : (
              <li key={item} aria-hidden="true" className="px-1 text-[var(--ink-muted)]">
                …
              </li>
            ),
          )}
        </ul>
        <button type="button" className={BUTTON} onClick={() => onChange(page + 1)} disabled={page === pageCount} aria-label="Next page">
          <ChevronRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
