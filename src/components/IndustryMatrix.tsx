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
      className="relative w-full overflow-hidden border-b border-[#DCE3EC] bg-white py-20 md:py-24"
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.035]" aria-hidden="true">
        <defs>
          <pattern id="industry-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#0F1E36" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#industry-grid)" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div data-reveal className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
            Industries We Serve
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
            Ten Industry Segments, One Facility
          </h2>
          <p className="text-sm leading-relaxed text-[#667085] sm:text-base">
            A quick look at who MECF tests for. The full standard-to-lab mapping for each
            industry lives on the{' '}
            <a
              href="#services"
              onClick={(e) => {
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onNavigate('services');
              }}
              className="font-semibold text-[#1E3A63] underline underline-offset-2 hover:text-[#2B4A78]"
            >
              Services page
            </a>.
          </p>
        </div>

        {/* Industry overview — a short, non-interactive marquee: icon, title and
            category only. Detailed standards and lab-capability breakdowns live on
            the Services page, not duplicated here. */}
        <div
          data-reveal
          className="marquee-group relative mt-10 -mx-4 overflow-hidden px-4 sm:mx-0 sm:px-0 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
          <div className="marquee-track flex w-max gap-4 py-2">
            {[...INDUSTRY_SECTORS, ...INDUSTRY_SECTORS].map((sector, i) => {
              const Icon = SECTOR_ICONS[sector.id] ?? Cpu;
              return (
                <div
                  key={`${sector.id}-${i}`}
                  aria-hidden={i >= INDUSTRY_SECTORS.length}
                  className="group flex w-[260px] shrink-0 items-center gap-3 rounded-xl border border-[#DCE3EC] bg-white p-4 transition-colors hover:border-[#D88A45]/40 hover:bg-[#F7F9FC]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F9FC] text-[#667085] transition-colors group-hover:text-[#1E3A63]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold leading-snug text-[#0F1E36]">{sector.title}</p>
                    <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wider text-[#667085]">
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
          className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE3EC] lg:grid-cols-2"
        >
          <div className="relative hidden lg:block">
            <ResilientImage
              src={ASSETS.facilityExterior}
              alt="MECF Common Facility Centre, MIDC Bhosari, Pune"
              className="h-full w-full object-cover"
              fallbackTitle="MECF Common Facility Centre"
            />
            <div className="absolute inset-0 bg-[#0B162C]/45" aria-hidden="true" />
          </div>
          <div className="flex flex-col justify-center gap-4 bg-[#F7F9FC] p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-[#0F1E36]">
              Partner with MECF for Your Compliance Needs
            </h3>
            <p className="text-sm leading-relaxed text-[#667085]">
              Connect with our team to discuss your testing requirements and laboratory
              capabilities.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--mecf-amber)] px-5 py-3 text-sm font-semibold text-[var(--mecf-ink)] transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A63] focus-visible:ring-offset-2"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DCE3EC] bg-white px-5 py-3 text-sm font-semibold text-[#0F1E36] transition-colors hover:border-[#1E3A63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A63] focus-visible:ring-offset-2"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
