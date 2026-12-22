import { ArrowRight } from 'lucide-react';

interface ClosingBandProps {
  onBook: () => void;
}

const LAB_DESK_PHONE = '+91 99756 06686';
const LAB_DESK_TEL = 'tel:+919975606686';

/** One calm closing line above the footer on every page: the single primary action plus the lab desk number. */
export function ClosingBand({ onBook }: ClosingBandProps) {
  return (
    <section aria-label="Book a test slot" className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
      <div className="page-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
          Ready when your hardware is
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a
            href={LAB_DESK_TEL}
            className="inline-flex min-h-[44px] items-center font-mono text-sm font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
          >
            {LAB_DESK_PHONE}
          </a>
          <button type="button" onClick={onBook} className="btn-primary">
            Book a test slot <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
