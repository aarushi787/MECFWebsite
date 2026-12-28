import { Copy, Printer } from 'lucide-react';
import { LAB_DOSSIERS, nb, type LabDossier } from '../../data/labDossiers';
import { CopyButton } from './CopyButton';

const LABEL = 'font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]';
/** Columns on wide screens; the same order as the cells in each row. */
const COLUMNS = ['Lab', 'Floor', 'Operator', 'Key verified specs', 'Mapped standards', ''] as const;
const GRID = 'lg:grid lg:grid-cols-[1.3fr_0.8fr_1.2fr_2fr_1.6fr_9rem] lg:gap-x-5 print:block';

const standardsOf = (lab: LabDossier) => (lab.standards.length ? lab.standards.join(', ') : 'Confirmed on request');

const summaryOf = (lab: LabDossier) =>
  `${lab.lab} | ${lab.floor} | ${lab.operator} | ${lab.keySpecs.join('; ')} | Standards: ${standardsOf(lab)}`;

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-2 flex gap-3 lg:mt-0 lg:block print:mt-1 print:flex">
      <dt className={`w-24 flex-none lg:sr-only print:not-sr-only print:w-32 ${LABEL}`}>{label}</dt>
      <dd className="m-0 min-w-0 text-[13px] leading-snug text-[var(--ink-primary)]">{children}</dd>
    </div>
  );
}

/** All four labs as one dense ledger. It is also what the Services page prints. */
export function SpecSheet({ onEnquire }: { onEnquire: (note: string) => void }) {
  return (
    <div data-spec-sheet className="page-container py-10 print:p-0">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 text-2xl font-semibold text-[var(--ink-primary)]">Laboratory spec sheet</h2>
          <p className="m-0 mt-1 text-sm text-[var(--ink-muted)]">MCCIA Electronic Cluster Foundation · MIDC Bhosari, Pune</p>
        </div>
        <button type="button" onClick={() => window.print()} className="btn-primary print:hidden">
          <Printer aria-hidden="true" className="h-4 w-4" /> Print / Save spec sheet
        </button>
      </div>

      <div aria-hidden="true" className={`mt-6 hidden border-b border-[var(--ink-primary)] pb-2 print:!hidden ${GRID}`}>
        {COLUMNS.map((title, i) => (
          <span key={title || i} className={LABEL}>{title}</span>
        ))}
      </div>
      <ul className="m-0 mt-4 list-none border-t border-[var(--border-hairline)] p-0 lg:mt-0 lg:border-t-0 print:mt-4 print:border-t">
        {LAB_DOSSIERS.map((lab) => (
          <li key={lab.slug} className="break-inside-avoid border-b border-[var(--border-hairline)] py-3">
            <dl className={`m-0 ${GRID}`}>
              <div className="min-w-0">
                <dt className="sr-only">Lab</dt>
                <dd className="m-0 text-sm font-semibold text-[var(--ink-primary)]">
                  <span className="font-mono tabular-nums text-[var(--accent-copper-ink)]">{lab.n}</span> {lab.lab}
                </dd>
              </div>
              <Cell label="Floor">{lab.floor}</Cell>
              <Cell label="Operator">{lab.operator}</Cell>
              <Cell label="Specs">
                <span className="font-mono text-xs tabular-nums">{lab.keySpecs.map(nb).join('; ')}</span>
              </Cell>
              <Cell label="Standards">
                <span className="font-mono text-xs tabular-nums">{standardsOf(lab)}</span>
              </Cell>
              <div className="mt-2 flex items-start gap-3 lg:mt-0 lg:justify-end print:hidden">
                <dt className="sr-only">Actions</dt>
                <dd className="m-0 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onEnquire(`Enquiry about the ${lab.lab} (${lab.floor}), operated by ${lab.operator}.`)}
                    aria-label={`Enquire about ${lab.lab}`}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[var(--accent-copper-ink)] underline underline-offset-4"
                  >
                    Enquire
                  </button>
                  <CopyButton getText={() => summaryOf(lab)} label={`Copy specs for ${lab.lab}`} doneMessage="Copied" className="text-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)]">
                    <Copy aria-hidden="true" className="h-4 w-4" /> Copy
                  </CopyButton>
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <div className="mt-5 hidden text-[12px] leading-relaxed text-[var(--ink-primary)] print:block">
        <p className="m-0 font-semibold">Lab desk</p>
        <p className="m-0">J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026 · Monday – Friday, 09:00 – 17:00 IST</p>
        <p className="m-0">+91 99756 06686 · +91 20 2997 0416 · gm@mecf.in · ceo@mecf.in · mecf.in</p>
        <p className="m-0 mt-2">Confirm the testing scope with the lab desk before planning a test.</p>
      </div>
    </div>
  );
}
