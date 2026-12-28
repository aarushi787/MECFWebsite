import { LAB_DOSSIERS, nb } from '../../data/labDossiers';
import { SectionHeading } from '../SectionHeading';

const HEAD = 'px-4 py-3 text-left font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]';
const CELL = 'px-4 py-4 align-top text-sm leading-relaxed text-[var(--ink-muted)]';
/** Enough equipment to tell the labs apart; the full list is in each lab's section above. */
const KEY_ITEMS = 3;

/** The four labs side by side, built from the same data as the sections above. */
export function LabComparison() {
  return (
    <section aria-labelledby="lab-compare-heading" className="border-t border-[var(--border-hairline)] section-y">
      <div className="page-container">
        <SectionHeading id="lab-compare-heading" eyebrow="At a glance" title="Compare the four labs." />
        <div className="mt-10 overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-white" tabIndex={0} role="region" aria-label="Lab comparison table">
          <table className="w-full min-w-[760px] border-collapse">
            <thead className="border-b border-[var(--border-hairline)]">
              <tr>
                {['Lab', 'Floor', 'Operated by', 'Key equipment', 'Mapped standards'].map((title) => (
                  <th key={title} scope="col" className={HEAD}>{title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LAB_DOSSIERS.map((lab) => (
                <tr key={lab.slug} className="border-b border-[var(--border-hairline)] last:border-b-0">
                  <th scope="row" className="px-4 py-4 text-left align-top text-sm font-semibold text-[var(--ink-primary)]">{lab.lab}</th>
                  <td className={CELL}>{lab.floor}</td>
                  <td className={CELL}>{lab.operator}</td>
                  <td className={CELL}>{lab.equipment.slice(0, KEY_ITEMS).map(nb).join(' · ')}</td>
                  <td className={CELL}>{lab.standards.length ? lab.standards.join(', ') : 'Confirmed on request'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
