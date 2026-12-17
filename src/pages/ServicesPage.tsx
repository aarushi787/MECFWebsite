import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/konkData';
import { FacilityExplorer } from '../components/services/FacilityExplorer';
import { ServiceSelector, ServicesGallery, StandardsReference } from '../components/services/ServicesExtras';
import { StageSections } from '../components/services/StageSections';
import { StageTimeline } from '../components/services/StageTimeline';
import { ResilientImage } from '../components/ResilientImage';

// The EmcSpectrumSimulator component is intentionally not rendered on the public
// Services page. Its implementation remains in src/components/EmcSpectrumSimulator.tsx.

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const BLUEPRINT_GRID =
  'linear-gradient(rgba(232,237,247,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(232,237,247,0.16) 1px, transparent 1px)';

function jumpToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function Annotation({ left, top, side, children }: { left: string; top: string; side: 'left' | 'right'; children: string }) {
  return (
    <div className="absolute hidden sm:block" style={{ left, top }} aria-hidden="true">
      <span className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 rounded-full bg-[var(--mecf-amber)] shadow-[0_0_0_4px_rgba(216,138,69,0.28)]" />
      <span
        className={`absolute -top-3 whitespace-nowrap border-l-2 border-[var(--mecf-amber)] bg-[rgba(11,22,44,0.88)] px-2 py-1 font-mono text-[11px] text-white ${
          side === 'right' ? 'left-[18px]' : 'right-[18px]'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function ServicesHero({ onNavigate, onEnquire }: { onNavigate: (id: string) => void; onEnquire: (note: string) => void }) {
  void onNavigate;
  return (
    <section
      className="bg-[var(--mecf-ink)]"
      style={{ backgroundImage: BLUEPRINT_GRID, backgroundSize: '64px 64px', backgroundPosition: '-1px -1px' }}
    >
      <div className="bg-[linear-gradient(180deg,rgba(11,22,44,0.78),rgba(11,22,44,0.94))]">
        <div className="mx-auto grid max-w-7xl items-center gap-11 px-5 pb-14 pt-11 sm:px-10 md:pb-[72px] md:pt-16 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:pb-24 lg:pt-20">
          <div>
            <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-amber)]">Engineering infrastructure</p>
            <h1 className="font-display text-[40px] font-extrabold leading-[1.02] tracking-tighter text-white md:text-[58px] lg:text-[76px]">
              From first design to <span className="text-[var(--mecf-amber)]">final validation.</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-base leading-relaxed text-[rgba(232,237,247,0.78)] md:text-lg lg:text-[19px]">
              Design simulation, pre-compliance debugging, environmental and mechanical stress, and EMI/EMC chamber testing, on
              one campus in MIDC Bhosari, Pune, open to industry, MSMEs, startups and institutions.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onEnquire('General testing requirement enquiry')}
                className="inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-[2px] bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110"
              >
                Discuss your requirements <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToSection('stages')}
                className="inline-flex min-h-[50px] cursor-pointer items-center rounded-[2px] border border-white/45 px-6 text-[15px] font-semibold text-[#E8EDF7] transition-colors hover:bg-white/10"
              >
                Explore capabilities
              </button>
            </div>
          </div>
          <div className="relative">
            <ResilientImage
              src={ASSETS.vibrationShaker}
              alt="The 3.5-Ton electrodynamic shaker and environmental chamber in MECF’s Shock and Vibration Lab"
              fetchPriority="high"
              className="block h-[300px] w-full object-cover object-[60%_50%] md:h-[440px] lg:h-[600px]"
            />
            <Annotation left="80%" top="66%" side="left">3.5-Ton shaker</Annotation>
            <Annotation left="20%" top="36%" side="right">Climatic chamber</Annotation>
            <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-2.5 w-full">
              <path d="M0 9 H40 L46 1 H100" fill="none" stroke="var(--mecf-amber)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="absolute right-0 top-0 border-b-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-4 py-3 font-mono text-xs text-white">
              04 stages · one campus
            </span>
            <span className="absolute bottom-0 left-0 max-w-[90%] border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7]">
              Shock and Vibration Lab · Lower Ground · MECF Pune
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta({ onNavigate, onEnquire }: { onNavigate: (id: string) => void; onEnquire: (note: string) => void }) {
  return (
    <section id="contact" className="bg-[var(--mecf-ink)]">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 py-16 sm:px-10 md:py-[88px] lg:grid-cols-[7fr_5fr] lg:gap-20 lg:px-10 lg:py-28">
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tighter text-white md:text-5xl lg:text-[64px]">
            Have an engineering challenge? Let&rsquo;s discuss your testing requirements.
          </h2>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => onEnquire('General testing requirement enquiry')}
              className="inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-[2px] bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110"
            >
              Discuss your requirements <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('compliance')}
              className="inline-flex min-h-[50px] cursor-pointer items-center rounded-[2px] border border-white/45 px-6 text-[15px] font-semibold text-[#E8EDF7] transition-colors hover:bg-white/10"
            >
              Browse standards
            </button>
          </div>
        </div>
        <div>
          <a href="tel:+919975606686" className="block border-t border-white/15 py-4 hover:opacity-85">
            <span className="block font-mono text-xs text-[var(--mecf-amber)]">Lab desk</span>
            <span className="mt-1.5 block font-display text-[19px] font-bold text-white md:text-xl lg:text-[22px]">+91 99756 06686</span>
          </a>
          <a href="mailto:gm@mecf.in" className="block border-t border-white/15 py-4 hover:opacity-85">
            <span className="block font-mono text-xs text-[var(--mecf-amber)]">General manager</span>
            <span className="mt-1.5 block break-words font-display text-[19px] font-bold text-white md:text-xl lg:text-[22px]">gm@mecf.in</span>
          </a>
          <p className="mt-2 border-t border-white/15 pt-4 text-[13px] text-[rgba(232,237,247,0.78)]">Monday – Friday, 09:00 AM – 05:00 PM IST</p>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage({ onNavigate, onEnquireWithNote }: ServicesPageProps) {
  return (
    <div>
      <ServicesHero onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
      <StageTimeline onJump={jumpToSection} />
      <StageSections onEnquire={onEnquireWithNote} />
      <FacilityExplorer />
      <ServicesGallery />
      <StandardsReference onNavigate={onNavigate} />
      <ServiceSelector onJump={jumpToSection} onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
      <FinalCta onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
    </div>
  );
}
