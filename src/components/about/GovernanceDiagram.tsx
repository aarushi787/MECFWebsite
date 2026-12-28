import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';

const BOX = 'w-full rounded-md border border-[var(--border-hairline)] bg-white px-4 py-3 text-center';
const NAME = 'm-0 text-sm font-semibold text-[var(--ink-primary)]';
const ROLE = 'm-0 mt-0.5 text-[13px] text-[var(--ink-muted)]';
const LINE = 'bg-[var(--line-strong)]';

function Node({ name, role }: { name: string; role: string }) {
  return (
    <div className={BOX}>
      <p className={NAME}>{name}</p>
      <p className={ROLE}>{role}</p>
    </div>
  );
}

/** How the sponsors, the non-profit company and the operating partners connect. */
export function GovernanceDiagram({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <section aria-labelledby="structure-heading" className="border-b border-[var(--border-hairline)] bg-[var(--canvas)] section-y">
      <div className="page-container">
        <SectionHeading id="structure-heading" title="How MECF is set up." />
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center">
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
            <Node name="MCCIA" role="Promoter and strategic governance" />
            <Node name="MeitY and Government of Maharashtra" role="Sponsors under the cluster scheme" />
          </div>
          {/* Both sponsors join one line into the company. */}
          <span aria-hidden="true" className="relative hidden h-8 w-full sm:block">
            <span className={`absolute left-1/4 top-0 h-4 w-px ${LINE}`} />
            <span className={`absolute right-1/4 top-0 h-4 w-px ${LINE}`} />
            <span className={`absolute left-1/4 right-1/4 top-4 h-px ${LINE}`} />
            <span className={`absolute left-1/2 top-4 h-4 w-px ${LINE}`} />
          </span>
          <span aria-hidden="true" className={`h-6 w-px sm:hidden ${LINE}`} />
          <div className="w-full sm:w-1/2">
            <div className="rounded-md border-2 border-[var(--brand-green)] bg-white px-4 py-3 text-center">
              <p className={NAME}>MECF</p>
              <p className={ROLE}>Non-profit company (SPV) running the facility</p>
            </div>
          </div>
          <span aria-hidden="true" className={`h-6 w-px ${LINE}`} />
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            <Node name="3D Engineering Automation" role="Design and simulation" />
            <Node name="Cyronics Instruments" role="Pre-compliance and debugging" />
            <Node name="TÜV Rheinland India" role="Environmental and EMI/EMC testing" />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('partners')}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[var(--accent-copper-ink)] underline-offset-4 hover:underline"
          >
            Meet the operating partners <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
