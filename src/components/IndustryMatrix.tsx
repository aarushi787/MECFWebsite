import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Car,
  Cpu,
  FlaskConical,
  Gauge,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { ASSETS, INDUSTRY_SECTORS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { revealOnScroll } from '../engine/reveal';

interface IndustryMatrixProps {
  onNavigate: (pageId: string) => void;
}

export const SECTOR_ICONS: Record<string, LucideIcon> = {
  'electronic-manufacturers': Cpu,
  'rd-teams': FlaskConical,
  'automotive-ev': Car,
  'medical-healthcare': HeartPulse,
  'military-aerospace': ShieldCheck,
  'startups-incubators': Rocket,
  'academic-research': GraduationCap,
  'it-audio-video': MonitorSmartphone,
  'household-appliances': HomeIcon,
  'lab-test-measurement': Gauge,
};

export function IndustryMatrix({ onNavigate }: IndustryMatrixProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 22, stagger: 0.08 });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Ten industry segments and their compliance path"
      className="relative w-full overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div data-reveal className="max-w-2xl space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Industries we serve</p>
          <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] sm:text-4xl">
            Ten industry segments, one facility
          </h2>
          <p className="text-base leading-relaxed text-[#52525B]">
            A quick look at who MECF tests for. The full standard-to-lab mapping for each
            industry lives on the{' '}
            <a
              href="#services"
              onClick={(e) => {
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate('services');
              }}
              className="font-semibold text-[#8A4F16] underline underline-offset-4 hover:text-[#0B162C]"
            >
              Services page
            </a>.
          </p>
        </div>

        {/* Industry overview: a short marquee with soft edge fades, paused on hover or focus. */}
        <div
          data-reveal
          className="marquee-group relative mt-12 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)',
          }}
        >
          <div className="marquee-track flex w-max gap-4 py-2 motion-reduce:w-auto motion-reduce:flex-wrap">
            {[...INDUSTRY_SECTORS, ...INDUSTRY_SECTORS].map((sector, i) => {
              const Icon = SECTOR_ICONS[sector.id] ?? Cpu;
              return (
                <div
                  key={`${sector.id}-${i}`}
                  aria-hidden={i >= INDUSTRY_SECTORS.length}
                  className={`group flex w-[260px] shrink-0 items-center gap-3 rounded-lg border border-[#E5E5E0] bg-white p-4 transition-colors hover:border-[#D88A45] ${i >= INDUSTRY_SECTORS.length ? 'motion-reduce:hidden' : ''}`}
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#52525B]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-[#0B162C]">{sector.title}</p>
                    <p className="mt-0.5 truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[#52525B]">
                      {sector.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          data-reveal
          className="mt-16 grid grid-cols-1 items-stretch gap-8 border-t border-[#E5E5E0] pt-12 lg:grid-cols-2 lg:gap-14"
        >
          <div className="hidden lg:block">
            <ResilientImage
              src={ASSETS.facilityExterior}
              alt="MECF Common Facility Centre, MIDC Bhosari, Pune"
              className="h-full max-h-80 w-full rounded-lg object-cover"
              fallbackTitle="MECF Common Facility Centre"
            />
          </div>
          <div className="flex flex-col justify-center gap-4">
            <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#0B162C]">
              Partner with MECF for your compliance needs
            </h3>
            <p className="text-base leading-relaxed text-[#52525B]">
              Connect with our team to discuss your testing requirements and laboratory capabilities.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B162C]"
              >
                Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="cursor-pointer text-sm font-semibold text-[#0B162C] underline decoration-[#E5E5E0] underline-offset-[6px] hover:decoration-[#D88A45]"
              >
                Explore our services
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
