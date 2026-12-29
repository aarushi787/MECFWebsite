import { ArrowDown, Link2 } from 'lucide-react';
import { nb, type LabDossier } from '../../data/labDossiers';
import { STAGE_GROUPS } from '../../data/servicesContent';
import { ResilientImage } from '../ResilientImage';
import { CopyButton, labUrl } from './CopyButton';
import { labPath, navigate } from '../../router';

/** Verified chamber figures, one cell each. */
const SPECS: readonly (readonly [string, string])[] = [
  ['Frequency range', '9 kHz – 40 GHz'],
  ['Turntable', 'Ø 3 m'],
  ['Turntable load', '3,000 kg'],
  ['Antenna mast', '1 m – 4 m'],
  ['Lining', 'Ferrite tiles & hybrid absorbers'],
];

const LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-green)]';

/** Lab 04, set apart on a soft mist ground. */
export function ChamberDossier({ dossier, onEnquire }: { dossier: LabDossier; onEnquire: (note: string) => void }) {
  return (
    <>
      <div className="flex flex-col items-center gap-2 pb-2 pt-6">
        <span aria-hidden="true" className="h-8 w-px bg-[var(--line-strong)]" />
        <p className="m-0 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Lower Ground <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 -rotate-90" /> <span className="sr-only">to</span> Second floor
        </p>
      </div>
      <section id={dossier.sectionId} aria-label={dossier.lab} data-surface="chamber" className="section-y scroll-mt-10">
        <span id={dossier.slug} className="absolute inset-x-0 top-0 scroll-mt-10" />
        <div className="page-container grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-12">
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-2">
              <p className="m-0 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--mecf-accent-line)]" />
                {dossier.n} · {dossier.floor}
              </p>
              <CopyButton getText={() => labUrl(dossier.slug)} label={`Copy link to ${dossier.lab}`} doneMessage="Link copied" className={`text-[var(--ink-muted)] hover:text-[var(--ink-primary)] ${FOCUS}`}>
                <Link2 aria-hidden="true" className="h-4 w-4" />
              </CopyButton>
            </div>
            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-3xl">10&nbsp;m semi-anechoic chamber</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-[15px]">{nb(dossier.summary)}</p>
            <p className="mt-3 text-sm text-[var(--ink-primary)]">Operated by {dossier.operator}</p>

            {STAGE_GROUPS['04'].map((group) => (
              <div key={group.label} className="mt-5 border-t border-[var(--mecf-sage-line)] pt-3">
                <p className={`m-0 ${LABEL}`}>{group.label}</p>
                <p className="m-0 mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">{group.items.join(' · ')}</p>
              </div>
            ))}

            <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Mapped test standards">
              {dossier.standards.map((std) => (
                <li key={std} className="chip">
                  {nb(std)}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onEnquire(`Enquiry about the ${dossier.lab} (${dossier.floor}), operated by ${dossier.operator}.`)}
              className="text-link mt-6"
            >
              Enquire about this lab
            </button>
            <a
              href={labPath(dossier.slug)}
              onClick={(event) => {
                event.preventDefault();
                navigate(labPath(dossier.slug));
              }}
              className="text-link ml-6 mt-6"
            >
              Open the {dossier.lab} page
            </a>
          </div>

          <div className="col-span-12 min-w-0 lg:col-span-6">
            <figure className="m-0">
              <ResilientImage
                src={dossier.photo}
                alt={dossier.photoAlt}
                fallbackTitle={dossier.lab}
                loading="lazy"
                className={`block w-full rounded-[var(--mecf-blueprint-radius)] border border-[var(--mecf-sage-line)] ${dossier.photoRatio}`}
              />
            </figure>
            <dl className="m-0 mt-4 grid grid-cols-1 border-t border-[var(--mecf-sage-line)] sm:grid-cols-2 sm:gap-x-6">
              {SPECS.map(([label, value]) => (
                <div key={label} className="border-b border-[var(--mecf-sage-line)] py-3">
                  <dt className={LABEL}>{label}</dt>
                  <dd className="m-0 mt-1 font-mono text-sm tabular-nums text-[var(--ink-primary)]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
