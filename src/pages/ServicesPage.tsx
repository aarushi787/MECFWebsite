import { LAB_DOSSIERS } from '../data/labDossiers';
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

export function ServicesPage({ onEnquireWithNote }: ServicesPageProps) {
  return (
    <div className="bg-[var(--canvas)]">
      <EditorialHero
        eyebrow="Testing & Validation · 4 Laboratories"
        title="From first design to final validation."
        subtext="Design, diagnostics, environmental stress and electromagnetic interference and compatibility (EMI/EMC) chamber testing on one campus in the Maharashtra Industrial Development Corporation (MIDC) estate at Bhosari, Pune. Open to industry, micro, small and medium enterprises (MSMEs), startups and institutions."
        image={{ src: ASSETS.anechoicChamber, alt: 'The 10 m semi-anechoic chamber at MECF Pune', positionClass: 'object-[70%_50%]' }}
        hasOverlap
      >
        <p className="mt-6 border-l-2 border-[var(--brand-green)] pl-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          ISO/IEC 17025 is the international standard for testing-laboratory competence.
        </p>
      </EditorialHero>

      <LabJumpBar />

      <h2 className="sr-only">The four laboratories</h2>

      {LAB_DOSSIERS.map((dossier, index) => (
        <LabDossierSection key={dossier.slug} dossier={dossier} index={index} onEnquire={onEnquireWithNote} />
      ))}

      <LabComparison />

      <SpecimenFitCheck />
    </div>
  );
}
