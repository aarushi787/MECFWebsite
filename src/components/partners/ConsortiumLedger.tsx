import { Check } from 'lucide-react';
import { PARTNERS, stageLabel, type ConsortiumPartner } from '../../data/partnersContent';
import { LAB_DOSSIERS } from '../../data/labDossiers';
import { jumpWhenReady } from '../../engine/scroll';
import { ResilientImage } from '../ResilientImage';
import { PartnerLogo } from './PartnerLogo';

interface ConsortiumLedgerProps {
  onNavigate: (pageId: string) => void;
}

const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';

/** Labs a partner operates, read from the stage numbers in partnersContent. Empty for institutional partners. */
function labsFor(partner: ConsortiumPartner) {
  return LAB_DOSSIERS.filter((lab) => partner.stages.includes(lab.n));
}

function DetailPanel({ partner, onNavigate }: { partner: ConsortiumPartner; onNavigate: (pageId: string) => void }) {
  const labs = labsFor(partner);
  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8 lg:pl-[4.75rem]">
      <div className="col-span-12 lg:col-span-5">
        <PartnerLogo partner={partner} isStartAligned className="h-24 w-56" />
        <figure className="m-0 mt-6">
          <div className="aspect-[16/10] overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-[var(--canvas-inset)]">
            <ResilientImage
              src={partner.photo}
              alt={partner.photoCaption}
              fallbackTitle={partner.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {partner.photoCaption}
          </figcaption>
        </figure>
      </div>

      <div className="col-span-12 min-w-0 lg:col-span-7">
        <h3 className="m-0 text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] md:text-2xl">
          {partner.fullName}
        </h3>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">{partner.role}</p>
        <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">{partner.description}</p>

        <p className={`mb-3 mt-8 ${LABEL}`}>Contribution to MECF</p>
        <ul className="m-0 flex list-none flex-col p-0">
          {partner.contributions.map((item) => (
            <li
              key={item}
              className="flex gap-3 border-t border-[var(--border-hairline)] py-3 text-[15px] leading-normal text-[var(--ink-primary)] last:border-b"
            >
              <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 flex-none text-[var(--accent-copper-ink)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {labs.length > 0 && (
          <>
            <p className={`mb-3 mt-8 ${LABEL}`}>Service connections</p>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {labs.map((lab) => (
                <li key={lab.n}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('services');
                      jumpWhenReady(lab.sectionId);
                    }}
                    className="cursor-pointer text-left text-sm font-medium text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
                  >
                    {stageLabel(lab.n)} · {lab.lab} →
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

/** Hairline ledger of the five consortium partners: one row each, one detail panel open at a time. */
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

        <ol className="m-0 mt-12 list-none border-t border-[var(--border-hairline)] p-0">
          {PARTNERS.map((partner) => {
            const labs = labsFor(partner);
            return (
              <li key={partner.id} id={`partner-${partner.id}`} className="scroll-mt-28 border-b border-[var(--border-hairline)] py-10 md:py-12">
                <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:gap-8">
                  <span className="w-7 flex-none font-mono text-xs text-[var(--accent-copper-ink)]">{partner.number}</span>
                  <h3 className="m-0 text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] md:text-3xl lg:w-5/12">
                    {partner.name}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] lg:flex-1">
                    {labs.length > 0 ? labs.map((l) => l.lab).join(' · ') : 'Institutional'}
                  </span>
                </div>
                <div className="mt-8">
                  <DetailPanel partner={partner} onNavigate={onNavigate} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
