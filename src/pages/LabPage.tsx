import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EditorialHero } from '../components/EditorialHero';
import { SectionHeading } from '../components/SectionHeading';
import { LAB_DOSSIERS, nb, type LabDossier } from '../data/labDossiers';
import { STAGE_FOUR_SPECS, STAGE_GROUPS, STAGE_THREE_SPECS, type StageNumber } from '../data/servicesContent';
import { PAGE_PATH, labPath } from '../router';

interface LabPageProps {
  lab: LabDossier;
  onNavigate: (target: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const SUBHEAD = 'm-0 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]';

/** Headline figures, for the two labs that have verified ones. */
const KEY_FIGURES: Readonly<Partial<Record<StageNumber, readonly { label: string; value: string }[]>>> = {
  '03': STAGE_THREE_SPECS.map((spec) => ({ label: spec.rangeLabel, value: spec.rangeValue })),
  '04': STAGE_FOUR_SPECS,
};

/** A plain left click stays in the app; anything else (new tab, new window) is left to the browser. */
function linkTo(path: string, onNavigate: (target: string) => void) {
  return {
    href: path,
    onClick: (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      onNavigate(path);
    },
  };
}

/** One laboratory on its own page, at /services/<slug>. */
export function LabPage({ lab, onNavigate, onEnquireWithNote }: LabPageProps) {
  const isChamber = lab.slug === 'emi-emc';
  const groups = STAGE_GROUPS[lab.n];
  const figures = KEY_FIGURES[lab.n] ?? [];
  const enquire = () => onEnquireWithNote(`Enquiry about the ${lab.lab} (${lab.floor}), operated by ${lab.operator}.`);

  return (
    <div className="bg-[var(--canvas)]">
      <EditorialHero
        title={`${lab.lab}.`}
        subtext={nb(lab.summary)}
        image={{ src: lab.photo, alt: lab.photoAlt, positionClass: lab.photoPosition }}
        watermark={isChamber ? '10 m' : undefined}
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <button type="button" onClick={enquire} className="btn-primary">
            Enquire about this lab <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <a {...linkTo(PAGE_PATH.services, onNavigate)} className="text-link">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All capabilities
          </a>
        </div>
      </EditorialHero>

      <section aria-labelledby="lab-detail-heading" className="section-y border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
        <div className="page-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="lab-detail-heading" title={lab.title} />
            <dl className="m-0 flex flex-wrap gap-x-10 gap-y-3">
              {[['Operated by', lab.operator], ['Floor', lab.floor]].map(([label, value]) => (
                <div key={label}>
                  <dt className={SUBHEAD}>{label}</dt>
                  <dd className="m-0 mt-1 text-sm font-semibold text-[var(--ink-primary)]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {figures.length > 0 && (
            <dl aria-label="Key figures" className={`m-0 mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 ${figures.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {figures.map((figure) => (
                <div key={figure.label} className="card border-t-2 border-t-[var(--brand-green)] p-4">
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">{figure.label}</dt>
                  <dd className="m-0 mt-2 text-lg font-semibold leading-snug text-[var(--ink-primary)]">{nb(figure.value)}</dd>
                </div>
              ))}
            </dl>
          )}

          <h3 className={`mt-10 ${SUBHEAD}`}>Equipment and capabilities</h3>
          <div className={`mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 ${groups.length === 3 ? 'lg:grid-cols-3' : ''}`}>
            {groups.map((group) => (
              <div key={group.label} className="card p-5">
                <h4 className="m-0 text-base font-semibold text-[var(--ink-primary)]">{group.label}</h4>
                <ul className="m-0 mt-3 list-none p-0">
                  {group.items.map((item) => (
                    <li key={item} className="border-t border-[var(--border-hairline)] py-2.5 text-sm text-[var(--ink-primary)]">
                      {nb(item)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className={`mt-10 ${SUBHEAD}`}>Test standards</h3>
          {lab.standards.length > 0 ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {lab.standards.map((standard) => (
                  <li key={standard} className="chip">
                    {nb(standard)}
                  </li>
                ))}
              </ul>
              <a {...linkTo(`${PAGE_PATH.compliance}?lab=${lab.slug}`, onNavigate)} className="text-link">
                See what each standard covers <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <p className="m-0 mt-3 text-sm text-[var(--ink-muted)]">The lab desk confirms which standards apply.</p>
          )}

          {isChamber && (
            <p className="m-0 mt-8 border-t border-[var(--border-hairline)] pt-4">
              <a {...linkTo(PAGE_PATH['emc-emi-environment'], onNavigate)} className="text-link">
                Full EMC/EMI datasheet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          )}
        </div>
      </section>

      <nav aria-label="Other laboratories" className="section-y">
        <div className="page-container">
          <SectionHeading title="The other labs" />
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-3">
            {LAB_DOSSIERS.filter((other) => other.slug !== lab.slug).map((other) => (
              <li key={other.slug}>
                <a
                  {...linkTo(labPath(other.slug), onNavigate)}
                  className="card card-link pressable flex h-full items-center justify-between gap-4 px-4 py-4"
                >
                  <span>
                    <span className="block font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">{other.n} · {other.floor}</span>
                    <span className="mt-1 block text-base font-semibold text-[var(--ink-primary)]">{other.lab}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 flex-none text-[var(--accent-copper-ink)]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
