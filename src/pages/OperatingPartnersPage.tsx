import { ASSETS } from '../data/konkData';
import { EngineeringJourney } from '../components/partners/EngineeringJourney';
import { ConsortiumLedger } from '../components/partners/ConsortiumLedger';
import { ConsortiumEcosystemDiagram } from '../components/partners/ConsortiumEcosystemDiagram';
import { PageHero } from '../components/PageHero';
import { ConsortiumEmblem } from '../components/partners/ConsortiumEmblem';
import { ResilientImage } from '../components/ResilientImage';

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
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">Unified infrastructure</p>
        <h2
          id="showcase-heading"
          className="mt-4 max-w-[900px] font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--ink-primary)] md:text-4xl lg:text-5xl"
        >
          An integrated environment for engineering progress.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
          The directory at the entrance lists the laboratories on each floor. Each is run by the operator named in its
          profile; one building does not mean every partner performs every test.
        </p>
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-12 lg:mt-14 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-7">
          <ShowcaseFigure
            src={ASSETS.anechoicChamber}
            alt="The 10 m semi-anechoic chamber at MECF"
            caption="10 m semi-anechoic chamber"
            className="h-[240px] object-[40%_50%] md:h-[400px] lg:h-[520px]"
          />
          </div>
          <div className="col-span-12 flex gap-5 lg:col-span-5 lg:flex-col lg:gap-8">
            <div className="min-w-0 flex-1">
            <ShowcaseFigure
              src={ASSETS.vibrationShaker}
              alt="Shock and Vibration Lab"
              caption="Shock and Vibration Lab"
              className="h-[150px] object-[50%_62%] md:h-[240px] lg:h-[210px]"
            />
            </div>
            <div className="min-w-0 flex-1">
            <ShowcaseFigure
              src="/assets/images/facility/bench-oscilloscope-engineer.jpg"
              alt="An engineer inspecting a circuit board at an instrumented bench"
              caption="Pre-compliance bench"
              className="h-[150px] object-[50%_40%] md:h-[240px] lg:h-[210px]"
            />
            </div>
          </div>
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
