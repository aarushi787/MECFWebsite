import { useState } from 'react';
import { ArrowRight, Check, Award, ShieldCheck, Cpu, Building2, Landmark, ExternalLink, ChevronRight } from 'lucide-react';
import { PARTNER_PROFILES, DetailedPartner } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface OperatingPartnersPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function OperatingPartnersPage({ onNavigate, onEnquireWithNote }: OperatingPartnersPageProps) {
  const [selectedPartnerId, setSelectedPartnerId] = useState(PARTNER_PROFILES[0].id);

  const activePartner =
    PARTNER_PROFILES.find((p) => p.id === selectedPartnerId) ?? PARTNER_PROFILES[0];

  const trustBarRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const spotlightRef = useReveal<HTMLDivElement>({ y: 20 });
  const cardsGridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.08 });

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
            <span className="text-[#C89446] font-medium">Operating Partners</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89446]">
            Strategic Consortium
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white max-w-3xl leading-tight">
            Operating Partners
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            World-class technical inspection, precision measurement, and simulation organizations
            collaborating under one roof to deliver global certification standards to Indian industry.
          </p>

          {/* Official Partner Logos Trust Bar */}
          <div className="mt-10 pt-6 border-t border-[#DCE3EC]">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E3A63] mb-4">
              Official Technical Operating Partners
            </p>
            <div ref={trustBarRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl">
              <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-md p-5 flex items-center justify-between gap-4 transition-colors hover:border-[#1E3A63]">
                <img
                  src="/assets/images/partners/tuv-rheinland-logo.png"
                  alt="TÜV Rheinland India"
                  className="h-9 w-auto object-contain"
                />
                <span className="text-[11px] font-mono text-[#667085] font-bold uppercase">
                  TIC Lead
                </span>
              </div>

              <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-md p-5 flex items-center justify-between gap-4 transition-colors hover:border-[#1E3A63]">
                <img
                  src="/assets/images/partners/cyronics-logo.png"
                  alt="Cyronics Instruments"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-[11px] font-mono text-[#667085] font-bold uppercase">
                  T&amp;M Lead
                </span>
              </div>

              <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-md p-5 flex items-center justify-between gap-4 transition-colors hover:border-[#1E3A63]">
                <img
                  src="/assets/images/partners/3d-engineering-logo.png"
                  alt="3D Engineering Automation"
                  className="h-9 w-auto object-contain"
                />
                <span className="text-[11px] font-mono text-[#667085] font-bold uppercase">
                  CAE Lead
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Consortium Intro */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#667085]">
                A Unique Operating Framework
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
                Public infrastructure meets private technical excellence
              </h2>
              <p className="mt-6 text-base text-[#667085] leading-relaxed">
                Rather than building a standard testing laboratory with generic equipment, MECF partnered
                with domain specialists. Each partner manages and operates the specific facility where
                they hold undisputed global or national leadership.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FFFFFF] shadow-sm p-4">
                  <h4 className="font-display text-sm font-bold text-[#0F1E36]">Global TIC Validity</h4>
                  <p className="mt-1 text-xs text-[#667085]">
                    Chamber testing run by TÜV Rheinland carries immediate international credibility.
                  </p>
                </div>
                <div className="bg-[#FFFFFF] shadow-sm p-4">
                  <h4 className="font-display text-sm font-bold text-[#0F1E36]">Not-For-Profit Rates</h4>
                  <p className="mt-1 text-xs text-[#667085]">
                    Operated under Section 8 guidelines, open to all industry on a uniform pay-per-use basis.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] shadow-sm p-8">
                <h3 className="font-display text-xl font-bold text-[#0F1E36] mb-4">
                  The MECF Consortium
                </h3>
                <ul className="space-y-4">
                  {PARTNER_PROFILES.map((partner) => (
                    <li
                      key={partner.id}
                      onClick={() => setSelectedPartnerId(partner.id)}
                      className={`p-3 border transition-all cursor-pointer ${
                        partner.id === selectedPartnerId
                          ? 'border-[#1E3A63] bg-white font-semibold text-[#0F1E36]'
                          : 'border-transparent text-[#667085] hover:text-[#0F1E36]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{partner.name}</span>
                        <span className="font-mono text-[10px] text-[#667085]">{partner.badge}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight on Selected Partner */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={spotlightRef} className="border border-[#1E3A63] bg-white p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                  <span className="inline-block px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#667085] bg-[#575652]/10">
                    {activePartner.badge}
                  </span>
                  {activePartner.id === 'tuv' && (
                    <img src="/assets/images/partners/tuv-rheinland-logo.png" alt="TÜV Rheinland" className="h-8 w-auto object-contain" />
                  )}
                  {activePartner.id === 'cyronics' && (
                    <img src="/assets/images/partners/cyronics-logo.png" alt="Cyronics" className="h-7 w-auto object-contain" />
                  )}
                  {activePartner.id === '3d-eng' && (
                    <img src="/assets/images/partners/3d-engineering-logo.png" alt="3D Engineering" className="h-8 w-auto object-contain" />
                  )}
                </div>
                <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
                  {activePartner.name}
                </h2>
                <p className="mt-1 text-xs font-mono text-[#667085]">{activePartner.role}</p>

                <p className="mt-6 text-base text-[#667085] leading-relaxed">
                  {activePartner.description}
                </p>

                <div className="mt-8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#0F1E36] font-semibold mb-3">
                    Facilities &amp; Testing Scope Operated at MECF
                  </h4>
                  <ul className="space-y-2">
                    {activePartner.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F1E36]">
                        <Check className="h-4 w-4 text-[#667085] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#0F1E36] font-semibold mb-3">
                    Key Accreditations &amp; Capabilities
                  </h4>
                  <ul className="space-y-2">
                    {activePartner.capabilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#667085]">
                        <ShieldCheck className="h-4 w-4 text-[#667085] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-[#DCE3EC]">
                  <button
                    type="button"
                    onClick={() => onEnquireWithNote(`Enquiry regarding services by ${activePartner.name}`)}
                    className="rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2B4A78] transition-colors cursor-pointer"
                  >
                    Request Consultation with {activePartner.name}
                  </button>
                </div>
              </div>

              <div className="group lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-md">
                  <ResilientImage
                    src={activePartner.image}
                    alt={activePartner.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 bg-[#FFFFFF] shadow-sm p-5">
                  <h4 className="font-display text-sm font-bold text-[#0F1E36]">Facility Location</h4>
                  <p className="mt-1 text-xs text-[#667085] leading-relaxed">
                    MECF Common Facility Centre, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune - 411026
                  </p>
                  <p className="mt-2 text-xs font-mono text-[#667085]">
                    Direct coordination via MECF Helpdesk
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Partner Cards Grid */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#667085]">
              All Ecosystem Partners
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
              Unified expertise across the product lifecycle
            </h2>
          </div>

          <div ref={cardsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PARTNER_PROFILES.map((partner) => {
              const partnerLogoMap: Record<string, string> = {
                tuv: '/assets/images/partners/tuv-rheinland-logo.png',
                cyronics: '/assets/images/partners/cyronics-logo.png',
                '3d-eng': '/assets/images/partners/3d-engineering-logo.png',
              };
              const logo = partnerLogoMap[partner.id];

              return (
                <div
                  key={partner.id}
                  data-reveal-item
                  className="group bg-[#FFFFFF] border border-transparent shadow-sm hover:shadow-md hover:border-[#DCE3EC] hover:-translate-y-1 p-7 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[11px] text-[#667085] font-bold uppercase tracking-wider">
                        {partner.badge}
                      </span>
                      {logo && (
                        <div className="h-8 w-24 bg-white p-1 rounded border border-[#DCE3EC] flex items-center justify-center">
                          <img src={logo} alt={partner.name} className="h-full w-auto object-contain" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0F1E36] mt-1">
                      {partner.name}
                    </h3>
                    <p className="text-xs font-mono text-[#667085] mt-0.5">{partner.role}</p>
                    <p className="text-sm text-[#667085] mt-4 leading-relaxed line-clamp-4">
                      {partner.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DCE3EC]">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPartnerId(partner.id);
                        window.scrollTo({ top: 600, behavior: 'smooth' });
                      }}
                      className="text-xs font-semibold text-[#0F1E36] hover:text-[#1E3A63] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Inspect details &amp; scope</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
