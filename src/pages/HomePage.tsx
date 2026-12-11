import { ShieldCheck, Cpu, Zap, Award, DoorOpen } from 'lucide-react';
import { TunnelFlight } from '../components/TunnelFlight';
import { QualityBeyondSection } from '../components/QualityBeyondSection';
import { SelectedWorkRail } from '../components/SelectedWorkRail';
import { FourTradesSection } from '../components/FourTradesSection';
import { MediaAndPressSection } from '../components/MediaAndPressSection';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { TypeLedHeadline } from '../components/TypeLedHeadline';
import { InteractiveLabExplorer } from '../components/InteractiveLabExplorer';
import { ScrollInstrumentRail } from '../components/ScrollInstrumentRail';
import { CORE_ADVANTAGES } from '../data/konkData';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  return (
    <div>
      <ScrollInstrumentRail />
      {/* 3D Interactive Tunnel Flight Experience */}
      <TunnelFlight
        onEnquire={() => onNavigate('contact')}
        onSkipTunnel={() => {
          const el = document.getElementById('home-intro');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <div id="home-intro">
        <QualityBeyondSection />
      </div>

      {/* Type-Led Variable-Weight Headline */}
      <TypeLedHeadline />

      {/* Scroll-Pinned Exploded-PCB "Journey of a Board" Narrative */}
      <JourneyOfBoardSection />

      {/* Quick Nav Bar / Feature Cards */}
      <section className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
                Built to power Indian hardware &amp; electronics
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('origin')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B45309] hover:underline hover:underline-offset-4 cursor-pointer"
            >
              <span>Explore MeitY EMC Origin</span>
            </button>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 border-t border-[#E2E8F0] pt-8">
            <div
              onClick={() => onNavigate('services')}
              className="relative lg:pr-7 lg:border-r lg:border-[#E2E8F0] cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -top-[37px] left-0 h-2.5 w-2.5 rounded-full border-2 border-[#B45309] bg-white transition-colors group-hover:bg-[#B45309]"
              />
              <Cpu className="h-6 w-6 text-[#475569] mb-4 transition-colors group-hover:text-[#B45309]" />
              <h3 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#B45309] transition-colors">
                10m SAC &amp; EMC Lab
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Up to 40 GHz radiated &amp; conducted EMI/EMC, operated with TÜV Rheinland India.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] group-hover:text-[#B45309]">
                <span>View chambers</span>
              </span>
            </div>

            <div
              onClick={() => onNavigate('operating-partners')}
              className="relative lg:px-7 lg:border-r lg:border-[#E2E8F0] cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -top-[37px] left-7 h-2.5 w-2.5 rounded-full border-2 border-[#B45309] bg-white transition-colors group-hover:bg-[#B45309]"
              />
              <Award className="h-6 w-6 text-[#475569] mb-4 transition-colors group-hover:text-[#B45309]" />
              <h3 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#B45309] transition-colors">
                Operating Partners
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                TÜV Rheinland India, Cyronics Instruments, 3D Engineering, MeitY, and MCCIA under one roof.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] group-hover:text-[#B45309]">
                <span>Meet the consortium</span>
              </span>
            </div>

            <div
              onClick={() => onNavigate('contact')}
              className="relative lg:px-7 lg:border-r lg:border-[#E2E8F0] cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -top-[37px] left-7 h-2.5 w-2.5 rounded-full border-2 border-[#B45309] bg-white transition-colors group-hover:bg-[#B45309]"
              />
              <Zap className="h-6 w-6 text-[#475569] mb-4 transition-colors group-hover:text-[#B45309]" />
              <h3 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#B45309] transition-colors">
                Pay-Per-Use, Open to All
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Not-for-profit Section 8 pricing, open to MSMEs and startups with no membership.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] group-hover:text-[#B45309]">
                <DoorOpen className="h-3.5 w-3.5" />
                <span>Book a facility</span>
              </span>
            </div>

            <div
              onClick={() => onNavigate('compliance')}
              className="relative lg:pl-7 cursor-pointer group"
            >
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -top-[37px] left-7 h-2.5 w-2.5 rounded-full border-2 border-[#B45309] bg-white transition-colors group-hover:bg-[#B45309]"
              />
              <ShieldCheck className="h-6 w-6 text-[#475569] mb-4 transition-colors group-hover:text-[#B45309]" />
              <h3 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#B45309] transition-colors">
                Global Compliance
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                NABL ISO/IEC 17025 reports for BIS CRS, CE, FCC, CISPR, and MIL-STD.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] group-hover:text-[#B45309]">
                <span>Search standards</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work Rail: 10 Industry Segments */}
      <div id="section-sectors">
        <SelectedWorkRail onEnquireProject={onEnquireWithNote} />
      </div>

      {/* Four Trades / Verticals Section */}
      <div id="section-chambers">
        <FourTradesSection onEnquireTrade={onEnquireWithNote} />
      </div>

      {/* Inside MIDC Bhosari Facility Floor Reel */}
      <MediaAndPressSection />

      {/* Parallax Depth Facility Tour */}

      {/* Interactive Lab Explorer Floor Plan */}
      <InteractiveLabExplorer />

      {/* Core Advantages Grid */}
      <section id="section-specs" className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
              Engineered to replace overseas testing dependencies
            </h2>
          </div>

          <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0] bg-white">
            {CORE_ADVANTAGES.map((adv) => (
              <div
                key={adv.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 px-4 sm:px-6 items-baseline"
              >
                <div className="md:col-span-5 flex flex-wrap items-baseline gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#B45309]">
                    {adv.tag}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0F172A]">{adv.title}</h3>
                </div>
                <p className="md:col-span-7 text-sm text-[#475569] leading-relaxed">{adv.caption}</p>
              </div>
            ))}
          </div>

          {/* Banner CTA */}
          <div className="mt-14 border border-[#B45309] bg-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#475569]">
                Section 8 Non-Profit SPV
              </span>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#0F172A]">
                Ready to book your testing slot or request a quote?
              </h3>
              <p className="mt-2 text-sm text-[#475569] max-w-xl">
                Consult with our engineering desk at MIDC Bhosari. Walk-ins and sample drops welcome.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#B45309] bg-[#B45309] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#E3A772] transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#B45309] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#B45309]/10 transition-colors cursor-pointer"
              >
                Enquire Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
