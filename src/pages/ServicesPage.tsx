import { useState } from 'react';
import { ArrowRight, Check, Sliders, Shield, Zap, Wrench, Cpu, Phone, ChevronRight } from 'lucide-react';
import { TESTING_VERTICALS, CHAMBER_SPECS } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';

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

  return (
    <div className="pb-16">
      {/* Header Banner with Breadcrumbs */}
      <section className="bg-[#F8FAFC] pt-12 pb-14 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-[#64748B] mb-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#B45309] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#4EAE87] font-medium">Services</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
            Laboratory Infrastructure
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#0F172A] max-w-4xl leading-tight">
            Testing Services &amp; Facilities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] max-w-3xl leading-relaxed">
            A full spectrum of electronics testing, environmental stress screening, EMI/EMC compliance,
            and virtual prototyping under one roof in Pune. High-capital testing infrastructure,
            available on demand.
          </p>
          <p className="mt-2 text-sm text-[#475569]">
            Reserve the facility you need without building your own chamber, shaker, or specialist lab.
            MECF supports hourly, daily, and project-based testing workflows.
          </p>
        </div>
      </section>

      {/* 3 Core Value Props */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-xs p-6">
              <span className="font-mono text-xs uppercase font-bold text-[#475569]">Stress Testing</span>
              <h3 className="font-display text-base font-bold text-[#0F172A] mt-1">Climatic &amp; Mechanical Stress</h3>
              <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                Validate against climatic, transport, automotive and rugged operating profiles (-70°C to +180°C, 3.5T vibration).
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-xs p-6">
              <span className="font-mono text-xs uppercase font-bold text-[#475569]">EMI / EMC Facility</span>
              <h3 className="font-display text-base font-bold text-[#0F172A] mt-1">Full-Scale 10m Anechoic SAC</h3>
              <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                Conduct radiated emissions and immunity from 9 kHz to 40 GHz with 3,000 kg heavy turntable.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-2xl shadow-xs p-6">
              <span className="font-mono text-xs uppercase font-bold text-[#475569]">Traceable Quality</span>
              <h3 className="font-display text-base font-bold text-[#0F172A] mt-1">NABL Validated Reports</h3>
              <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                Generate traceable documentation for domestic BIS CRS and export compliance pathways (CE, FCC, CISPR).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Main Testing Verticals Detailed Showcase */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-12">
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#475569]">
              Full Laboratory Matrix
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F172A]">
              Four Specialized Engineering Verticals
            </h2>
          </div>

          <div className="space-y-16">
            {TESTING_VERTICALS.map((vertical, idx) => (
              <div
                key={vertical.id}
                className="bg-[#FFFFFF] shadow-sm hover:shadow-md p-8 md:p-12 transition-all"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#B45309] uppercase">
                        Vertical {vertical.index}
                      </span>
                      <span className="text-[#475569]">·</span>
                      <span className="font-mono text-xs text-[#475569] uppercase">
                        {vertical.partner}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
                      {vertical.title}
                    </h3>

                    <p className="text-sm md:text-base text-[#475569] leading-relaxed">
                      {vertical.blurb}
                    </p>

                    <div className="pt-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-3">
                        Technical Capabilities &amp; Test Matrix
                      </h4>
                      <ul className="space-y-2.5">
                        {vertical.details.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-xs md:text-sm text-[#0F172A]">
                            <Check className="h-4 w-4 text-[#475569] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 flex flex-wrap gap-4">
                      <button
                        type="button"
                        onClick={() => onEnquireWithNote(`Testing enquiry for: ${vertical.title}`)}
                        className="rounded-lg border border-[#B45309] bg-[#B45309] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#E3A772] transition-colors cursor-pointer"
                      >
                        Reserve Slot for {vertical.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('compliance')}
                        className="rounded-lg border border-[#B45309] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#B45309]/10 transition-colors cursor-pointer bg-white"
                      >
                        Applicable Standards
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl">
                      <ResilientImage
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-3 text-xs text-[#475569] font-mono italic">
                      {vertical.imageAlt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chamber Specification Matrix */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.2em] text-[#475569]">
              Physical Parameters
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F172A]">
              Chamber Specifications &amp; Turnaround
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHAMBER_SPECS.map((c) => (
              <div key={c.id} className="bg-white border border-[#E2E8F0] rounded-2xl shadow-xs p-6 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-[#B45309] font-bold uppercase">
                    {c.rangeLabel}: {c.rangeValue}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] mt-2">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                    {c.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#475569]">Standards:</span>
                    <span className="font-semibold text-[#0F172A] text-right">{c.standards}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#475569]">Turnaround:</span>
                    <span className="font-mono text-[#B45309] font-bold">{c.turnaround}</span>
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
          <div className="border border-[#B45309] bg-[#FFFFFF] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#475569] font-bold">
                Direct Engineering Desk
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#0F172A]">
                Discuss Your Test Requirements With Us
              </h2>
              <p className="mt-2 text-sm text-[#475569] max-w-xl">
                Book a slot or request a tailored rate quotation for your sample matrix. Our engineers
                assist with test plan configuration, jigs, and documentation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#B45309] bg-[#B45309] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#E3A772] transition-colors cursor-pointer"
              >
                Enquire Us
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex items-center gap-2 rounded-lg border border-[#B45309] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#B45309]/10 transition-colors bg-white"
              >
                <Phone className="h-4 w-4 text-[#B45309]" />
                <span>Call +91 99756 06686</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
