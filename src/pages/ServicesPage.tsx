import { ASSETS } from '../data/konkData';
import { LAB_DOSSIERS, nb } from '../data/labDossiers';
import { PageIndexHeader } from '../components/dossier/PageIndexHeader';
import { SectionEyebrow } from '../components/SectionEyebrow';
import { SpecPairList } from '../components/dossier/SpecPairList';
import { SpecimenFitCheck } from '../components/SpecimenFitCheck';

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function ServicesPage(_props: ServicesPageProps) {
  return (
    <div className="bg-[var(--canvas)]">
      <PageIndexHeader
        eyebrow="Engineering infrastructure"
        status="ISO/IEC 17025"
        title="From first design to final validation."
        subtext="Design, diagnostics, environmental stress and EMI/EMC chamber testing on one campus in MIDC Bhosari, Pune, open to industry, MSMEs, startups and institutions."
        image={{
          src: ASSETS.vibrationShaker,
          alt: 'The 3.5-Ton electrodynamic shaker and environmental chamber in MECF’s Shock and Vibration Lab',
          caption: 'Shock and Vibration Lab · Lower Ground · MECF Pune',
          positionClass: 'object-[60%_50%]',
        }}
      />

      <section aria-label="MECF testing laboratories" className="border-b border-[var(--border-hairline)] bg-white py-14 lg:py-16">
        <div className="page-container flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionEyebrow>Four laboratories</SectionEyebrow>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-3xl">
              Equipment and standards, floor by floor.
            </h2>
          </div>
          <p className="m-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">MIDC Bhosari, Pune</p>
        </div>
      </section>

      {LAB_DOSSIERS.map((dossier, index) => {
        const isPhotoRight = index % 2 === 1;
        const metaPairs = [
          { label: 'Floor', value: `${dossier.floor} (${dossier.floorCode})` },
          { label: 'Operating partner', value: dossier.operator },
        ];
        return (
          <section
            key={dossier.slug}
            id={dossier.sectionId}
            aria-label={dossier.lab}
            className={`scroll-mt-20 border-b border-[var(--border-hairline)] py-16 lg:py-24 ${
              index % 2 === 0 ? 'bg-[var(--canvas-inset)]' : 'bg-white'
            }`}
          >
            <div className="page-container grid grid-cols-12 gap-x-8 gap-y-10 lg:items-center lg:gap-x-12">
              <figure className={`col-span-12 m-0 lg:col-span-6 ${isPhotoRight ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-[var(--canvas-inset)]">
                  <img
                    src={dossier.photo}
                    alt={dossier.photoAlt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${dossier.photoPosition}`}
                  />
                </div>
                <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {dossier.lab} · {dossier.floor} · MECF Pune
                </figcaption>
              </figure>

              <div className={`col-span-12 min-w-0 lg:col-span-6 ${isPhotoRight ? 'lg:order-1' : ''}`}>
                <p className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-[var(--brand-green)]">
                  {dossier.n} · {dossier.floorCode} · {dossier.floor}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-3xl">
                  {dossier.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-[15px]">{nb(dossier.summary)}</p>

                <SpecPairList items={metaPairs} className="mt-6" />

                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand-green)]">
                  Key equipment &amp; specifications
                </p>
                <ul className="m-0 mt-3 list-none border-t border-[var(--border-hairline)] p-0">
                  {dossier.equipment.map((item) => (
                    <li key={item} className="border-b border-[var(--border-hairline)] py-2.5 text-sm text-[var(--ink-primary)]">
                      {nb(item)}
                    </li>
                  ))}
                </ul>

                {dossier.standards.length > 0 && (
                  <>
                    <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand-green)]">
                      Standards covered ({dossier.standards.length})
                    </p>
                    <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                      {dossier.standards.map((std) => (
                        <li
                          key={std}
                          className="rounded border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-white px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)]"
                        >
                          {nb(std)}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <SpecimenFitCheck />

    </div>
  );
}
