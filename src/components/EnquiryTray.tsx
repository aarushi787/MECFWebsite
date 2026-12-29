import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SHORT_CODE } from '../data/complianceContent';
import { labFor } from '../data/labDossiers';
import { clearBasket, useBasket } from '../engine/enquiryBasket';
import { navigate } from '../router';

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Quiet pill at the bottom edge, shown only once something has been picked. */
export function EnquiryTray() {
  const { standards, specimen } = useBasket();
  const labs = Array.from(new Set([...standards.map((c) => labFor(c)?.slug), specimen ? 'emi-emc' : undefined].filter(Boolean)));
  const isShown = standards.length > 0 || specimen !== '';

  // Keeps the end of the page reachable above the pill.
  useEffect(() => {
    if (!isShown) return;
    document.body.style.paddingBottom = '7rem';
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [isShown]);

  if (!isShown) return null;

  const names = standards.map((c) => SHORT_CODE[c] ?? c);
  const summary = [standards.length ? count(standards.length, 'standard') : '', specimen ? '1 specimen' : '', labs.length ? count(labs.length, 'lab') : '']
    .filter(Boolean)
    .join(' · ');

  const enquire = () => {
    const note = [standards.length ? `Enquiry about these standards: ${standards.join(', ')}.` : '', specimen].filter(Boolean).join(' ');
    const params = new URLSearchParams({ note });
    if (labs.length) params.set('lab', labs.join(','));
    clearBasket();
    navigate(`/contact?${params.toString()}`);
  };

  return (
    <div
      role="region"
      aria-label="Your enquiry selection"
      className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-4 rounded-xl border border-[var(--brand-green)] bg-white px-4 py-2 shadow-lg print:hidden"
    >
      <p className="m-0 min-w-0 flex-1 basis-44 text-sm text-[var(--ink-muted)]" aria-live="polite">
        <span className="block font-semibold text-[var(--ink-primary)]">{summary} ready</span>
        {names.length > 0 && <span className="block truncate font-mono text-xs">{names.join(' · ')}</span>}
      </p>
      <div className="flex items-center gap-3">
        <button type="button" onClick={clearBasket} className="min-h-[44px] cursor-pointer px-2 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]">
          Clear
        </button>
        <button type="button" onClick={enquire} className="btn-primary">
          Enquire <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
