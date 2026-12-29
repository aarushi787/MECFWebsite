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
      className="materialize [--materialize-from:12px] fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto grid max-w-2xl grid-cols-[auto_1fr] items-center gap-x-4 sm:grid-cols-[auto_1fr_auto] rounded-xl border border-[var(--brand-green)] bg-white px-4 py-2 [box-shadow:var(--shadow-layered)] print:hidden"
    >
      <button type="button" onClick={clearBasket} className="col-start-1 row-start-2 min-h-[44px] cursor-pointer justify-self-start px-2 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] sm:row-start-1">
        Clear
      </button>
      <p className="col-span-2 col-start-1 row-start-1 m-0 min-w-0 text-sm text-[var(--ink-muted)] sm:col-span-1 sm:col-start-2" aria-live="polite">
        <span className="block font-semibold text-[var(--ink-primary)]">{summary} ready</span>
        {names.length > 0 && <span className="block truncate font-mono text-xs">{names.join(' · ')}</span>}
      </p>
      <button type="button" onClick={enquire} className="btn-primary col-start-2 row-start-2 justify-self-end sm:col-start-3 sm:row-start-1">
        Enquire <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
