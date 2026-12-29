import { ArrowRight, CircleCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { FADE, HOVER_LIFT } from '../../motion/tokens';
import type { ConsortiumPartner } from '../../data/partnersContent';
import { LAB_DOSSIERS } from '../../data/labDossiers';
import { jumpWhenReady } from '../../engine/scroll';
import { ResilientImage } from '../ResilientImage';
import { PartnerLogo } from './PartnerLogo';

interface PartnerProfileCardProps {
  partner: ConsortiumPartner;
  onNavigate: (pageId: string) => void;
  onEnquire?: (note: string) => void;
}

const CARD_LABEL = 'm-0 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-primary)]';
const ACTION =
  'mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[var(--mecf-sage-chip)] bg-[var(--mecf-sage-chip)] px-4 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--brand-green)] hover:text-white';

/** Where an institutional partner's action leads: the matching part of the About page. */
const INSTITUTIONAL_ACTION: Partial<Record<ConsortiumPartner['id'], { label: string; anchor: string }>> = {
  mccia: { label: 'View governance', anchor: 'governance' },
  meity: { label: 'View scheme background', anchor: 'origin' },
};

/** Who the partner is on the left; what it does at MECF, and where, on the right. */
export function PartnerProfileCard({ partner, onNavigate, onEnquire }: PartnerProfileCardProps) {
  const labs = LAB_DOSSIERS.filter((lab) => partner.stages.includes(lab.n));
  const institutional = INSTITUTIONAL_ACTION[partner.id];
  const goTo = (pageId: string, sectionId: string) => {
    onNavigate(pageId);
    jumpWhenReady(sectionId);
  };

  return (
    <motion.article
      whileHover={HOVER_LIFT}
      transition={FADE}
      className="grid grid-cols-1 overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--brand-green)_22%,transparent)] bg-white lg:grid-cols-12"
    >
      <div className="p-5 sm:p-6 lg:col-span-5">
        <header className="flex items-start gap-3">
          <PartnerLogo partner={partner} className="h-12 w-24 flex-none" />
          <div className="min-w-0">
            <h3 className="m-0 text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--ink-primary)]">{partner.fullName}</h3>
            <p className="m-0 mt-0.5 text-[13px] font-medium text-[var(--accent-copper-ink)]">{partner.role}</p>
          </div>
        </header>
        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">{partner.description}</p>
        <figure className="m-0 mt-4">
          <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
            <ResilientImage
              src={partner.photo}
              alt={partner.photoCaption}
              fallbackTitle={partner.name}
              loading="lazy"
              className="block aspect-[3/2] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs text-[var(--ink-muted)]">{partner.photoCaption}</figcaption>
        </figure>
      </div>

      <div className="flex flex-col items-start border-t border-[var(--border-hairline)] p-5 sm:p-6 lg:col-span-7 lg:border-l lg:border-t-0">
        <h4 className={CARD_LABEL}>{labs.length ? 'What happens at MECF Pune' : 'Contribution to MECF'}</h4>
        <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
          {partner.contributions.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm leading-snug text-[var(--ink-muted)]">
              <CircleCheck aria-hidden="true" strokeWidth={1.5} className="mt-px h-4 w-4 flex-none text-[var(--brand-green)]" />
              <span className="min-w-0">{item}</span>
            </li>
          ))}
        </ul>

        {labs.length > 0 && (
          <dl className="m-0 mt-6 w-full border-t border-[var(--border-hairline)] p-0">
            {labs.map((lab) => (
              <div key={lab.n} className="border-b border-[var(--border-hairline)] py-3">
                <dt className="text-sm font-semibold text-[var(--ink-primary)]">
                  {lab.lab} <span className="font-normal text-[var(--ink-muted)]">· {lab.floor}</span>
                </dt>
                <dd className="m-0 mt-1 flex flex-wrap items-center justify-between gap-x-4">
                  <span className="font-mono text-xs text-[var(--ink-muted)]">{lab.standards.join(' · ')}</span>
                  <button
                    type="button"
                    onClick={() => goTo('services', lab.sectionId)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--accent-copper-ink)] underline-offset-4 hover:underline"
                  >
                    Lab details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        )}

        {institutional ? (
          <button type="button" onClick={() => goTo('about', institutional.anchor)} className={ACTION}>
            {institutional.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          onEnquire && (
            <button type="button" onClick={() => onEnquire(`Enquiry about ${partner.fullName}.`)} className={ACTION}>
              Enquire about {partner.name}
            </button>
          )
        )}
      </div>
    </motion.article>
  );
}
