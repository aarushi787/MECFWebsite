import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/konkData';
import { ConsortiumLedger } from '../components/partners/ConsortiumLedger';
import { ConsortiumEcosystemDiagram } from '../components/partners/ConsortiumEcosystemDiagram';
import { PARTNERS } from '../data/partnersContent';
import { EditorialHero } from '../components/EditorialHero';
import { ResilientImage } from '../components/ResilientImage';
import { SectionHeading } from '../components/SectionHeading';

interface OperatingPartnersPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote?: (note: string) => void;
}

/** One photo per laboratory, in stage order. */
const LAB_PHOTOS = [
  { src: ASSETS.designPrototype, alt: 'Workstations and instruments at the Design Centre', lab: 'Design Centre', operator: '3D Engineering Automation', position: 'object-[55%_50%]' },
  { src: ASSETS.rfInstrumentation, alt: 'Circuit board and instruments on a test bench', lab: 'Test & Measurement Lab', operator: 'Cyronics Instruments', position: 'object-center' },
  { src: ASSETS.vibrationShaker, alt: 'Electrodynamic shaker in the Shock and Vibration Lab', lab: 'Environmental Labs', operator: 'TÜV Rheinland India', position: 'object-[50%_62%]' },
  { src: '/assets/images/facility/emc-chamber-antenna-rf.jpg', alt: 'Antenna and equipment inside an anechoic chamber', lab: 'EMI/EMC Chamber', operator: 'TÜV Rheinland India', position: 'object-center' },
] as const;

function InfrastructureShowcase() {
  return (
    <section aria-labelledby="showcase-heading" className="border-t border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="page-container section-y">
        <SectionHeading
          id="showcase-heading"
          title="An integrated environment for engineering progress."
          intro="The directory at the entrance lists the laboratories on each floor. Each is run by the operator named in its profile; one building does not mean every partner performs every test."
        />
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_PHOTOS.map((photo) => (
            <figure key={photo.lab} className="m-0">
              <div className="overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-[var(--canvas-inset)]">
                <ResilientImage src={photo.src} alt={photo.alt} className={`block aspect-[4/3] w-full object-cover ${photo.position}`} />
              </div>
              <figcaption className="mt-3">
                <span className="block text-sm font-semibold text-[var(--ink-primary)]">{photo.lab}</span>
                <span className="block text-[13px] text-[var(--ink-muted)]">{photo.operator}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingStrip({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <section aria-labelledby="partners-next-heading" className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
      <div className="page-container section-y flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <SectionHeading
          id="partners-next-heading"
          className="max-w-2xl"
          title="Put the consortium to work on your product."
          intro="See what each laboratory offers, or send the lab desk your test requirements."
        />
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" onClick={() => onNavigate('services')} className="btn-primary">
            Explore testing capabilities <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          {[
            { label: 'Contact the lab desk', target: 'contact' },
            { label: 'Governance & non-profit framework', target: 'about' },
          ].map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => onNavigate(link.target)}
              className="text-link"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OperatingPartnersPage({ onNavigate, onEnquireWithNote }: OperatingPartnersPageProps) {
  return (
    <div>
      <EditorialHero
        title="Five partners, one engineering ecosystem."
        subtext="Organisations with complementary institutional and technical expertise, working together to support an integrated electronics engineering and testing ecosystem."
        image={{ src: '/assets/images/clients/team-meet-hero.jpg', alt: 'Representatives in discussion at the entrance of the MECF facility', positionClass: 'object-[45%_30%]' }}
      >
        <ul aria-label="The five partners" className="m-0 mt-8 flex list-none flex-wrap gap-2.5 p-0">
          {PARTNERS.map((partner) => (
            <li key={partner.id} className="flex h-16 w-24 items-center justify-center card overflow-hidden p-2">
              <img src={partner.logo} alt={partner.name} style={{ transform: `scale(${partner.logoScale})` }} className="h-full w-full object-contain" />
            </li>
          ))}
        </ul>
      </EditorialHero>
      <ConsortiumEcosystemDiagram />
      <ConsortiumLedger onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
      <InfrastructureShowcase />
      <ClosingStrip onNavigate={onNavigate} />
    </div>
  );
}
