import { ASSETS } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';
import { EngineeringJourney } from '../components/partners/EngineeringJourney';
import { IdentityDoors } from '../components/partners/IdentityDoors';
import { PartnerProfiles } from '../components/partners/PartnerProfiles';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface OperatingPartnersPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const ENQUIRY_NOTE = 'General testing requirement enquiry';
function jumpToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
  // Move focus with the scroll so keyboard and screen-reader users land in the section.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

const PRIMARY_BUTTON =
  'inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-md bg-[#D88A45] px-6 text-[15px] font-semibold text-[#0B162C] transition-[filter] hover:brightness-105';
const SECONDARY_BUTTON =
  'inline-flex min-h-[48px] cursor-pointer items-center rounded-md border border-[#E5E5E0] bg-white px-6 text-[15px] font-medium text-[#0B162C] transition-colors hover:bg-[#FAFAF9]';

function PartnersHero() {
  return (
    <PageHero
      eyebrow="Our consortium"
      title="Five partners, one engineering ecosystem."
      subtext="Organisations with complementary institutional and technical expertise, working together to support an integrated electronics engineering and testing ecosystem."
      actions={
        <>
          <button type="button" onClick={() => jumpToSection('directory')} className={PRIMARY_BUTTON}>
            Explore the consortium <span aria-hidden="true">&rarr;</span>
          </button>
          <button type="button" onClick={() => jumpToSection('journey')} className={SECONDARY_BUTTON}>
            Explore our capabilities
          </button>
        </>
      }
      image={{
        src: ASSETS.vibrationShaker,
        alt: 'The 3.5-Ton electrodynamic shaker and environmental chamber in MECF\u2019s Shock and Vibration Lab',
        caption: 'Shock and Vibration Lab \u00B7 Lower Ground \u00B7 MECF Pune',
        positionClass: 'object-[50%_58%]',
      }}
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
      <div className="overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
        <ResilientImage src={src} alt={alt} className={`block w-full object-cover ${className}`} />
      </div>
      <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
        {caption}
      </figcaption>
    </figure>
  );
}

function InfrastructureShowcase({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <section aria-labelledby="showcase-heading" className="border-t border-[#E5E5E0] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Unified infrastructure</p>
        <h2
          id="showcase-heading"
          className="mt-4 max-w-[900px] font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl lg:text-5xl"
        >
          An integrated environment for engineering progress.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[#52525B] md:text-lg">
          The directory at the entrance lists the laboratories on each floor. Each is run by the operator named in its
          profile; one building does not mean every partner performs every test.
        </p>
        <div className="mt-10 grid gap-8 md:mt-12 lg:mt-14 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <ShowcaseFigure
            src={ASSETS.climaticChambers}
            alt="Walk-in climatic chambers at MECF"
            caption="Walk-in climatic chambers"
            className="h-[240px] object-[40%_50%] md:h-[400px] lg:h-[520px]"
          />
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-1 lg:gap-8">
            <ShowcaseFigure
              src={ASSETS.vibrationShaker}
              alt="Shock and Vibration Lab"
              caption="Shock and Vibration Lab"
              className="h-[150px] object-[50%_62%] md:h-[240px] lg:h-[210px]"
            />
            <ShowcaseFigure
              src={ASSETS.designPrototype}
              alt="Design and Prototype Centre"
              caption="Design Centre"
              className="h-[150px] object-[50%_25%] md:h-[240px] lg:h-[210px]"
            />
          </div>
        </div>
        <div className="mt-10">
          <button type="button" onClick={() => onNavigate('services')} className={SECONDARY_BUTTON}>
            Explore the Services page
          </button>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="block border-t border-[#E5E5E0] py-4 transition-colors hover:bg-white">
      <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">{label}</span>
      <span className="mt-1.5 block break-words font-sans text-lg font-semibold tracking-[-0.025em] text-[#0B162C] md:text-xl">
        {value}
      </span>
    </a>
  );
}

function ClosingCta({ onEnquire }: { onEnquire: (note: string) => void }) {
  return (
    <section id="contact" className="border-t border-[#E5E5E0] bg-[#FAFAF9]">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl lg:text-5xl">
            Built through collaboration. Designed for engineering progress.
          </h2>
          <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[#52525B] md:text-lg">
            Discover how MECF&rsquo;s connected engineering ecosystem can support your product development and testing
            requirements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <button type="button" onClick={() => onEnquire(ENQUIRY_NOTE)} className={PRIMARY_BUTTON}>
              Discuss your requirements <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
        <div>
          <ContactRow label="Lab desk" value="+91 99756 06686" href="tel:+919975606686" />
          <ContactRow label="Office" value="+91-20-29970416" href="tel:+912029970416" />
          <ContactRow label="General manager" value="gm@mecf.in" href="mailto:gm@mecf.in" />
          <ContactRow label="CEO" value="ceo@mecf.in" href="mailto:ceo@mecf.in" />
          <p className="m-0 border-t border-[#E5E5E0] pt-4 text-[13px] text-[#52525B]">
            Monday&nbsp;&ndash;&nbsp;Friday, 09:00&nbsp;AM&nbsp;&ndash;&nbsp;05:00&nbsp;PM&nbsp;IST
          </p>
        </div>
      </div>
    </section>
  );
}

export function OperatingPartnersPage({ onNavigate, onEnquireWithNote }: OperatingPartnersPageProps) {
  return (
    <div>
      <PartnersHero />
      <IdentityDoors />
      <PartnerProfiles />
      <EngineeringJourney onNavigate={onNavigate} />
      <InfrastructureShowcase onNavigate={onNavigate} />
      <ClosingCta onEnquire={onEnquireWithNote} />
    </div>
  );
}
