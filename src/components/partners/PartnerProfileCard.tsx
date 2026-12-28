import { CircleCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { FADE, HOVER_LIFT } from '../../motion/tokens';
import { competenciesOf, stageLabel, type ConsortiumPartner } from '../../data/partnersContent';
import { LAB_DOSSIERS } from '../../data/labDossiers';
import { jumpWhenReady } from '../../engine/scroll';
import { ResilientImage } from '../ResilientImage';
import { PartnerLogo } from './PartnerLogo';

interface PartnerProfileCardProps {
  partner: ConsortiumPartner;
  onNavigate: (pageId: string) => void;
  onEnquire?: (note: string) => void;
}

const CARD = 'rounded-xl border border-[var(--border-hairline)] bg-white p-5 sm:p-6';
const GREEN_CARD =
  'rounded-xl border border-[color-mix(in_srgb,var(--brand-green)_22%,transparent)] bg-white p-5 sm:p-6';
const CARD_LABEL = 'm-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)]';

/** Labs a partner operates, read from the stage numbers in partnersContent. Empty for institutional partners. */
function labsFor(partner: ConsortiumPartner) {
  return LAB_DOSSIERS.filter((lab) => partner.stages.includes(lab.n));
}

function CheckList({ items, isTwoColumn = false }: { items: readonly string[]; isTwoColumn?: boolean }) {
  return (
    <ul
      className={`m-0 mt-4 grid list-none gap-x-6 gap-y-3 p-0 ${isTwoColumn ? 'sm:grid-cols-2' : 'grid-cols-1'}`}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[13px] leading-snug text-[var(--ink-muted)]">
          <CircleCheck aria-hidden="true" strokeWidth={1.5} className="mt-px h-4 w-4 flex-none text-[var(--brand-green)]" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function StatTile({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-lg border border-[var(--border-hairline)] px-4 py-3">
      <p className="m-0 text-xl font-semibold text-[var(--ink-primary)]">{value}</p>
      <p className="m-0 mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">{label}</p>
    </div>
  );
}

/** One partner as two linked cards: identity and facility on the left, expertise and services on the right. */
export function PartnerProfileCard({ partner, onNavigate, onEnquire }: PartnerProfileCardProps) {
  const labs = labsFor(partner);
  const competencies = competenciesOf(partner);
  const isOperator = labs.length > 0;
  const servicesHeading = isOperator ? 'Services delivered at MECF Pune' : 'Contribution to MECF';
  const servicesLabel = isOperator ? 'MECF services' : 'Contributions';

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
      <motion.article whileHover={HOVER_LIFT} transition={FADE} className={`${GREEN_CARD} lg:col-span-5`}>
        <header className="flex items-start gap-3">
          <PartnerLogo partner={partner} className="h-12 w-24 flex-none" />
          <div className="min-w-0">
            <h3 className="m-0 text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--ink-primary)]">
              {partner.fullName}
            </h3>
            <p className="m-0 mt-0.5 text-[13px] font-medium text-[var(--accent-copper-ink)]">{partner.role}</p>
          </div>
        </header>

        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">{partner.description}</p>

        <p className="mt-4 rounded-lg border border-[var(--border-hairline)] px-3 py-2.5 text-[13px] text-[var(--ink-muted)]">
          <span>{isOperator ? 'Operates: ' : 'Type: '}</span>
          <span className="font-semibold text-[var(--ink-primary)]">
            {isOperator ? labs.map((l) => l.lab).join(' · ') : 'Institutional partner'}
          </span>
        </p>

        <figure className="relative m-0 mt-4 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
          <ResilientImage
            src={partner.photo}
            alt={partner.photoCaption}
            fallbackTitle={partner.name}
            loading="lazy"
            className="block aspect-[16/9] w-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 text-white">
            <span className="block font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">At MECF Pune</span>
            <span className="block text-[13px] font-semibold leading-tight">{partner.photoCaption}</span>
          </figcaption>
        </figure>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <StatTile value={competencies.length} label="Competencies" />
          <StatTile value={partner.contributions.length} label={servicesLabel} />
        </div>
        {onEnquire && (
          <button
            type="button"
            onClick={() => onEnquire(`Enquiry about ${partner.fullName}.`)}
            className="mt-4 min-h-[44px] w-full cursor-pointer rounded-md border border-[var(--brand-green)] text-sm font-medium text-[var(--brand-green)] transition-colors hover:bg-[var(--brand-green)] hover:text-white"
          >
            Enquire about {partner.name}
          </button>
        )}
      </motion.article>

      <div className="flex min-w-0 flex-col gap-5 lg:col-span-7 lg:gap-6">
        {competencies.length > 0 && (
          <section className={CARD} aria-label={`${partner.name} competencies`}>
            <h4 className={CARD_LABEL}>{isOperator ? 'Core competencies & domain expertise' : 'Scope & areas of involvement'}</h4>
            <CheckList items={competencies} />
          </section>
        )}

        <section className={CARD} aria-label={`${partner.name} services`}>
          <h4 className={CARD_LABEL}>{servicesHeading}</h4>
          <CheckList items={partner.contributions} isTwoColumn />
          {isOperator && (
            <ul className="m-0 mt-5 flex list-none flex-col gap-1.5 border-t border-[var(--border-hairline)] p-0 pt-4">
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
          )}
        </section>
      </div>
    </div>
  );
}
