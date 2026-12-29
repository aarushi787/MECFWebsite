import { ArrowRight } from 'lucide-react';

interface ClosingBandProps {
  onBook: () => void;
}

const LAB_DESK_PHONE = '+91 99756 06686';
const LAB_DESK_TEL = 'tel:+919975606686';

/** Closing prompt above the home footer: pay-per-use quote plus the lab desk number. */
export function ClosingBand({ onBook }: ClosingBandProps) {
  return (
    <section aria-label="Request a quote" className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
      <div className="page-container flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="m-0 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">Ready when your hardware is.</h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">Pay-per-use testing, open to every industry. Tell us what you need and we will send a quote.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <a
            href={LAB_DESK_TEL}
            className="inline-flex min-h-[44px] items-center font-mono text-sm font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
          >
            {LAB_DESK_PHONE}
          </a>
          <button type="button" onClick={onBook} className="btn-primary">
            Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
