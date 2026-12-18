import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/konkData';
import { LabDossiers } from '../components/services/LabDossiers';
import { PageHero } from '../components/PageHero';

// The EmcSpectrumSimulator component is intentionally not rendered on the public
// Services page. Its implementation remains in src/components/EmcSpectrumSimulator.tsx.

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

function jumpToSection(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function ServicesHero({ onEnquire }: { onEnquire: (note: string) => void }) {
  return (
    <PageHero
      eyebrow="Engineering infrastructure"
      title="From first design to final validation."
      subtext="Design, diagnostics, environmental stress and EMI/EMC chamber testing on one campus in MIDC Bhosari, Pune, open to industry, MSMEs, startups and institutions."
      actions={
        <>
          <button
            type="button"
            onClick={() => jumpToSection('services-labs')}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#D88A45] px-6 text-[15px] font-semibold text-[#0B162C] transition-[filter] hover:brightness-105"
          >
            Explore the labs <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onEnquire('General testing requirement enquiry')}
            className="cursor-pointer text-sm font-medium text-[#8A4F16] underline-offset-4 hover:underline"
          >
            Discuss your requirements
          </button>
        </>
      }
      image={{
        src: ASSETS.vibrationShaker,
        alt: 'The 3.5-Ton electrodynamic shaker and environmental chamber in MECF\u2019s Shock and Vibration Lab',
        caption: 'Shock and Vibration Lab \u00B7 Lower Ground \u00B7 MECF Pune',
        positionClass: 'object-[60%_50%]',
      }}
    />
  );
}

function FinalCta({ onNavigate, onEnquire }: { onNavigate: (id: string) => void; onEnquire: (note: string) => void }) {
  return (
    <section id="contact" className="border-t border-[#E5E5E0] bg-white">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl lg:text-5xl">
            Have an engineering challenge? Let&rsquo;s discuss your testing requirements.
          </h2>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => onEnquire('General testing requirement enquiry')}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-md bg-[#D88A45] px-6 text-[15px] font-semibold text-[#0B162C] transition-[filter] hover:brightness-105"
            >
              Discuss your requirements <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('compliance')}
              className="cursor-pointer text-sm font-medium text-[#8A4F16] underline-offset-4 hover:underline"
            >
              Browse standards
            </button>
          </div>
        </div>
        <div>
          <a href="tel:+919975606686" className="block border-t border-[#E5E5E0] py-4 hover:opacity-85">
            <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Lab desk</span>
            <span className="mt-1.5 block text-xl font-semibold tracking-[-0.025em] text-[#0B162C]">+91 99756 06686</span>
          </a>
          <a href="mailto:gm@mecf.in" className="block border-t border-[#E5E5E0] py-4 hover:opacity-85">
            <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">General manager</span>
            <span className="mt-1.5 block break-words text-xl font-semibold tracking-[-0.025em] text-[#0B162C]">gm@mecf.in</span>
          </a>
          <p className="border-t border-[#E5E5E0] pt-4 text-[13px] text-[#52525B]">Monday &ndash; Friday, 09:00&nbsp;AM &ndash; 05:00&nbsp;PM IST</p>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage({ onNavigate, onEnquireWithNote }: ServicesPageProps) {
  return (
    <div>
      <ServicesHero onEnquire={onEnquireWithNote} />
      <LabDossiers onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
      <FinalCta onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
    </div>
  );
}
