import { LAB_DOSSIERS } from '../data/labDossiers';
import { ChamberDossier } from '../components/dossier/ChamberDossier';
import { SpecSheet } from '../components/dossier/SpecSheet';
import { LabDossierSection } from '../components/dossier/LabDossierSection';
import { LabJumpBar } from '../components/dossier/LabJumpBar';
import { LabComparison } from '../components/dossier/LabComparison';
import { EditorialHero } from '../components/EditorialHero';
import { ASSETS } from '../data/konkData';
import { SpecimenFitCheck } from '../components/SpecimenFitCheck';
import { ArrowRight } from 'lucide-react';
import { LabPage } from './LabPage';
import { useAppLocation } from '../router';

interface ServicesPageProps {
  onNavigate: (target: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function ServicesPage({ onNavigate, onEnquireWithNote }: ServicesPageProps) {
  const { slug } = useAppLocation();
  const lab = LAB_DOSSIERS.find((dossier) => dossier.slug === slug);
  if (lab) return <LabPage lab={lab} onNavigate={onNavigate} onEnquireWithNote={onEnquireWithNote} />;

  return (
    <div className="bg-[var(--canvas)]">
      <div className="print:hidden">
        <EditorialHero
          title="From first design to final validation."
          subtext="Design, diagnostics, environmental and EMI/EMC testing on one campus at MIDC Bhosari, Pune."
          watermark="10 m"
          image={{ src: ASSETS.anechoicChamber, alt: 'The 10 m semi-anechoic chamber at MECF Pune', positionClass: 'object-[70%_50%]' }}
          hasOverlap
        >
          <button type="button" onClick={() => onNavigate('contact')} className="btn-primary mt-8">
            Enquire about testing <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </EditorialHero>
      </div>

      <div className="print:hidden">
        <LabJumpBar />

        <div className="page-container pt-6">
          <p className="m-0 w-fit rounded-md border border-[var(--mecf-accent-line)] bg-[var(--mecf-accent-tint)] px-3 py-2 text-sm leading-relaxed text-[var(--ink-primary)]">
            ISO/IEC 17025 is the international standard for testing-laboratory competence.
          </p>
        </div>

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

      {/* Printing gives only this ledger. */}
      <SpecSheet onEnquire={onEnquireWithNote} />
    </div>
  );
}
