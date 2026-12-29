import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import type { ComplianceStandard } from '../../data/konkData';
import {
  ACCREDITED_CODES,
  LAB_STAGES,
  SHORT_CODE,
  SHORT_LAB,
  STAGE_OF,
  TEST_TYPES,
  applicabilityOf,
  relatedStandards,
  standardSlug,
} from '../../data/complianceContent';
import { labFor } from '../../data/labDossiers';
import { jumpWhenReady } from '../../engine/scroll';
import { navigate } from '../../router';
import { LAYOUT } from '../../motion/tokens';

const MUTED = 'text-[var(--ink-muted)]';
const LABEL = `font-mono text-[11px] uppercase tracking-[0.14em] ${MUTED}`;
const LINK = 'cursor-pointer text-sm font-medium text-[var(--accent-copper-ink)] underline-offset-4 hover:underline';
const BADGE = 'inline-flex items-center rounded-sm border px-2 py-1 font-mono text-[11px] uppercase leading-none tracking-[0.1em]';

export type ScopeStatus = 'accredited' | 'mapped' | 'request';

const STATUS: Readonly<Record<ScopeStatus, { label: string; style: string }>> = {
  accredited: { label: 'Accredited scope', style: 'border-[var(--brand-green)] bg-[var(--brand-green)] text-white' },
  mapped: { label: 'Lab mapped', style: 'border-[var(--brand-green)] text-[var(--accent-copper-ink)]' },
  request: { label: 'On request', style: `border-dashed border-[var(--line-strong)] ${MUTED}` },
};

export function ScopeBadge({ status }: { status: ScopeStatus }) {
  return <span className={`${BADGE} ${STATUS[status].style}`}>{STATUS[status].label}</span>;
}

const statusOf = (code: string): ScopeStatus =>
  ACCREDITED_CODES.has(code) ? 'accredited' : labFor(code) ? 'mapped' : 'request';

interface Neighbour {
  readonly label: string;
  readonly onSelect: () => void;
}

interface StandardRowProps {
  standard: ComplianceStandard;
  isOpen: boolean;
  isChecked: boolean;
  /** URL of this row, keeping the current filters. */
  href: string;
  onOpenChange: () => void;
  onToggle: () => void;
  onShow: (code: string) => void;
  previous?: Neighbour;
  next?: Neighbour;
}

export function StandardRow({ standard, isOpen, isChecked, href, onOpenChange, onToggle, onShow, previous, next }: StandardRowProps) {
  const slug = standardSlug(standard.code);
  const stage = STAGE_OF[standard.code];
  const drawerId = `drawer-${slug}`;

  return (
    <li id={`std-row-${slug}`} className="scroll-mt-28 border-b border-[var(--border-hairline)]">
      <div className={`flex items-start gap-2 transition-colors ${isChecked ? 'bg-[var(--canvas)]' : ''}`}>
        <label className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center self-center">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={onToggle}
            aria-label={`Select ${standard.code}`}
            className="h-5 w-5 cursor-pointer accent-[var(--brand-green)]"
          />
        </label>
        <a
          href={href}
          onClick={(e) => {
            // Modified clicks keep the browser's own "open in new tab".
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onOpenChange();
          }}
          aria-expanded={isOpen}
          aria-controls={isOpen ? drawerId : undefined}
          className="flex min-w-0 flex-1 cursor-pointer flex-col gap-2 py-4 pr-2 md:flex-row md:items-center md:gap-6"
        >
          <span className="min-w-0 flex-1">
            <span className="block break-words font-mono text-sm font-medium text-[var(--ink-primary)]">{standard.code}</span>
            <span className={`mt-1 block text-[13px] leading-snug ${MUTED}`}>{standard.scope}</span>
          </span>
          <span className={`font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] md:w-64 ${MUTED}`}>
            <span className="block text-[var(--ink-primary)]">{(TEST_TYPES[standard.code] ?? []).join(' · ')}</span>
            <span className="block">{stage ? SHORT_LAB[stage] : 'Lab on request'}</span>
          </span>
          <span className="flex items-center justify-between gap-3 md:w-40">
            <ScopeBadge status={statusOf(standard.code)} />
            <ChevronDown aria-hidden="true" className={`h-4 w-4 flex-none transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} />
          </span>
        </a>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={drawerId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={LAYOUT}
            className="overflow-hidden"
          >
            <Drawer standard={standard} isChecked={isChecked} onToggle={onToggle} onShow={onShow} previous={previous} next={next} />
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

type DrawerProps = Pick<StandardRowProps, 'standard' | 'isChecked' | 'onToggle' | 'onShow' | 'previous' | 'next'>;

function Drawer({ standard, isChecked, onToggle, onShow, previous, next }: DrawerProps) {
  const lab = labFor(standard.code);
  const stage = STAGE_OF[standard.code];
  const { families } = applicabilityOf(standard.code);
  const related = relatedStandards(standard.code);

  return (
    <div className="mb-4 rounded-md border border-[color-mix(in_srgb,var(--brand-green)_35%,transparent)] bg-white bg-[linear-gradient(color-mix(in_srgb,var(--brand-green)_7%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--brand-green)_7%,transparent)_1px,transparent_1px)] bg-[size:24px_24px] p-4 sm:p-5">
      <p className="m-0 max-w-[75ch] text-sm leading-relaxed text-[var(--ink-primary)]">{standard.description}</p>

      <dl className="m-0 mt-4 grid grid-cols-1 gap-5 border-t border-[var(--border-hairline)] pt-4 md:grid-cols-3">
        <div>
          <dt className={LABEL}>Mapped lab</dt>
          <dd className="m-0 mt-2 text-sm text-[var(--ink-primary)]">
            {lab ? lab.lab : 'Confirmed by the lab desk'}
            {stage && <span className={`mt-1 block text-[13px] ${MUTED}`}>{LAB_STAGES[stage].capabilities.join('; ')}</span>}
            {lab && (
              <button
                type="button"
                onClick={() => {
                  navigate('services');
                  jumpWhenReady(lab.sectionId);
                }}
                className={`mt-1 inline-flex min-h-[44px] items-center gap-2 ${LINK}`}
              >
                View lab specs <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </dd>
        </div>
        <div>
          <dt className={LABEL}>Typical hardware</dt>
          <dd className="m-0 mt-2 text-sm text-[var(--ink-primary)]">{families.length ? families.join(', ') : 'Confirmed by the lab desk'}</dd>
        </div>
        <div>
          <dt className={LABEL}>Related standards</dt>
          <dd className="m-0 mt-1 flex flex-wrap gap-x-4">
            {related.length === 0 && <span className={`mt-1 text-sm ${MUTED}`}>None listed</span>}
            {related.map((s) => (
              <button key={s.code} type="button" onClick={() => onShow(s.code)} className={`min-h-[44px] ${LINK}`}>
                {SHORT_CODE[s.code] ?? s.code}
              </button>
            ))}
          </dd>
        </div>
      </dl>

      <p className={`m-0 mt-3 text-xs ${MUTED}`}>Applicability depends on product, intended use and market.</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
        <button type="button" onClick={onToggle} aria-pressed={isChecked} className="btn-primary">
          {isChecked ? 'Added · remove' : 'Add to enquiry'}
        </button>
        <div className="flex gap-4">
          {previous && (
            <button type="button" onClick={previous.onSelect} className={`inline-flex min-h-[44px] items-center gap-1.5 ${LINK}`}>
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> {previous.label}
            </button>
          )}
          {next && (
            <button type="button" onClick={next.onSelect} className={`inline-flex min-h-[44px] items-center gap-1.5 ${LINK}`}>
              {next.label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
