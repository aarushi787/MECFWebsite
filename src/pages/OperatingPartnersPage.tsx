import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/konkData';
import { PARTNERS } from '../data/partnersContent';
import { prefersReducedMotion } from '../engine/env';
import { EngineeringJourney } from '../components/partners/EngineeringJourney';
import { IdentityDoors } from '../components/partners/IdentityDoors';
import { PartnerLogo } from '../components/partners/PartnerLogo';
import { PartnerProfiles, openPartnerProfile } from '../components/partners/PartnerProfiles';
import { ResilientImage } from '../components/ResilientImage';
import { HoverZoom } from '../motion/HoverZoom';

interface OperatingPartnersPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const ENQUIRY_NOTE = 'General testing requirement enquiry';
const BLUEPRINT_GRID =
  'linear-gradient(rgba(232,237,247,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(232,237,247,0.16) 1px, transparent 1px)';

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
  'inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-[2px] bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110';
const SECONDARY_ON_DARK =
  'inline-flex min-h-[50px] cursor-pointer items-center rounded-[2px] border border-white/45 px-6 text-[15px] font-semibold text-[#E8EDF7] transition-colors hover:bg-white/10';
const SECONDARY_ON_LIGHT =
  'inline-flex min-h-[50px] cursor-pointer items-center rounded-[2px] border border-[var(--mecf-ink)] px-6 text-[15px] font-semibold text-[var(--mecf-ink)] transition-colors hover:bg-[var(--mecf-ink)]/5';

function PartnersHero() {
  return (
    <section
      className="bg-[var(--mecf-ink)]"
      style={{
        backgroundImage: BLUEPRINT_GRID,
        backgroundSize: '64px 64px',
        backgroundPosition: '-1px -1px',
      }}
    >
      <div className="bg-[linear-gradient(180deg,rgba(11,22,44,0.78),rgba(11,22,44,0.94))]">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-11 sm:px-10 md:pb-14 md:pt-16 lg:px-10 lg:pb-14 lg:pt-20">
          <div className="grid items-end gap-7 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <div>
              <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-amber)]">Our consortium</p>
              <h1 className="font-display text-[38px] font-extrabold leading-none tracking-tighter text-white sm:text-[42px] md:text-[62px] lg:text-[80px] xl:text-[88px]">
                Five partners.
                <br />
                One <span className="text-[var(--mecf-amber)]">engineering ecosystem.</span>
              </h1>
            </div>
            <div>
              <p className="max-w-[520px] text-base leading-relaxed text-[rgba(232,237,247,0.78)] md:text-lg lg:text-[19px]">
                MECF brings together organisations with complementary institutional and technical expertise to support
                an integrated electronics engineering and testing ecosystem.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <button type="button" onClick={() => jumpToSection('doors')} className={PRIMARY_BUTTON}>
                  Explore the consortium <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => jumpToSection('journey')} className={SECONDARY_ON_DARK}>
                  Explore our capabilities
                </button>
              </div>
            </div>
          </div>

          <div className="relative mt-10 md:mt-12 lg:mt-14">
            <ResilientImage
              src={ASSETS.vibrationShaker}
              alt="The 3.5-Ton electrodynamic shaker and environmental chamber in MECF’s Shock and Vibration Lab"
              fetchPriority="high"
              className="block h-[220px] w-full object-cover object-[50%_58%] md:h-[340px] lg:h-[400px] xl:h-[440px]"
            />
            <span className="absolute right-0 top-0 border-b-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-white">
              5 partners · 4 service stages
            </span>
            <span className="absolute bottom-0 left-0 max-w-[90%] border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7]">
              Shock and Vibration Lab · Lower Ground · MECF Pune
            </span>
          </div>

          <div className="relative mt-8">
            <span aria-hidden="true" className="absolute left-[8%] right-[8%] top-[22px] h-px bg-white/15 md:top-7" />
            <ul className="relative m-0 grid list-none grid-cols-5 gap-1.5 p-0 sm:gap-4 lg:gap-6">
              {PARTNERS.map((partner) => (
                <li key={partner.id} className="relative flex justify-center">
                  <button
                    type="button"
                    onClick={() => openPartnerProfile(partner.id)}
                    aria-label={`${partner.name}: open profile`}
                    className="flex min-w-0 cursor-pointer flex-col items-center gap-2 transition-opacity hover:opacity-85"
                  >
                    <span className="font-mono text-[11px] text-[var(--mecf-amber)]">{partner.number}</span>
                    <PartnerLogo
                      partner={partner}
                      className="h-11 w-14 sm:h-[70px] sm:w-[100px] lg:h-20 lg:w-[120px]"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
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
    <div className="relative">
      <HoverZoom>
        <ResilientImage src={src} alt={alt} className={`block w-full object-cover ${className}`} />
      </HoverZoom>
      <span className="absolute bottom-0 left-0 max-w-[92%] border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7]">
        {caption}
      </span>
    </div>
  );
}

function InfrastructureShowcase({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  return (
    <section aria-labelledby="showcase-heading" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 md:py-[88px] lg:px-10 lg:py-28">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">Unified infrastructure</p>
        <h2
          id="showcase-heading"
          className="max-w-[900px] font-display text-3xl font-extrabold leading-[1.08] tracking-tighter text-[var(--mecf-ink)] md:text-4xl lg:text-5xl"
        >
          An integrated environment for engineering progress.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--mecf-muted)] md:text-lg">
          The directory at the entrance lists the laboratories on each floor. Each is run by the operator named in its
          profile; one building does not mean every partner performs every test.
        </p>
        <div className="mt-8 grid gap-3.5 md:mt-12 lg:mt-14 lg:grid-cols-[7fr_5fr] lg:gap-5">
          <ShowcaseFigure
            src={ASSETS.climaticChambers}
            alt="Walk-in climatic chambers at MECF"
            caption="Walk-in climatic chambers"
            className="h-[240px] object-[40%_50%] md:h-[400px] lg:h-[540px] xl:h-[600px]"
          />
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-1 lg:gap-5">
            <ShowcaseFigure
              src={ASSETS.vibrationShaker}
              alt="Shock and Vibration Lab"
              caption="Shock and Vibration Lab"
              className="h-[150px] object-[50%_62%] md:h-[240px] lg:h-[262px] xl:h-[290px]"
            />
            <ShowcaseFigure
              src={ASSETS.designPrototype}
              alt="Design and Prototype Centre"
              caption="Design Centre"
              className="h-[150px] object-[50%_25%] md:h-[240px] lg:h-[262px] xl:h-[290px]"
            />
          </div>
        </div>
        <div className="mt-8">
          <button type="button" onClick={() => onNavigate('services')} className={SECONDARY_ON_LIGHT}>
            Explore the Services page
          </button>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="block border-t border-white/15 py-4 hover:opacity-85">
      <span className="block font-mono text-xs text-[var(--mecf-amber)]">{label}</span>
      <span className="mt-1.5 block break-words font-display text-[19px] font-bold text-white md:text-xl lg:text-[22px]">
        {value}
      </span>
    </a>
  );
}

function ClosingCta({ onEnquire }: { onEnquire: (note: string) => void }) {
  return (
    <section id="contact" className="bg-[var(--mecf-ink)]">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 py-16 sm:px-10 md:py-[88px] lg:grid-cols-[7fr_5fr] lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <h2 className="font-display text-[31px] font-extrabold leading-[1.04] tracking-tighter text-white sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[64px]">
            Built through collaboration. Designed for engineering progress.
          </h2>
          <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[rgba(232,237,247,0.78)] md:text-lg lg:text-[19px]">
            Discover how MECF&rsquo;s connected engineering ecosystem can support your product development and testing
            requirements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <button type="button" onClick={() => onEnquire(ENQUIRY_NOTE)} className={PRIMARY_BUTTON}>
              Discuss your requirements <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div>
          <ContactRow label="Lab desk" value="+91 99756 06686" href="tel:+919975606686" />
          <ContactRow label="Office" value="+91-20-29970416" href="tel:+912029970416" />
          <ContactRow label="General manager" value="gm@mecf.in" href="mailto:gm@mecf.in" />
          <ContactRow label="CEO" value="ceo@mecf.in" href="mailto:ceo@mecf.in" />
          <p className="mt-2 border-t border-white/15 pt-4 text-[13px] text-[rgba(232,237,247,0.78)]">
            Monday – Friday, 09:00 AM – 05:00 PM IST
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
