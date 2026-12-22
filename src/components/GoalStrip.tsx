import { ArrowRight } from 'lucide-react';
import { LAB_DOSSIERS, type LabDossier } from '../data/labDossiers';
import { jumpWhenReady } from '../engine/scroll';

interface GoalStripProps {
  onNavigate: (pageId: string) => void;
}

interface Goal {
  readonly label: string;
  /** Lab dossier the goal jumps to, or null for the standards search. */
  readonly labSlug: LabDossier['slug'] | null;
}

const GOALS: readonly Goal[] = [
  { label: 'Pre-Compliance Scan', labSlug: 'diagnostics' },
  { label: 'Full EMC/EMI', labSlug: 'emi-emc' },
  { label: 'Environmental Stress', labSlug: 'environmental' },
  { label: 'Find a Standard', labSlug: null },
];

/** Four one-click intents in a single hairline strip, directly beneath the hero. */
export function GoalStrip({ onNavigate }: GoalStripProps) {
  const go = (goal: Goal) => {
    const lab = LAB_DOSSIERS.find((d) => d.slug === goal.labSlug);
    if (!lab) {
      onNavigate('compliance');
      return;
    }
    onNavigate('services');
    jumpWhenReady(lab.sectionId);
  };

  return (
    <nav aria-label="Start with a goal" className="border-t border-[var(--border-hairline)]">
      <ul className="m-0 flex list-none flex-col p-0 lg:flex-row">
        {GOALS.map((goal, i) => {
          const lab = LAB_DOSSIERS.find((d) => d.slug === goal.labSlug);
          return (
            <li
              key={goal.label}
              className={`border-[var(--border-hairline)] lg:flex-1 ${i > 0 ? 'border-t lg:border-l lg:border-t-0' : ''}`}
            >
              <button
                type="button"
                onClick={() => go(goal)}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 px-0 py-5 text-left transition-colors hover:bg-[var(--canvas-inset)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--ink-primary)] lg:px-6 lg:first:pl-0"
              >
                <span className="flex flex-col gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
                    {lab ? `${lab.n} · ${lab.floor}` : 'Standards search'}
                  </span>
                  <span className="text-sm font-semibold text-[var(--ink-primary)]">{goal.label}</span>
                </span>
                <ArrowRight className="h-4 w-4 flex-none text-[var(--ink-muted)]" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
