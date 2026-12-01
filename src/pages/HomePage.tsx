import { ArrowRight, ShieldCheck, Cpu, Zap, Award } from 'lucide-react';
import { TunnelFlight } from '../components/TunnelFlight';
import { QualityBeyondSection } from '../components/QualityBeyondSection';
import { SelectedWorkRail } from '../components/SelectedWorkRail';
import { FourTradesSection } from '../components/FourTradesSection';
import { MediaAndPressSection } from '../components/MediaAndPressSection';
import { CORE_ADVANTAGES } from '../data/konkData';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  return (
    <div>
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

      {/* Quick Nav Bar / Feature Cards */}
      <section className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#575652]">
                National Testing Infrastructure
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111215] md:text-4xl">
                Built to power Indian hardware &amp; electronics
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('origin')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B2693F] hover:underline hover:underline-offset-4 cursor-pointer"
            >
              <span>Explore MeitY EMC Origin</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              onClick={() => onNavigate('services')}
              className="bg-white shadow-sm p-7 transition-all hover:shadow-md cursor-pointer group"
            >
              <Cpu className="h-8 w-8 text-[#575652] mb-5 transition-all group-hover:scale-110 group-hover:text-[#B2693F]" />
              <h3 className="font-display text-xl font-bold text-[#111215] group-hover:text-[#B2693F] transition-colors">
                10m SAC &amp; EMC Lab
              </h3>
              <p className="mt-2 text-sm text-[#575652] leading-relaxed">
                Up to 40 GHz radiated &amp; conducted EMI/EMC testing operated with TÜV Rheinland India.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111215] group-hover:text-[#B2693F]">
                <span>View chambers</span> &rarr;
              </span>
            </div>

            <div
              onClick={() => onNavigate('operating-partners')}
              className="bg-white shadow-sm p-7 transition-all hover:shadow-md cursor-pointer group"
            >
              <Award className="h-8 w-8 text-[#575652] mb-5 transition-all group-hover:scale-110 group-hover:text-[#B2693F]" />
              <h3 className="font-display text-xl font-bold text-[#111215] group-hover:text-[#B2693F] transition-colors">
                Operating Partners
              </h3>
              <p className="mt-2 text-sm text-[#575652] leading-relaxed">
                TÜV Rheinland India, Cyronics Instruments, 3D Engineering, MeitY, and MCCIA under one roof.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111215] group-hover:text-[#B2693F]">
                <span>Meet the consortium</span> &rarr;
              </span>
            </div>

            <div
              onClick={() => onNavigate('membership')}
              className="bg-white shadow-sm p-7 transition-all hover:shadow-md cursor-pointer group"
            >
              <Zap className="h-8 w-8 text-[#575652] mb-5 transition-all group-hover:scale-110 group-hover:text-[#B2693F]" />
              <h3 className="font-display text-xl font-bold text-[#111215] group-hover:text-[#B2693F] transition-colors">
                Flat 50% Subsidy
              </h3>
              <p className="mt-2 text-sm text-[#575652] leading-relaxed">
                Exclusive Flat 50% testing rate discount for MCCIA members, plus pay-per-use for all innovators.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111215] group-hover:text-[#B2693F]">
                <span>Calculate savings</span> &rarr;
              </span>
            </div>

            <div
              onClick={() => onNavigate('compliance')}
              className="bg-white shadow-sm p-7 transition-all hover:shadow-md cursor-pointer group"
            >
              <ShieldCheck className="h-8 w-8 text-[#575652] mb-5 transition-all group-hover:scale-110 group-hover:text-[#B2693F]" />
              <h3 className="font-display text-xl font-bold text-[#111215] group-hover:text-[#B2693F] transition-colors">
                Global Compliance
              </h3>
              <p className="mt-2 text-sm text-[#575652] leading-relaxed">
                NABL ISO/IEC 17025 accredited reports accepted for BIS CRS, CE, FCC, CISPR, and MIL-STD.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111215] group-hover:text-[#B2693F]">
                <span>Search standards</span> &rarr;
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work Rail: 10 Industry Segments */}
      <SelectedWorkRail onEnquireProject={onEnquireWithNote} />

      {/* Four Trades / Verticals Section */}
      <FourTradesSection onEnquireTrade={onEnquireWithNote} />

      {/* Inside MIDC Bhosari Facility Floor Reel */}
      <MediaAndPressSection />

      {/* Core Advantages Grid */}
      <section className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#575652]">
              Why Choose MECF Pune
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111215] md:text-4xl">
              Engineered to replace overseas testing dependencies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_ADVANTAGES.map((adv) => (
              <div key={adv.id} className="bg-white shadow-sm p-7">
                <span className="inline-block px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-[#575652] bg-[#575652]/10 mb-4">
                  {adv.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-[#111215]">{adv.title}</h3>
                <p className="mt-2 text-sm text-[#575652] leading-relaxed">{adv.caption}</p>
              </div>
            ))}
          </div>

          {/* Banner CTA */}
          <div className="mt-14 border border-[#D68A52] bg-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#575652]">
                Section 8 Non-Profit SPV
              </span>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#111215]">
                Ready to book your testing slot or request a quote?
              </h3>
              <p className="mt-2 text-sm text-[#575652] max-w-xl">
                Consult with our engineering desk at MIDC Bhosari. Walk-ins and sample drops welcome.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#B2693F] bg-[#D68A52] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#111215] hover:bg-[#E3A772] transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => onNavigate('membership')}
                className="rounded-lg border border-[#B2693F] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#111215] hover:bg-[#B2693F]/10 transition-colors cursor-pointer"
              >
                Membership Rates
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
