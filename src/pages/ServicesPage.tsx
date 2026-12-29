import { LAB_DOSSIERS } from '../data/labDossiers';
import { ChamberDossier } from '../components/dossier/ChamberDossier';
import { SpecSheet } from '../components/dossier/SpecSheet';
import { navigate, useAppLocation } from '../router';
import { LabDossierSection } from '../components/dossier/LabDossierSection';
import { LabJumpBar } from '../components/dossier/LabJumpBar';
import { LabComparison } from '../components/dossier/LabComparison';
import { EditorialHero } from '../components/EditorialHero';
import { ASSETS } from '../data/konkData';
import { SpecimenFitCheck } from '../components/SpecimenFitCheck';

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const VIEWS = [
  { id: 'showcase', label: 'Showcase', path: '/services' },
  { id: 'spec', label: 'Spec Sheet', path: '/services?view=spec' },
] as const;

export function ServicesPage({ onEnquireWithNote }: ServicesPageProps) {
  const view = useAppLocation().search.get('view') === 'spec' ? 'spec' : 'showcase';
  const isShowcase = view === 'showcase';

  return (
    <div className="bg-[var(--canvas)]">
      <div className="print:hidden">
        <EditorialHero
          title="From first design to final validation."
          subtext="Design, diagnostics, environmental stress and electromagnetic interference and compatibility (EMI/EMC) chamber testing on one campus in the Maharashtra Industrial Development Corporation (MIDC) estate at Bhosari, Pune. Open to industry, micro, small and medium enterprises (MSMEs), startups and institutions."
          image={{ src: ASSETS.anechoicChamber, alt: 'The 10 m semi-anechoic chamber at MECF Pune', positionClass: 'object-[70%_50%]' }}
          hasOverlap={isShowcase}
        >
          <p className="mt-6 rounded-md border border-[var(--mecf-accent-line)] bg-[var(--mecf-accent-tint)] px-3 py-2 text-sm leading-relaxed text-[var(--ink-primary)]">
            ISO/IEC 17025 is the international standard for testing-laboratory competence.
          </p>
          <div role="group" aria-label="Page view" className="mt-6 inline-flex rounded-[var(--mecf-blueprint-radius)] border border-[var(--line-strong)] bg-white">
            {VIEWS.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={view === option.id}
                onClick={() => navigate(option.path, { replace: true })}
                className={`min-h-[44px] cursor-pointer px-4 font-mono text-xs uppercase tracking-[0.12em] ${
                  view === option.id ? 'bg-[var(--mecf-blueprint-surface)] text-[var(--mecf-blueprint-ink)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </EditorialHero>
      </div>

      {isShowcase ? (
        <div className="print:hidden">
          <LabJumpBar />

          <h2 className="sr-only">The four laboratories</h2>

          {LAB_DOSSIERS.map((dossier, index) =>
            dossier.slug === 'emi-emc' ? (
              <ChamberDossier key={dossier.slug} dossier={dossier} onEnquire={onEnquireWithNote} />
            ) : (
              <LabDossierSection key={dossier.slug} dossier={dossier} index={index} onEnquire={onEnquireWithNote} />
            ),
          )}

          <LabComparison />

          <SpecimenFitCheck />
        </div>
      ) : null}

      {/* Printing always gives the ledger, whichever view is on screen. */}
      <div className={isShowcase ? 'hidden print:block' : undefined}>
        <SpecSheet onEnquire={onEnquireWithNote} />
      </div>
    </div>
  );
}
