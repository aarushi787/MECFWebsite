import { Link2 } from 'lucide-react';
import { nb, type LabDossier } from '../../data/labDossiers';
import { ResilientImage } from '../ResilientImage';
import { HoverZoom } from '../../motion/HoverZoom';
import { SpecPairList } from './SpecPairList';
import { CopyButton, labUrl } from './CopyButton';

interface LabDossierSectionProps {
  dossier: LabDossier;
  /** Position in the list; sets the surface and which side the photo sits on. */
  index: number;
  onEnquire: (note: string) => void;
}

const SUBHEAD = 'm-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand-green)]';

function enquiryNote(dossier: LabDossier): string {
  return `Enquiry about the ${dossier.lab} (${dossier.floor}), operated by ${dossier.operator}.`;
}

/** One laboratory: photo, summary, operator, equipment and the standards it tests to. */
export function LabDossierSection({ dossier, index, onEnquire }: LabDossierSectionProps) {
  const isPhotoRight = index % 2 === 1;
  const surface = index % 2 === 0 ? 'bg-[var(--canvas-inset)]' : 'bg-[var(--canvas)]';

  return (
    <section
      id={dossier.sectionId}
      aria-label={dossier.lab}
      className={`section-y scroll-mt-10 border-b border-[var(--border-hairline)] ${surface}`}
    >
      {/* Target of /services#<lab-slug>. */}
      <span id={dossier.slug} className="absolute inset-x-0 top-0 scroll-mt-10" />
      <div className="page-container grid grid-cols-12 gap-x-8 gap-y-10 lg:items-center lg:gap-x-12">
        <figure className={`col-span-12 m-0 lg:col-span-6 ${isPhotoRight ? 'lg:order-2' : ''}`}>
          <div className={`overflow-hidden rounded-[var(--mecf-blueprint-radius)] border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-[var(--canvas-inset)] ${dossier.photoRatio}`}>
            <HoverZoom className="h-full">
              <ResilientImage
                src={dossier.photo}
                alt={dossier.photoAlt}
                fallbackTitle={dossier.lab}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </HoverZoom>
          </div>
          <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
            {dossier.lab} · MECF Pune
          </figcaption>
        </figure>

        <div className={`col-span-12 min-w-0 lg:col-span-6 ${isPhotoRight ? 'lg:order-1' : ''}`}>
          <div className="flex flex-wrap items-center gap-x-2">
            <p className="m-0 font-mono text-xs uppercase tabular-nums tracking-[0.14em] text-[var(--brand-green)]">
              {dossier.n} · {dossier.floor}
            </p>
            <CopyButton getText={() => labUrl(dossier.slug)} label={`Copy link to ${dossier.lab}`} doneMessage="Link copied" className="text-[var(--ink-muted)] hover:text-[var(--ink-primary)]">
              <Link2 aria-hidden="true" className="h-4 w-4" />
            </CopyButton>
          </div>
          <h3 className="mt-1 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-3xl">
            {dossier.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-[15px]">{nb(dossier.summary)}</p>

          <SpecPairList items={[{ label: 'Operated by', value: dossier.operator }]} className="mt-6" />

          <p className={`mt-6 ${SUBHEAD}`}>Equipment and specifications</p>
          <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-x-6 border-t border-[var(--border-hairline)] p-0 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {dossier.equipment.map((item) => (
              <li key={item} className="border-b border-[var(--border-hairline)] py-2.5 text-sm text-[var(--ink-primary)]">
                {nb(item)}
              </li>
            ))}
          </ul>

          {dossier.standards.length > 0 && (
            <>
              <p className={`mt-6 ${SUBHEAD}`}>Test standards ({dossier.standards.length})</p>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                {dossier.standards.map((std) => (
                  <li
                    key={std}
                    className="rounded-[var(--mecf-blueprint-radius)] border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-white px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)]"
                  >
                    {nb(std)}
                  </li>
                ))}
              </ul>
            </>
          )}

          <button
            type="button"
            onClick={() => onEnquire(enquiryNote(dossier))}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
          >
            Enquire about this lab
          </button>
        </div>
      </div>
    </section>
  );
}
