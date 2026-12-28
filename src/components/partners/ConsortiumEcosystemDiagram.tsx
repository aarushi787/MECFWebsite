import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { FADE, HOVER_LIFT, TAP } from '../../motion/tokens';
import { JOURNEY_STAGES, PARTNER_BY_ID, type JourneyStage, type PartnerId } from '../../data/partnersContent';
import { jumpWhenReady } from '../../engine/scroll';
import { SectionHeading } from '../SectionHeading';

interface ConsortiumEcosystemDiagramProps {
  /** When given, each stage offers a pre-filled enquiry. */
  onEnquireWithNote?: (note: string) => void;
}

/** The two institutional partners that stand behind every stage. */
const PILLAR_IDS: readonly PartnerId[] = ['mccia', 'meity'];

const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-copper)]';

/** Scrolls to a partner's full profile in the consortium ledger. */
function jumpToProfile(id: PartnerId): void {
  jumpWhenReady(`partner-${id}`);
}

function enquiryNote(stage: JourneyStage): string {
  const operators = stage.partnerIds.map((id) => PARTNER_BY_ID[id].fullName).join(', ');
  return `Enquiry about Stage ${stage.n}: ${stage.shortTitle}. Operating partner: ${operators}.`;
}

interface StageNodeProps {
  stage: JourneyStage;
  isLast: boolean;
  onEnquireWithNote?: (note: string) => void;
}

function StageNode({ stage, isLast, onEnquireWithNote }: StageNodeProps) {
  const partner = PARTNER_BY_ID[stage.partnerIds[0]];
  return (
    <li className="relative pb-6 last:pb-0 md:pb-0">
      {/* Mobile: vertical hairline to the next stage. */}
      {!isLast && (
        <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-10 w-px bg-[var(--border-hairline)] md:hidden" />
      )}
      {/* Desktop: hairline and arrow to the next stage. */}
      {!isLast && (
        <span aria-hidden="true" className="absolute left-12 top-[17px] -right-4 hidden items-center md:flex">
          <span className="h-px flex-1 bg-[var(--border-hairline)]" />
          <ChevronRight className="-ml-1 h-4 w-4 flex-none text-[var(--accent-copper-ink)]" />
        </span>
      )}

      <button
        type="button"
        onClick={() => jumpToProfile(partner.id)}
        aria-label={`Stage ${stage.n}, ${stage.shortTitle}, operated by ${partner.fullName}. View partner profile.`}
        className={`group flex w-full cursor-pointer items-start gap-3.5 rounded-md text-left md:block ${FOCUS}`}
      >
        <span className="relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 border-[var(--brand-green)] bg-[var(--canvas-inset)] font-mono text-xs font-medium text-[var(--brand-green)] transition-colors group-hover:bg-[var(--brand-green)] group-hover:text-white">
          {stage.n}
        </span>
        <span className="block min-w-0 md:mt-4">
          <span className="block text-base font-semibold leading-snug tracking-[-0.015em] text-[var(--ink-primary)] md:pr-6 lg:text-lg">
            {stage.shortTitle}
          </span>
          <span className="mt-1.5 block text-sm font-medium text-[var(--accent-copper-ink)] underline-offset-4 group-hover:underline">
            {partner.fullName}
          </span>
        </span>
      </button>

      {onEnquireWithNote && (
        <button
          type="button"
          onClick={() => onEnquireWithNote(enquiryNote(stage))}
          className={`ml-[50px] mt-3 cursor-pointer rounded-sm text-[13px] font-medium text-[var(--ink-muted)] underline decoration-[var(--border-hairline)] underline-offset-[5px] hover:text-[var(--ink-primary)] hover:decoration-[var(--accent-copper)] md:ml-0 ${FOCUS}`}
        >
          Enquire about this stage
        </button>
      )}
    </li>
  );
}

/** Four-stage engineering flow with the two institutional pillars beneath it. Every node opens a partner profile. */
export function ConsortiumEcosystemDiagram({ onEnquireWithNote }: ConsortiumEcosystemDiagramProps) {
  return (
    <section
      aria-labelledby="ecosystem-heading"
      className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]"
    >
      <div className="page-container section-y">
        <SectionHeading
          id="ecosystem-heading"
          eyebrow="Consortium ecosystem"
          title="How five partners carry a product from design to validation."
          intro="Three operating partners run the four stages, backed by two institutional pillars. Select a stage or a pillar to jump to that partner’s full profile."
        />

        <ol className="m-0 mt-10 grid list-none grid-cols-1 gap-x-8 p-0 md:mt-14 md:grid-cols-4">
          {JOURNEY_STAGES.map((stage, index) => (
            <StageNode
              key={stage.n}
              stage={stage}
              isLast={index === JOURNEY_STAGES.length - 1}
              onEnquireWithNote={onEnquireWithNote}
            />
          ))}
        </ol>

        <div className="mt-12 md:mt-16">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--border-hairline)]" />
            <p className={`m-0 text-center ${LABEL}`}>Institutional pillars supporting every stage</p>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--border-hairline)]" />
          </div>
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 md:gap-4">
            {PILLAR_IDS.map((id) => {
              const partner = PARTNER_BY_ID[id];
              return (
                <li key={id}>
                  <motion.button
                    whileHover={HOVER_LIFT}
                    whileTap={TAP}
                    transition={FADE}
                    type="button"
                    onClick={() => jumpToProfile(id)}
                    aria-label={`${partner.name}, ${partner.role}. View partner profile.`}
                    className={`group flex h-full w-full cursor-pointer items-center justify-between gap-4 rounded-lg border border-[var(--border-hairline)] bg-white px-5 py-4 text-left transition-colors hover:border-[var(--brand-green)] ${FOCUS}`}
                  >
                    <span className="block min-w-0">
                      <span className="block text-base font-semibold text-[var(--ink-primary)]">{partner.name}</span>
                      <span className="mt-1 block text-[13px] leading-snug text-[var(--ink-muted)]">{partner.role}</span>
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="h-4 w-4 flex-none text-[var(--accent-copper-ink)] transition-transform group-hover:translate-x-1"
                    />
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
