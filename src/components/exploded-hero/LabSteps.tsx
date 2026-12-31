import { ArrowRight } from 'lucide-react';
import { LAB_DOSSIERS } from '../../data/labDossiers';
import { labPath } from '../../router';
import { SpaLink } from '../SpaLink';
import { LAB_STAGES } from './stages';

/**
 * The four labs, each a link to its page. With `active` set (the scrolling stage) the current
 * one is lit and its line shown above; without it (still image) every lab is listed with its line.
 */
export function LabSteps({ active }: { active?: number }) {
  const isScrolling = active !== undefined;
  return (
    <div className={isScrolling ? 'absolute inset-x-0 bottom-4' : 'mt-6'}>
      {isScrolling && (
        <p className="m-0 mb-3 text-sm leading-snug text-[var(--mecf-blueprint-muted)]">{LAB_STAGES[active].line}</p>
      )}
      <ol aria-label="The four labs" className={`m-0 grid list-none gap-x-4 p-0 ${isScrolling ? 'grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {LAB_STAGES.map((stage, index) => {
          const isActive = !isScrolling || index === active;
          const lab = LAB_DOSSIERS.find((dossier) => dossier.slug === stage.slug);
          return (
            <li
              key={stage.slug}
              className={`border-t-2 pt-3 transition-colors duration-300 ${isScrolling && isActive ? 'border-[var(--mecf-blueprint-accent)]' : 'border-[var(--mecf-blueprint-line)]'}`}
            >
              <SpaLink to={labPath(stage.slug)} aria-current={isScrolling && isActive ? 'step' : undefined} className="group block min-h-[44px] pb-2">
                <span className={`block text-sm font-semibold transition-colors duration-300 ${isActive ? 'text-[var(--mecf-blueprint-ink)]' : 'text-[var(--mecf-blueprint-muted)]'}`}>
                  {lab?.lab}
                  <ArrowRight className="ml-1 inline h-4 w-4 align-[-0.15em] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                {!isScrolling && <span className="mt-1 block text-[0.8125rem] leading-snug text-[var(--mecf-blueprint-muted)]">{stage.line}</span>}
              </SpaLink>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
