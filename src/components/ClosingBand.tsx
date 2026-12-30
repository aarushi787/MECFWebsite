import { ArrowRight } from 'lucide-react';

interface ClosingBandProps {
  onBook: () => void;
}

/** Closing prompt above the home footer: ask for a pay-per-use quote. */
export function ClosingBand({ onBook }: ClosingBandProps) {
  return (
    <section aria-label="Request a quote" className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
      <div className="page-container flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="m-0 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">Ready when your hardware is.</h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">Pay-per-use testing, open to every industry. Tell us what you need and we will send a quote.</p>
        </div>
        <button type="button" onClick={onBook} className="btn-primary self-start sm:self-auto">
          Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
