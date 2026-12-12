import { useState } from 'react';
import { Check, Phone, ChevronRight, AlertTriangle, Mail } from 'lucide-react';
import { TESTING_VERTICALS, CHAMBER_SPECS, OPERATIONS_TEAM } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

const WHY_MECF = [
  { n: '01', label: 'Zero Capex', note: 'No membership fee or chamber purchase — pay only for the hours you book.' },
  { n: '02', label: 'Express Slots', note: 'Local scheduling replaces the multi-month overseas lab queue.' },
  { n: '03', label: 'On-Site Debugging', note: 'Fix a failing design the same day it fails, on the same bench.' },
  { n: '04', label: 'NABL Global Acceptance', note: 'Reports accepted for BIS CRS, CE, FCC, CISPR, IEC and MIL-STD.' },
];

function findContact(id: 'ketan' | 'pratik') {
  return id === 'ketan'
    ? OPERATIONS_TEAM.find((t) => t.name.includes('Ketan'))
    : OPERATIONS_TEAM.find((t) => t.name === 'Pratik Pardeshi');
}

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function ServicesPage({ onNavigate, onEnquireWithNote }: ServicesPageProps) {
  const [selectedVerticalId, setSelectedVerticalId] = useState(TESTING_VERTICALS[0].id);
  const [selectedChamberId, setSelectedChamberId] = useState(CHAMBER_SPECS[0].id);

  const activeVertical =
    TESTING_VERTICALS.find((v) => v.id === selectedVerticalId) ?? TESTING_VERTICALS[0];
  const activeChamber =
    CHAMBER_SPECS.find((c) => c.id === selectedChamberId) ?? CHAMBER_SPECS[0];

  const whyMecfRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const verticalsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 28, stagger: 0.1 });
  const chambersRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const ctaRef = useReveal<HTMLDivElement>({ y: 20 });

  return (
    <div className="pb-16">
      {/* Header Banner with Breadcrumbs */}
      <section className="bg-[#0F1E36] pt-12 pb-14 border-b border-[#0F1E36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-white/55 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#1E3A63] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#C89446] font-medium">Services</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89446]">
            Laboratory Infrastructure
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white max-w-4xl leading-tight">
            Testing Services &amp; Facilities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-3xl leading-relaxed">
            A full spectrum of electronics testing, environmental stress screening, EMI/EMC compliance,
            and virtual prototyping under one roof in Pune. High-capital testing infrastructure,
            available on demand.
          </p>
          <p className="mt-2 text-sm text-white/65">
            Reserve the facility you need without building your own chamber, shaker, or specialist lab.
            MECF supports hourly, daily, and project-based testing workflows.
          </p>
        </div>
      </section>

      {/* Numbered "Why MECF" Strip */}
      <section className="py-14 bg-white border-b border-[#DCE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={whyMecfRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DCE3EC] border border-[#DCE3EC]">
            {WHY_MECF.map((item) => (
              <div
                key={item.n}
                data-reveal-item
                className="bg-white p-6 transition-colors hover:bg-[#F7F9FC]"
              >
                <span className="font-mono text-xs font-bold text-[#1E3A63]">{item.n}</span>
                <h3 className="mt-1 font-display text-sm font-bold text-[#0F1E36]">{item.label}</h3>
                <p className="mt-2 text-xs text-[#667085] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The 4 Main Testing Verticals Detailed Showcase */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-12">
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#667085]">
              Full Laboratory Matrix
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
              Four Specialized Engineering Verticals
            </h2>
          </div>

          <div ref={verticalsRef} className="space-y-16">
            {TESTING_VERTICALS.map((vertical) => {
              const expert = findContact(vertical.expertContact);
              return (
              <div
                key={vertical.id}
                data-reveal-item
                className="bg-[#FFFFFF] border border-transparent shadow-sm hover:shadow-md hover:border-[#DCE3EC] p-8 md:p-12 transition-all"
              >
                {/* Risk-First Opener */}
                <div className="mb-6 flex items-start gap-3 border border-[#1E3A63]/30 bg-[#1E3A63]/5 rounded-lg p-4">
                  <AlertTriangle className="h-4 w-4 text-[#1E3A63] shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm text-[#0F1E36] leading-relaxed">
                    <span className="font-bold uppercase tracking-wide text-[#1E3A63] mr-1">
                      Risk of skipping this test:
                    </span>
                    {vertical.riskNote}
                  </p>
                </div>

                {vertical.id === 'measurement' && (
                  <div className="mb-6 border border-[#DCE3EC] bg-[#F7F9FC] rounded-lg p-4">
                    <p className="text-xs md:text-sm text-[#0F1E36] leading-relaxed">
                      <span className="font-bold text-[#0F1E36] mr-1">Find problems early:</span>
                      Pre-compliance diagnostics with Cyronics surface EMI, layout, and filtering issues
                      on the bench — before you pay for a formal chamber run.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#1E3A63] uppercase">
                        Vertical {vertical.index}
                      </span>
                      <span className="text-[#667085]">·</span>
                      <span className="font-mono text-xs text-[#667085] uppercase">
                        {vertical.partner}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[#0F1E36]">
                      {vertical.title}
                    </h3>

                    <p className="text-sm md:text-base text-[#667085] leading-relaxed">
                      {vertical.blurb}
                    </p>

                    <div className="pt-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#0F1E36] font-semibold mb-3">
                        Technical Capabilities &amp; Test Matrix
                      </h4>
                      <ul className="space-y-2.5">
                        {vertical.details.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs md:text-sm text-[#0F1E36]">
                            <Check className="h-4 w-4 text-[#667085] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {expert && (
                      <div className="flex items-center gap-3 rounded-lg border border-[#DCE3EC] bg-[#F7F9FC] p-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1E36] font-display text-sm font-bold text-white">
                          {expert.initial}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#0F1E36]">{expert.name}</p>
                          <p className="text-[11px] text-[#667085]">{expert.role}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-2 shrink-0">
                          <a href={`tel:${expert.phone.replace(/\s/g, '')}`} className="text-[#1E3A63]" aria-label="Call">
                            <Phone className="h-3.5 w-3.5" />
                          </a>
                          <a href={`mailto:${expert.email}`} className="text-[#1E3A63]" aria-label="Email">
                            <Mail className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    )}

                    <div className="pt-4 flex flex-wrap gap-4">
                      <button
                        type="button"
                        onClick={() => onEnquireWithNote(`Testing enquiry for: ${vertical.title}`)}
                        className="rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2B4A78] transition-colors cursor-pointer"
                      >
                        Reserve Slot for {vertical.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('compliance')}
                        className="rounded-lg border border-[#1E3A63] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F1E36] hover:bg-[#1E3A63]/10 transition-colors cursor-pointer bg-white"
                      >
                        Applicable Standards
                      </button>
                    </div>
                  </div>

                  <div className="group lg:col-span-5">
                    <div className="aspect-[4/3] overflow-hidden rounded-md">
                      <ResilientImage
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 text-xs text-[#667085] font-mono italic">
                      {vertical.imageAlt}
                    </p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chamber Specification Matrix */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#667085]">
              Physical Parameters
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
              Chamber Specifications &amp; Turnaround
            </h2>
          </div>

          <div ref={chambersRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHAMBER_SPECS.map((c) => (
              <div
                key={c.id}
                data-reveal-item
                className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md"
              >
                <div>
                  <span className="font-mono text-xs text-[#1E3A63] font-bold uppercase">
                    {c.rangeLabel}: {c.rangeValue}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F1E36] mt-2">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE3EC] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#667085]">Standards:</span>
                    <span className="font-semibold text-[#0F1E36] text-right">{c.standards}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#667085]">Turnaround:</span>
                    <span className="font-mono text-[#1E3A63] font-bold">{c.turnaround}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Card: Discuss Your Test Requirements With Us */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={ctaRef} className="border border-[#1E3A63] bg-[#FFFFFF] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#667085] font-bold">
                Direct Engineering Desk
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#0F1E36]">
                Discuss Your Test Requirements With Us
              </h2>
              <p className="mt-2 text-sm text-[#667085] max-w-xl">
                Book a slot or request a tailored rate quotation for your sample matrix. Our engineers
                assist with test plan configuration, jigs, and documentation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2B4A78] transition-colors cursor-pointer"
              >
                Enquire Us
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex items-center gap-2 rounded-lg border border-[#1E3A63] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F1E36] hover:bg-[#1E3A63]/10 transition-colors bg-white"
              >
                <Phone className="h-4 w-4 text-[#1E3A63]" />
                <span>Call +91 99756 06686</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
