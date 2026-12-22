import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/konkData';
import { LAB_DOSSIERS, nb } from '../data/labDossiers';
import { PageIndexHeader } from '../components/dossier/PageIndexHeader';
import { HairlineDossierRow } from '../components/dossier/HairlineDossierRow';
import { SpecPairList } from '../components/dossier/SpecPairList';
import { SpecimenFitCheck } from '../components/SpecimenFitCheck';

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

function jumpToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

export function ServicesPage({ onNavigate, onEnquireWithNote }: ServicesPageProps) {
  return (
    <div className="bg-[var(--canvas)]">
      <PageIndexHeader
        eyebrow="Engineering infrastructure"
        status="ISO/IEC 17025"
        title="From first design to final validation."
        subtext="Design, diagnostics, environmental stress and EMI/EMC chamber testing on one campus in MIDC Bhosari, Pune, open to industry, MSMEs, startups and institutions."
        actions={
          <>
            <button type="button" onClick={() => jumpToSection('services-labs')} className="btn-primary">
              Explore the labs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onEnquireWithNote('General testing requirement enquiry')}
              className="cursor-pointer text-sm font-medium text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] transition-colors hover:decoration-[var(--accent-copper)]"
            >
              Discuss your requirements
            </button>
          </>
        }
        image={{
          src: ASSETS.vibrationShaker,
          alt: 'The 3.5-Ton electrodynamic shaker and environmental chamber in MECF’s Shock and Vibration Lab',
          caption: 'Shock and Vibration Lab · Lower Ground · MECF Pune',
          positionClass: 'object-[60%_50%]',
        }}
      />

      <section
        id="services-labs"
        aria-label="MECF testing laboratories"
        className="bg-[var(--canvas-inset)] py-20 lg:py-24"
      >
        <div className="page-container">
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
                Four laboratories
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-3xl">
                Select a floor to inspect equipment and standards.
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              MIDC Bhosari, Pune
            </p>
          </div>

          <div className="border-t border-[var(--border-hairline)]">
            {LAB_DOSSIERS.map((dossier) => {
              const metaPairs = [
                { label: 'Floor', value: `${dossier.floor} (${dossier.floorCode})` },
                { label: 'Operating partner', value: dossier.operator },
              ];

              return (
                <HairlineDossierRow
                  key={dossier.slug}
                  id={dossier.sectionId}
                  index={dossier.n}
                  title={dossier.lab}
                  meta={`${dossier.floorCode} · ${dossier.floor}`}
                >
                  <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:items-center lg:gap-x-8">
                    <figure className="col-span-12 m-0 lg:col-span-5">
                      <div className="overflow-hidden border border-[var(--border-hairline)] bg-[var(--canvas)]">
                        <img
                          src={dossier.photo}
                          alt={dossier.photoAlt}
                          loading="lazy"
                          decoding="async"
                          className={`aspect-[16/10] w-full object-cover ${dossier.photoPosition}`}
                        />
                      </div>
                      <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {dossier.lab} · {dossier.floor} · MECF Pune
                      </figcaption>
                    </figure>

                    <div className="col-span-12 min-w-0 lg:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                          {dossier.title}
                        </h3>
                        {dossier.standards.length > 0 && (
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            {dossier.standards.length} standards mapped
                          </span>
                        )}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] md:text-[15px]">
                        {nb(dossier.summary)}
                      </p>

                      <SpecPairList items={metaPairs} className="mt-6" />

                      <div className="mt-8">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
                          Key equipment &amp; specifications
                        </p>
                        <ul className="m-0 mt-3 list-none border-t border-[var(--border-hairline)] p-0">
                          {dossier.equipment.map((item) => (
                            <li
                              key={item}
                              className="border-b border-[var(--border-hairline)] py-2.5 text-sm text-[var(--ink-primary)]"
                            >
                              {nb(item)}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {dossier.standards.length > 0 && (
                        <div className="mt-8">
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
                            Standards covered
                          </p>
                          <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                            {dossier.standards.map((std) => (
                              <li
                                key={std}
                                className="border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)]"
                              >
                                {nb(std)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <button type="button" onClick={() => onEnquireWithNote(dossier.enquiryNote)} className="btn-primary">
                          Book a test slot
                          <span aria-hidden="true">→</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(`compliance?lab=${dossier.slug}`)}
                          className="cursor-pointer text-sm font-medium text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
                        >
                          View standards
                        </button>
                      </div>
                    </div>
                  </div>
                </HairlineDossierRow>
              );
            })}
          </div>
        </div>
      </section>

      <SpecimenFitCheck
        onBookSlot={(_queryString, summaryNote) => {
          onEnquireWithNote(summaryNote);
        }}
      />

    </div>
  );
}
