import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import { SHORT_CODE } from '../../data/complianceContent';

interface EnquiryTrayProps {
  codes: readonly string[];
  onClear: () => void;
  onEnquire: () => void;
}

/** Bar pinned to the bottom edge while one or more standards are ticked. */
export function EnquiryTray({ codes, onClear, onEnquire }: EnquiryTrayProps) {
  const isShown = codes.length > 0;

  // Keeps the end of the page reachable above the bar.
  useEffect(() => {
    if (!isShown) return;
    document.body.style.paddingBottom = '7rem';
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [isShown]);

  if (!isShown) return null;

  return createPortal(
    <div
      role="region"
      aria-label="Selected standards"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--brand-green)] bg-white pb-[env(safe-area-inset-bottom)]"
    >
      <div className="page-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <p className="m-0 min-w-0 flex-1 basis-60 truncate text-sm text-[var(--ink-muted)]" aria-live="polite">
          <span className="font-semibold text-[var(--ink-primary)]">{codes.length} selected:</span>{' '}
          <span className="font-mono text-xs">{codes.map((c) => SHORT_CODE[c] ?? c).join(' · ')}</span>
        </p>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onClear} className="min-h-[44px] cursor-pointer px-2 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]">
            Clear
          </button>
          <button type="button" onClick={onEnquire} className="btn-primary">
            Enquire with selected <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
