import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../ResilientImage';
import { EASE, LAYOUT } from '../../motion/tokens';
import type { OrbitStage } from '../../data/orbitContent';

const TABS = ['Overview', 'Equipment', 'Standards'] as const;
type TabName = (typeof TABS)[number];

const SWAP = { duration: 0.28, ease: EASE } as const;
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mecf-amber)]';

interface OrbitCardProps {
  stage: OrbitStage;
  onExplore: (sectionId: string) => void;
  onNavigate: (pageId: string) => void;
}

function OverviewPanel({ stage }: { stage: OrbitStage }) {
  return (
    <dl className="grid grid-cols-2 gap-2.5">
      {stage.specs.map((spec) => (
        <div key={spec.label} className="border border-white/12 bg-white/[0.03] px-3.5 py-3">
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">{spec.label}</dt>
          <dd className="mt-1.5 font-display text-[15px] font-bold leading-snug text-white">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function EquipmentPanel({ stage }: { stage: OrbitStage }) {
  return (
    <div className="space-y-4">
      {stage.groups.map((group) => (
        <div key={group.label}>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--mecf-amber)]">{group.label}</p>
          <ul className="mt-1.5 space-y-1">
            {group.items.map((item) => (
              <li key={item} className="text-[13px] leading-snug text-white/80">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function StandardsPanel({ stage, onNavigate }: { stage: OrbitStage; onNavigate: (pageId: string) => void }) {
  return (
    <div>
      {stage.standards.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {stage.standards.map((code) => (
            <li key={code} className="border border-white/20 px-2.5 py-1.5 font-mono text-xs text-white/90">
              {code}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] leading-relaxed text-white/70">
          No listed standard is mapped to this stage. Scope is confirmed on request.
        </p>
      )}
      <button
        type="button"
        onClick={() => onNavigate('compliance')}
        className={`mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--mecf-amber)] underline-offset-4 hover:underline ${FOCUS}`}
      >
        Browse all standards <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/** Dark glass detail card for the active service. Shared by the desktop and mobile orbit. */
export function OrbitCard({ stage, onExplore, onNavigate }: OrbitCardProps) {
  const [tab, setTab] = useState<TabName>('Overview');
  const panelId = 'orbit-panel';

  return (
    <div className="flex max-h-full min-h-0 flex-col border border-white/15 bg-white/[0.05] p-5 backdrop-blur-md sm:p-6">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stage.n}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={SWAP}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mecf-amber)]">
            Service {stage.n} / Active
          </p>
          <div className="mt-3 flex items-start gap-4">
            <ResilientImage
              src={stage.photo}
              alt={stage.photoAlt}
              loading="lazy"
              className={`h-[72px] w-[96px] shrink-0 object-cover ${stage.photoPosition}`}
            />
            <div className="min-w-0">
              <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl">
                {stage.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] leading-snug text-white/60">{stage.location}</p>
            </div>
          </div>
          <p className="mt-3.5 text-sm leading-relaxed text-white/80">{stage.lead}</p>
          <p className="mt-3 font-mono text-xs text-white/70">
            <span className="text-white/45">Operated by </span>
            {stage.operator}
          </p>
        </motion.div>
      </AnimatePresence>

      <div role="tablist" aria-label="Service detail" className="mt-5 flex gap-1 border-b border-white/15">
        {TABS.map((name) => {
          const isCurrent = name === tab;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              id={`orbit-tab-${name}`}
              aria-selected={isCurrent}
              aria-controls={panelId}
              onClick={() => setTab(name)}
              className={`relative min-h-[44px] cursor-pointer px-3.5 text-sm font-semibold transition-colors ${FOCUS} ${
                isCurrent ? 'text-white' : 'text-white/55 hover:text-white'
              }`}
            >
              {name}
              {isCurrent && (
                <motion.span
                  layoutId="orbit-tab-underline"
                  transition={LAYOUT}
                  className="absolute inset-x-0 -bottom-px h-[2px] bg-[var(--mecf-amber)]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`orbit-tab-${tab}`}
        className="mt-4 h-[200px] min-h-0 overflow-y-auto pr-1 sm:h-[212px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${stage.n}-${tab}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            {tab === 'Overview' && <OverviewPanel stage={stage} />}
            {tab === 'Equipment' && <EquipmentPanel stage={stage} />}
            {tab === 'Standards' && <StandardsPanel stage={stage} onNavigate={onNavigate} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={() => onExplore(stage.sectionId)}
        className={`mt-5 inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110 ${FOCUS}`}
      >
        Explore {stage.lab} <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}
