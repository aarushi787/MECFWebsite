import { ASSETS } from '../data/konkData';
import { EngineeringJourney } from '../components/partners/EngineeringJourney';
import { ConsortiumLedger } from '../components/partners/ConsortiumLedger';
import { ConsortiumEcosystemDiagram } from '../components/partners/ConsortiumEcosystemDiagram';
import { PageHero } from '../components/PageHero';
import { ConsortiumEmblem } from '../components/partners/ConsortiumEmblem';
import { ResilientImage } from '../components/ResilientImage';
import { SectionHeading } from '../components/SectionHeading';

interface OperatingPartnersPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote?: (note: string) => void;
}

function PartnersHero() {
  return (
    <PageHero
      eyebrow="Our consortium"
      title="Five partners, one engineering ecosystem."
      subtext="Organisations with complementary institutional and technical expertise, working together to support an integrated electronics engineering and testing ecosystem."
      visual={<ConsortiumEmblem />}
    />
  );
}

function ShowcaseFigure({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  className: string;
}) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-[var(--canvas-inset)]">
        <ResilientImage src={src} alt={alt} className={`block w-full object-cover ${className}`} />
      </div>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-faint)]">
        {caption}
      </figcaption>
    </figure>
  );
}

function InfrastructureShowcase({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <section aria-labelledby="showcase-heading" className="border-t border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="page-container section-y">
        <SectionHeading
          id="showcase-heading"
          eyebrow="Unified infrastructure"
          title="An integrated environment for engineering progress."
          intro="The directory at the entrance lists the laboratories on each floor. Each is run by the operator named in its profile; one building does not mean every partner performs every test."
        />
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-3 lg:gap-x-8">
          <ShowcaseFigure
            src={ASSETS.anechoicChamber}
            alt="The 10 m semi-anechoic chamber at MECF"
            caption="10 m semi-anechoic chamber"
            className="aspect-[4/3] object-[40%_50%]"
          />
          <ShowcaseFigure
            src={ASSETS.vibrationShaker}
            alt="Shock and Vibration Lab"
            caption="Shock and Vibration Lab"
            className="aspect-[4/3] object-[50%_62%]"
          />
          <ShowcaseFigure
            src="/assets/images/facility/bench-oscilloscope-engineer.jpg"
            alt="An engineer inspecting a circuit board at an instrumented bench"
            caption="Pre-compliance bench"
            className="aspect-[4/3] object-[50%_40%]"
          />
        </div>
      </div>
    </section>
  );
}

export function OperatingPartnersPage({ onNavigate, onEnquireWithNote }: OperatingPartnersPageProps) {
  return (
    <div>
      <PartnersHero />
      <ConsortiumEcosystemDiagram onEnquireWithNote={onEnquireWithNote} />
      <ConsortiumLedger onNavigate={onNavigate} />
      <EngineeringJourney onNavigate={onNavigate} />
      <InfrastructureShowcase onNavigate={onNavigate} />
    </div>
  );
}
