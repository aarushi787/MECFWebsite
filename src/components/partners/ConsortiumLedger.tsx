import { PARTNERS } from '../../data/partnersContent';
import { PartnerProfileCard } from './PartnerProfileCard';

interface ConsortiumLedgerProps {
  onNavigate: (pageId: string) => void;
}

const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';

/** The five consortium partners, one profile card pair each: identity and facility, then expertise and services. */
export function ConsortiumLedger({ onNavigate }: ConsortiumLedgerProps) {
  return (
    <section id="directory" aria-labelledby="ledger-heading" className="bg-[var(--canvas)]">
      <div className="page-container section-y">
        <p className={LABEL}>Consortium ledger</p>
        <h2
          id="ledger-heading"
          className="mt-4 max-w-[900px] text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--ink-primary)] md:text-4xl lg:text-5xl"
        >
          Five organisations. One consortium.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          Each partner, its role and what it contributes to MECF.
        </p>

        <ol className="m-0 mt-12 flex list-none flex-col gap-12 p-0 lg:gap-16">
          {PARTNERS.map((partner) => (
            <li key={partner.id} id={`partner-${partner.id}`} className="scroll-mt-28">
              <p className={`mb-4 ${LABEL}`}>
                <span className="text-[var(--accent-copper-ink)]">{partner.number}</span> · {partner.name}
              </p>
              <PartnerProfileCard partner={partner} onNavigate={onNavigate} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
