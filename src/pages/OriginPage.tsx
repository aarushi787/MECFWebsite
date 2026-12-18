import { BadgeCheck, Banknote, Building2, Landmark } from 'lucide-react';
import { ORIGIN_MILESTONES, PROJECT_FUNDING_BREAKDOWN, ASSETS } from '../data/konkData';
import { motion, useScroll } from 'framer-motion';
import { ResilientImage } from '../components/ResilientImage';
import { CountUp } from '../motion/CountUp';
import { HoverZoom } from '../motion/HoverZoom';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface OriginPageProps {
  onNavigate: (pageId: string) => void;
}

// One icon per milestone `stage`, purely illustrative — no claim beyond what
// the milestone's own verified title/details already state.
const MILESTONE_ICONS: Record<string, typeof Landmark> = {
  'Cluster Identification': Landmark,
  'Section 8 SPV': Building2,
  'Sanction & Funding': Banknote,
  'Active Testing Hub': BadgeCheck,
};

export function OriginPage({ onNavigate }: OriginPageProps) {
  const heroTextRef = useReveal<HTMLDivElement>({ y: 18 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 14, delay: 0.1 });
  const policyImageRef = useReveal<HTMLDivElement>({ y: 16 });
  const statsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, duration: 0.4, stagger: 0.06, start: 'top 98%' });
  const tableRef = useReveal<HTMLDivElement>({ y: 16, duration: 0.4, start: 'top 98%' });
  const milestonesRef = useReveal<HTMLDivElement>({ y: 16 });
  const { scrollYProgress } = useScroll({ target: milestonesRef, offset: ['start 80%', 'end 60%'] });
  const ctaRef = useReveal<HTMLDivElement>({ y: 20 });

  return (
    <div className="pb-16">
      {/* Section 01: Origin hero — compact split editorial layout */}
      <section className="bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div ref={heroTextRef} className="lg:col-span-7">
              <p className="font-mono text-xs tracking-wide text-[#8A4F16]">Origin of MECF</p>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', lineHeight: 1.08 }}
              >
                How MCCIA &amp; Government of India built Pune&rsquo;s premier electronics CFC
              </h1>
              <p className="mt-5 max-w-xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
                Eliminating testing hurdles for domestic manufacturers through shared, world-class
                infrastructure funded under the MeitY Electronics Manufacturing Cluster framework.
              </p>
            </div>

            <div ref={heroImageRef} className="lg:col-span-5">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={ASSETS.facilityEntrance}
                    alt="MECF Common Facility Centre entrance, MIDC Bhosari, Pune"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  {/* Subtle geometric transition between the text column and the photograph */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-gradient-to-r from-[var(--mecf-blueprint-bg)] to-transparent lg:block"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 font-mono text-[11px] text-[var(--mecf-muted)] italic">
                  MECF Common Facility Centre &mdash; Plot J/P-8, MIDC Bhosari, Telco Road, Pune
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Policy-backed infrastructure */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs text-[var(--mecf-muted)]">A policy-backed answer to expensive infrastructure</span>
              <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[var(--mecf-ink)]">
                A 10&nbsp;m semi-anechoic chamber or high-tonnage shaker is too capital-intensive for individual manufacturers
              </h2>
              <div className="mt-6 space-y-4 text-base text-[var(--mecf-muted)] leading-relaxed">
                <p>
                  MCCIA used the MeitY Electronics Manufacturing Cluster framework to create shared
                  infrastructure that industry can access when it needs it.
                </p>
                <div className="border border-[var(--mecf-blueprint-active)] bg-white p-6 mt-6">
                  <h3 className="font-display text-lg font-bold text-[var(--mecf-ink)]">
                    Reconciliation of facility investment figures
                  </h3>
                  <p className="mt-2 text-sm text-[var(--mecf-muted)] leading-relaxed">
                    The initial sanctioned project cost under the MeitY EMC Scheme stood at{' '}
                    <strong className="text-[var(--mecf-ink)]">₹67.00 Crore</strong> (comprising ₹50.00 Cr MeitY Grant,
                    ₹6.70 Cr Maharashtra Government support, ₹10.30 Cr Industry equity, and the 2,500 sq. m.
                    MCCIA land grant). With subsequent capital augmentations, specialised RF instrumentation,
                    and toolchain additions, the current operational testing asset base is{' '}
                    <strong className="font-mono text-base font-extrabold text-[#8A4F16]">₹71.00 Crore</strong>.
                  </p>
                </div>
                <div className="border border-[var(--mecf-blueprint-border)] bg-white p-5 mt-4">
                  <h4 className="font-display text-sm font-bold text-[var(--mecf-ink)]">
                    Section 8 non-profit framework
                  </h4>
                  <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">
                    MECF operates strictly on a cost-recovery, non-profit mandate where all operating surpluses
                    are directly reinvested to add newer international standards, RF amplifiers, and environmental chambers.
                  </p>
                </div>
              </div>
            </div>

            <div ref={policyImageRef} className="lg:col-span-5">
              <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                <HoverZoom className="aspect-[4/5] rounded-[2px]">
                  <ResilientImage
                    src={ASSETS.anechoicChamber}
                    alt="MECF EMI/EMC Laboratory at MIDC Bhosari, Pune"
                    className="h-full w-full object-cover object-[95%_50%]"
                  />
                </HoverZoom>
              </div>
              <div className="mt-4 border-l-2 border-[var(--mecf-blueprint-active)] pl-4 text-xs text-[var(--mecf-muted)]">
                <p className="font-semibold text-[var(--mecf-ink)]">MECF EMI/EMC Laboratory at MIDC Bhosari, Pune</p>
                <p className="mt-0.5">Operating the 10&nbsp;m SAC with TÜV Rheinland India.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Funding overview — four-part financial summary */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-y border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div data-reveal-item className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">MeitY grant-in-aid</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-ink)] mt-2 block"><CountUp prefix="₹" value={50} decimals={2} suffix=" Cr" /></span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">Direct central grant (74.6%)</p>
            </div>

            <div data-reveal-item className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">Maharashtra state government</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-ink)] mt-2 block"><CountUp prefix="₹" value={6.7} decimals={2} suffix=" Cr" /></span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">State electronics policy (10.0%)</p>
            </div>

            <div data-reveal-item className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">Industry &amp; MCCIA</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-ink)] mt-2 block"><CountUp prefix="₹" value={10.3} decimals={2} suffix=" Cr" /></span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">15.4% contribution</p>
            </div>

            <div
              data-reveal-item
              className="border p-6"
              style={{ borderColor: 'var(--mecf-amber)', backgroundColor: '#FFFBEB' }}
            >
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">Operational asset base</span>
              <span className="font-display text-3xl font-bold mt-2 block" style={{ color: '#8A4F16' }}><CountUp prefix="₹" value={71} decimals={2} suffix=" Cr" /></span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">World-class testing CFC</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Financial architecture — ₹67.00 Cr project cost breakdown */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs text-[var(--mecf-muted)]">Financial architecture</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--mecf-ink)]">
              ₹67.00 Crore project cost breakdown
            </h2>
            <p className="mt-2 text-sm text-[var(--mecf-muted)]">
              Public-Private Partnership (PPP) model backed by Central Government, State Government,
              MCCIA, and user-industry contributions.
            </p>
          </div>

          <div ref={tableRef} className="overflow-x-auto border border-[var(--mecf-blueprint-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm min-w-[720px]">
              <thead>
                <tr className="bg-[var(--lab-muted-surface)] font-mono text-[11px] text-[var(--lab-body)]">
                  <th className="py-4 px-6 font-medium">Funding / resource source</th>
                  <th className="py-4 px-6 font-medium">Contribution amount</th>
                  <th className="py-4 px-6 font-medium">Share (%)</th>
                  <th className="py-4 px-6 font-medium">Purpose / allocation details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--mecf-blueprint-line)]">
                {PROJECT_FUNDING_BREAKDOWN.map((row, idx) => {
                  const isInKind = row.share === 'In-Kind';
                  return (
                    <tr
                      key={row.source}
                      className={`transition-colors hover:bg-[var(--mecf-blueprint-hover)] ${idx % 2 === 1 ? 'bg-[var(--mecf-blueprint-bg)]' : 'bg-white'}`}
                    >
                      <td className="py-4 px-6 font-display font-bold text-[var(--mecf-ink)]">
                        {row.source}
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-[var(--mecf-blueprint-active)]">
                        {row.amount}
                      </td>
                      <td className="py-4 px-6 font-mono text-xs">
                        {isInKind ? (
                          <span
                            className="inline-block border px-2 py-0.5 font-semibold"
                            style={{ borderColor: 'var(--mecf-amber)', color: '#8A4F16', backgroundColor: '#FFFBEB' }}
                          >
                            In-kind
                          </span>
                        ) : (
                          <span className="text-[var(--mecf-ink)]">{row.share}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-sm text-[var(--mecf-muted)]">
                        {row.allocation}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* Section 05: Historical milestones — horizontal timeline, vertical on mobile */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-y border-[var(--mecf-blueprint-border)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs text-[var(--mecf-muted)]">Historical milestones</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--mecf-ink)]">
              Journey from cluster inception to operational excellence
            </h2>
          </div>

          <div ref={milestonesRef} className="relative">
            {/* Horizontal connecting line, desktop only */}
            <div className="absolute left-0 right-0 top-[23px] hidden h-px bg-[var(--mecf-blueprint-border)] lg:block" aria-hidden="true">
              <div className="journey-line-fill h-full bg-[var(--mecf-blueprint-active)]" />
            </div>
            {/* Vertical connecting line, mobile/tablet only */}
            <div className="absolute left-[22px] top-0 bottom-0 w-px bg-[var(--mecf-blueprint-border)] lg:hidden" aria-hidden="true">
              <motion.div
                className="h-full w-full origin-top bg-[var(--mecf-blueprint-active)]"
                style={{ scaleY: scrollYProgress }}
              />
            </div>

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
              {ORIGIN_MILESTONES.map((m) => {
                const Icon = MILESTONE_ICONS[m.stage] ?? Landmark;
                const isOperational = m.stage === 'Active Testing Hub';
                return (
                  <div key={m.year} className="relative flex gap-4 lg:flex-col lg:gap-0">
                    <span
                      className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border-2 bg-white"
                      style={
                        isOperational
                          ? { borderColor: 'var(--mecf-amber)', color: '#8A4F16' }
                          : { borderColor: 'var(--mecf-blueprint-active)', color: 'var(--mecf-blueprint-active)' }
                      }
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div
                      className={`lg:mt-5 flex-1 ${isOperational ? 'border p-4 lg:border-[var(--mecf-amber)]' : ''}`}
                      style={isOperational ? { backgroundColor: '#FFFBEB', borderColor: 'var(--mecf-amber)' } : undefined}
                    >
                      <span
                        className="font-mono text-xs font-bold"
                        style={{ color: isOperational ? '#B45309' : 'var(--mecf-blueprint-active)' }}
                      >
                        {m.year}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-[var(--mecf-ink)]">{m.title}</h3>
                      <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{m.details}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Closing CTA — dark navy panel */}
      <section className="relative overflow-hidden border-t border-[var(--lab-border)] bg-[var(--lab-muted-surface)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={ctaRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs text-[var(--lab-body)]">Experience world-class testing</span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--lab-ink)]">
                Book a slot or request a tailored rate quotation
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--lab-body)] leading-relaxed">
                Our Pune facility team can configure multi-chamber test sequences to match your
                compliance timeline.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="whitespace-nowrap rounded-lg border border-[var(--mecf-amber)] bg-[var(--mecf-amber)] px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Enquire us
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lab-card relative aspect-[16/10] w-full overflow-hidden rounded-xl p-2">
                <ResilientImage
                  src={ASSETS.vibrationShaker}
                  alt="The 3.5-Ton shaker in MECF’s Shock and Vibration Lab"
                  className="h-full w-full rounded-lg object-cover"
                />
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
