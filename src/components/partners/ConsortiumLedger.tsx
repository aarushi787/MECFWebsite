import { JOURNEY_STAGES, PARTNERS, type ConsortiumPartner } from '../../data/partnersContent';
import { PartnerProfileCard } from './PartnerProfileCard';
import { SectionHeading } from '../SectionHeading';

interface ConsortiumLedgerProps {
  onNavigate: (pageId: string) => void;
  onEnquire?: (note: string) => void;
}

const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';

/** "Stage 01 · Design & CAE Simulation", using the same stage names as the diagram above. */
function positionOf(partner: ConsortiumPartner): string {
  const stages = JOURNEY_STAGES.filter((s) => partner.stages.includes(s.n));
  if (!stages.length) return `Institutional pillar · ${partner.name}`;
  const numbers = stages.map((s) => s.n).join(' and ');
  return `${stages.length > 1 ? 'Stages' : 'Stage'} ${numbers} · ${stages.map((s) => s.title).join(', ')}`;
}

/** The five consortium partners, one profile card pair each: identity and facility, then expertise and services. */
export function ConsortiumLedger({ onNavigate, onEnquire }: ConsortiumLedgerProps) {
  return (
    <section id="directory" aria-labelledby="ledger-heading" className="bg-[var(--canvas)]">
      <div className="page-container section-y">
        <SectionHeading
          id="ledger-heading"
          title="Five organisations. One consortium."
          intro="Each partner, its role and what it contributes to MECF."
        />

        <ol className="m-0 mt-12 flex list-none flex-col gap-12 p-0 lg:gap-16">
          {PARTNERS.map((partner) => (
            <li key={partner.id} id={`partner-${partner.id}`} className="scroll-mt-6">
              <p className={`mb-4 ${LABEL}`}>
                {positionOf(partner)}
              </p>
              <PartnerProfileCard partner={partner} onNavigate={onNavigate} onEnquire={onEnquire} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
