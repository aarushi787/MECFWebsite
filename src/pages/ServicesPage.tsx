import { ASSETS } from '../data/konkData';
import { LAB_DOSSIERS } from '../data/labDossiers';
import { LabDossierSection } from '../components/dossier/LabDossierSection';
import { LabJumpBar } from '../components/dossier/LabJumpBar';
import { PageIndexHeader } from '../components/dossier/PageIndexHeader';
import { SpecimenFitCheck } from '../components/SpecimenFitCheck';

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function ServicesPage({ onEnquireWithNote }: ServicesPageProps) {
  return (
    <div className="bg-[var(--canvas)]">
      <PageIndexHeader
        eyebrow="Engineering infrastructure"
        status="ISO/IEC 17025"
        title="From first design to final validation."
        subtext="Design, diagnostics, environmental stress and electromagnetic interference and compatibility (EMI/EMC) chamber testing on one campus in the Maharashtra Industrial Development Corporation (MIDC) estate at Bhosari, Pune. Open to industry, micro, small and medium enterprises (MSMEs), startups and institutions. ISO/IEC 17025 is the international standard for testing-laboratory competence."
        image={{
          src: ASSETS.vibrationShaker,
          alt: 'The 3.5-Ton electrodynamic shaker and environmental chamber in MECF’s Shock and Vibration Lab',
          caption: 'Shock and Vibration Lab · Lower Ground · MECF Pune',
          positionClass: 'object-[60%_50%]',
        }}
      />

      <LabJumpBar />

      {LAB_DOSSIERS.map((dossier, index) => (
        <LabDossierSection key={dossier.slug} dossier={dossier} index={index} onEnquire={onEnquireWithNote} />
      ))}

      <SpecimenFitCheck />
    </div>
  );
}
