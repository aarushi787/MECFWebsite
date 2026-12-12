import { Landmark, Award, Globe, ShieldCheck, ArrowRight, CheckCircle2, TrendingUp, Layers, ChevronRight } from 'lucide-react';
import { ORIGIN_MILESTONES, PROJECT_FUNDING_BREAKDOWN, ASSETS } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface OriginPageProps {
  onNavigate: (pageId: string) => void;
}

export function OriginPage({ onNavigate }: OriginPageProps) {
  const statsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.08 });
  const tableRef = useReveal<HTMLDivElement>({ y: 20 });
  const milestonesRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.08 });
  const ctaRef = useReveal<HTMLDivElement>({ y: 20 });

  return (
    <div className="pb-16">
      {/* Header Banner with Breadcrumbs */}
      <section className="bg-[#F7F9FC] pt-12 pb-14 border-b border-[#DCE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-[#64748B] mb-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#1E3A63] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#237A5E] font-medium">Origin</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A63]">
            Background &amp; The EMC Scheme
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#0F1E36] max-w-4xl leading-tight">
            How MCCIA &amp; Government of India built Pune&rsquo;s premier electronics CFC
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#667085] max-w-3xl leading-relaxed">
            Eliminating testing hurdles for domestic manufacturers through shared, world-class
            infrastructure funded under the MeitY Electronics Manufacturing Cluster framework.
          </p>
        </div>
      </section>

      {/* Strategic Vision & Asset Base Reconciliation */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#667085]">
                A Policy-Backed Answer to Expensive Infrastructure
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
                A 10m semi-anechoic chamber or high-tonnage shaker is too capital-intensive for individual manufacturers
              </h2>
              <div className="mt-6 space-y-4 text-base text-[#667085] leading-relaxed">
                <p>
                  MCCIA used the MeitY Electronics Manufacturing Cluster framework to create shared
                  infrastructure that industry can access when it needs it.
                </p>
                <div className="border border-[#1E3A63] bg-[#FFFFFF] p-6 mt-6">
                  <h3 className="font-display text-lg font-bold text-[#0F1E36]">
                    Reconciliation of Facility Investment Figures
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    The initial sanctioned project cost under the MeitY EMC Scheme stood at{' '}
                    <strong className="text-[#0F1E36]">₹67.0 Crore</strong> (comprising ₹50 Cr MeitY Grant,
                    ₹6.7 Cr Maharashtra Government support, ₹10.3 Cr Industry equity, and the 2,500 sq.m.
                    MCCIA land grant). With subsequent capital augmentations, specialized RF instrumentation,
                    and toolchain additions, the current operational testing asset base is{' '}
                    <strong className="text-[#1E3A63] font-mono text-base font-extrabold">₹71.0 Crore</strong>.
                  </p>
                </div>
                <div className="bg-white border border-[#DCE3EC] rounded-md shadow-xs p-5 mt-4">
                  <h4 className="font-display text-sm font-bold text-[#0F1E36]">
                    Section 8 Non-Profit Framework
                  </h4>
                  <p className="mt-1 text-xs text-[#667085] leading-relaxed">
                    MECF operates strictly on a cost-recovery, non-profit mandate where all operating surpluses
                    are directly reinvested to add newer international standards, RF amplifiers, and environmental chambers.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-md">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="MECF EMI/EMC Laboratory at MIDC Bhosari Pune"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 border-l-2 border-[#1E3A63] pl-4 text-xs text-[#667085]">
                <p className="font-semibold text-[#0F1E36]">MECF EMI/EMC Laboratory at MIDC Bhosari Pune</p>
                <p className="mt-0.5">Operating the 10m SAC with TÜV Rheinland India.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Stat Highlights */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <span className="font-mono text-xs uppercase text-[#667085] font-bold block">MeitY Grant-in-Aid</span>
              <span className="font-display text-3xl font-bold text-[#0F1E36] mt-2 block">₹50.0 Cr</span>
              <p className="text-xs text-[#667085] mt-1">Direct Central Grant (74.6%)</p>
            </div>

            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <span className="font-mono text-xs uppercase text-[#667085] font-bold block">Maharashtra State Govt</span>
              <span className="font-display text-3xl font-bold text-[#0F1E36] mt-2 block">₹6.70 Cr</span>
              <p className="text-xs text-[#667085] mt-1">State Electronics Policy (10.0%)</p>
            </div>

            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <span className="font-mono text-xs uppercase text-[#667085] font-bold block">Industry &amp; MCCIA</span>
              <span className="font-display text-3xl font-bold text-[#0F1E36] mt-2 block">₹10.30 Cr</span>
              <p className="text-xs text-[#667085] mt-1">+ 2,500 sq. m. Prime Land</p>
            </div>

            <div data-reveal-item className="border border-[#1E3A63] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-md">
              <span className="font-mono text-xs uppercase text-[#667085] font-bold block">Operational Asset Base</span>
              <span className="font-display text-3xl font-bold text-[#1E3A63] mt-2 block">₹71.0 Cr</span>
              <p className="text-xs text-[#667085] mt-1">World-Class Testing CFC</p>
            </div>
          </div>
        </div>
      </section>

      {/* ₹67.0 Crore Project Cost Breakdown Table */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#667085]">
              Financial Architecture
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
              ₹67.0 Crore Project Cost Breakdown
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Public-Private Partnership (PPP) model backed by Central Government, State Government,
              MCCIA, and user-industry contributions.
            </p>
          </div>

          <div ref={tableRef} className="overflow-x-auto border border-[#DCE3EC] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE3EC] bg-[#FFFFFF] text-xs font-mono uppercase tracking-wider text-[#667085]">
                  <th className="py-4 px-6">Funding / Resource Source</th>
                  <th className="py-4 px-6">Contribution Amount</th>
                  <th className="py-4 px-6">Share (%)</th>
                  <th className="py-4 px-6">Purpose / Allocation Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE3EC]">
                {PROJECT_FUNDING_BREAKDOWN.map((row) => (
                  <tr key={row.source} className="hover:bg-[#F7F9FC] transition-colors">
                    <td className="py-4 px-6 font-display font-bold text-[#0F1E36]">
                      {row.source}
                    </td>
                    <td className="py-4 px-6 font-mono font-bold text-[#1E3A63]">
                      {row.amount}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-[#0F1E36]">
                      {row.share}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#667085]">
                      {row.allocation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Journey from Cluster Inception to Operational Excellence */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#667085]">
              Historical Milestones
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
              Journey from Cluster Inception to Operational Excellence
            </h2>
          </div>

          <div ref={milestonesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORIGIN_MILESTONES.map((m) => (
              <div
                key={m.year}
                data-reveal-item
                className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-7 relative transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md"
              >
                <span className="font-mono text-xs font-bold text-[#1E3A63] uppercase">
                  {m.year}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F1E36] mt-2">
                  {m.title}
                </h3>
                <p className="mt-3 text-xs text-[#667085] leading-relaxed">
                  {m.details}
                </p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div ref={ctaRef} className="mt-16 border border-[#1E3A63] bg-white p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#667085]">
                Experience World-Class Testing
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#0F1E36]">
                Book a slot or request a tailored rate quotation
              </h3>
              <p className="mt-1 text-sm text-[#667085]">
                Our Pune facility team can configure multi-chamber test sequences to match your compliance timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2B4A78] transition-colors cursor-pointer shrink-0"
            >
              Enquire Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
