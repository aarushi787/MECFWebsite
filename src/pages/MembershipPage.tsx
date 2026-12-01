import { useState } from 'react';
import { ArrowRight, Check, Zap, Calculator, HelpCircle, Shield, Award, ChevronRight } from 'lucide-react';
import { MEMBERSHIP_TIERS_DETAILED, CHAMBER_SPECS } from '../data/konkData';

interface MembershipPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function MembershipPage({ onNavigate, onEnquireWithNote }: MembershipPageProps) {
  const [selectedChamber, setSelectedChamber] = useState(CHAMBER_SPECS[0].id);
  const [estimatedHours, setEstimatedHours] = useState(16);

  // Approximate base hourly rate in INR for calculator demonstration
  const baseRates: Record<string, number> = {
    sac: 12000,
    climatic: 3500,
    shaker: 8000,
    ip68: 4000,
  };

  const currentRate = baseRates[selectedChamber] || 8000;
  const standardTotal = currentRate * estimatedHours;
  const contributingTotal = standardTotal * 0.7; // 30% off
  const mcciaTotal = standardTotal * 0.5; // 50% off
  const savings = standardTotal - mcciaTotal;

  return (
    <div className="pb-16">
      {/* Header Banner with Breadcrumbs */}
      <section className="bg-[#F6F4F0] pt-12 pb-14 border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-[#64748B] mb-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#2F9C78] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#4EAE87] font-medium">Membership</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
            Subsidized Tariffs
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#263241] max-w-3xl leading-tight">
            Membership &amp; Pricing
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#667085] max-w-2xl leading-relaxed">
            As a non-profit Section 8 SPV, MECF delivers world-standard test chambers with
            up to a <strong className="text-[#263241]">Flat 50% discount for MCCIA Members</strong> and transparent
            pay-per-use rates for all innovators.
          </p>
        </div>
      </section>

      {/* 4 Contributor & Member Tiers Cards */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#575652]">
              Transparent Pricing &amp; Subsidies
            </span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#111215]">
              Membership &amp; Contribution Tiers
            </h2>
            <p className="mt-2 text-sm text-[#575652]">
              Become a contributing member of the MECF SPV to unlock guaranteed lab access quotas,
              priority turnaround times, and substantial testing fee discounts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEMBERSHIP_TIERS_DETAILED.map((tier) => {
              const isPremier = tier.discountPct === 50;
              return (
                <div
                  key={tier.tier}
                  className={`p-8 flex flex-col justify-between transition-all ${
                    isPremier
                      ? 'border border-[#D68A52] bg-[#FFFFFF] shadow-md relative'
                      : 'bg-white shadow-sm hover:shadow-md'
                  }`}
                >
                  {isPremier && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D68A52] px-4 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-[#111215]">
                      Most Popular For Industry
                    </div>
                  )}

                  <div>
                    <span className="font-mono text-xs text-[#575652] uppercase font-bold">
                      {tier.tagline}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#111215] mt-1">
                      {tier.tier}
                    </h3>
                    <div className="mt-4 border-b border-[#E4E2DC] pb-4">
                      <span className="font-display text-4xl font-extrabold text-[#111215]">
                        {tier.discountPct}%
                      </span>
                      <span className="text-sm text-[#575652] ml-2 font-mono">
                        {tier.discountPct > 0 ? 'Discount on Standard Rates' : 'Standard Tariff'}
                      </span>
                      <p className={`mt-2 text-xs font-semibold ${isPremier ? 'text-[#B2693F]' : 'text-[#575652]'}`}>{tier.highlight}</p>
                    </div>

                    <div className="mt-6">
                      <h4 className="text-xs font-mono uppercase text-[#111215] font-semibold mb-3">
                        Included Privileges:
                      </h4>
                      <ul className="space-y-3">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-xs text-[#111215]">
                            <Check className="h-4 w-4 text-[#575652] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E4E2DC]">
                      <span className="block text-[11px] font-mono text-[#575652] uppercase">
                        Recommended For:
                      </span>
                      <p className="mt-1 text-xs text-[#111215] font-medium leading-relaxed">
                        {tier.recommendedFor}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => onEnquireWithNote(`Enquiry for ${tier.tier} tariff`)}
                      className={`w-full rounded-lg border border-[#B2693F] py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        isPremier
                          ? 'bg-[#D68A52] text-[#111215] hover:bg-[#E3A772]'
                          : 'text-[#111215] hover:bg-[#B2693F]/10'
                      }`}
                    >
                      {tier.ctaText}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Savings Calculator */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="border border-[#D68A52] bg-white p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2 text-[#575652]">
                  <Calculator className="h-5 w-5" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold">
                    Interactive Savings Estimator
                  </span>
                </div>
                <h3 className="font-display text-3xl font-bold text-[#111215]">
                  Calculate your MCCIA member savings
                </h3>
                <p className="text-sm text-[#575652] leading-relaxed">
                  See how much your organization saves by testing at MECF with MCCIA membership
                  compared to commercial rates.
                </p>

                <div className="space-y-4 pt-2">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#575652] mb-1">
                      Select Target Test Chamber:
                    </label>
                    <select
                      value={selectedChamber}
                      onChange={(e) => setSelectedChamber(e.target.value)}
                      className="w-full border border-[#D4D1C8] bg-white px-4 py-2.5 text-sm font-medium text-[#111215] outline-none focus:border-[#B2693F]"
                    >
                      {CHAMBER_SPECS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.rangeValue})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono uppercase text-[#575652] mb-1">
                      <span>Estimated Testing Duration:</span>
                      <span className="font-bold text-[#111215]">{estimatedHours} Hours</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="80"
                      step="4"
                      value={estimatedHours}
                      onChange={(e) => setEstimatedHours(Number(e.target.value))}
                      className="w-full accent-[#B2693F]"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-[#575652] mt-1">
                      <span>4 hrs (Pre-compliance)</span>
                      <span>40 hrs (Full suite)</span>
                      <span>80 hrs (Endurance)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cost summary card */}
              <div className="lg:col-span-6 bg-[#FFFFFF] shadow-sm p-8">
                <span className="text-xs font-mono uppercase text-[#575652]">Cost Comparison</span>
                <div className="mt-4 space-y-4">
                  <div className="flex justify-between items-center text-sm pb-3 border-b border-[#E4E2DC]">
                    <span className="text-[#575652]">Standard Pay-Per-Use:</span>
                    <span className="font-mono font-semibold text-[#111215]">
                      ₹{standardTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-sm pb-3 border-b border-[#E4E2DC]">
                    <span className="text-[#575652]">Contributing Member (30% off):</span>
                    <span className="font-mono font-semibold text-[#111215]">
                      ₹{contributingTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-base pb-3 border-b-2 border-[#B2693F]">
                    <span className="font-semibold text-[#111215]">MCCIA Member (Flat 50%):</span>
                    <span className="font-mono font-extrabold text-[#B2693F] text-xl">
                      ₹{mcciaTotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="bg-[#B2693F]/10 p-4 border border-[#B2693F]/30 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono uppercase font-bold text-[#B2693F]">
                        Your Total Savings:
                      </span>
                      <span className="font-mono text-2xl font-extrabold text-[#B2693F]">
                        ₹{savings.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#575652]">
                      Plus zero travel or overseas customs courier fees.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnquireWithNote(`Quote request for ${estimatedHours} hours in ${selectedChamber} (MCCIA Member Rate)`)}
                    className="w-full mt-4 rounded-lg border border-[#B2693F] bg-[#D68A52] py-3 text-xs font-semibold uppercase tracking-wider text-[#111215] hover:bg-[#E3A772] transition-colors cursor-pointer"
                  >
                    Request Official Estimate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[#575652]">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#111215]">
              Membership &amp; Billing FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white shadow-sm p-6">
              <h4 className="font-display text-base font-bold text-[#111215]">
                How do I verify our MCCIA membership?
              </h4>
              <p className="mt-2 text-xs text-[#575652] leading-relaxed">
                Provide your active MCCIA Corporate Membership ID during quote submission or booking.
                Our front desk coordinates directly with the MCCIA Pune secretariat to apply the 50% discount automatically.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6">
              <h4 className="font-display text-base font-bold text-[#111215]">
                Can non-members use the testing facility?
              </h4>
              <p className="mt-2 text-xs text-[#575652] leading-relaxed">
                Yes! MECF operates under an open-access Common Facility mandate. Non-members can book
                testing on a pay-per-use basis with zero annual commitment or setup cost.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6">
              <h4 className="font-display text-base font-bold text-[#111215]">
                Are there special provisions for MSMEs and Startups?
              </h4>
              <p className="mt-2 text-xs text-[#575652] leading-relaxed">
                Yes. Startups incubated with recognized hubs and registered MSMEs can access flexible
                half-day chamber debugging slots and rental workstations to keep development agile.
              </p>
            </div>

            <div className="bg-white shadow-sm p-6">
              <h4 className="font-display text-base font-bold text-[#111215]">
                Are test reports from TÜV Rheinland fully recognized for export?
              </h4>
              <p className="mt-2 text-xs text-[#575652] leading-relaxed">
                Absolutely. Testing performed at MECF carries full NABL accreditation under ISO/IEC
                17025, enabling direct submissions to BIS CRS (India), CE (Europe), and FCC (USA).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
