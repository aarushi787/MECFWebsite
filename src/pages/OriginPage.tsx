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
      {/* Light architectural header */}
      <section className="blueprint-grid bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">MECF / Background &amp; the EMC scheme</span>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-3xl"
            style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
          >
            How MCCIA &amp; Government of India built Pune&rsquo;s premier electronics CFC
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
            Eliminating testing hurdles for domestic manufacturers through shared, world-class
            infrastructure funded under the MeitY Electronics Manufacturing Cluster framework.
          </p>
        </div>
      </section>

      {/* Strategic vision & asset base reconciliation */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs text-[var(--mecf-muted)]">A policy-backed answer to expensive infrastructure</span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--mecf-ink)]">
                A 10m semi-anechoic chamber or high-tonnage shaker is too capital-intensive for individual manufacturers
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
                    <strong className="text-[var(--mecf-ink)]">₹67.0 Crore</strong> (comprising ₹50 Cr MeitY Grant,
                    ₹6.7 Cr Maharashtra Government support, ₹10.3 Cr Industry equity, and the 2,500 sq.m.
                    MCCIA land grant). With subsequent capital augmentations, specialized RF instrumentation,
                    and toolchain additions, the current operational testing asset base is{' '}
                    <strong className="text-[var(--mecf-blueprint-active)] font-mono text-base font-extrabold">₹71.0 Crore</strong>.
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

            <div className="lg:col-span-5">
              <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                <div className="aspect-[4/5] overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src={ASSETS.anechoicChamber}
                    alt="MECF EMI/EMC Laboratory at MIDC Bhosari Pune"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 border-l-2 border-[var(--mecf-blueprint-active)] pl-4 text-xs text-[var(--mecf-muted)]">
                <p className="font-semibold text-[var(--mecf-ink)]">MECF EMI/EMC Laboratory at MIDC Bhosari Pune</p>
                <p className="mt-0.5">Operating the 10m SAC with TÜV Rheinland India.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 stat highlights */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-y border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            <div data-reveal-item className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">MeitY grant-in-aid</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-ink)] mt-2 block">₹50.0 Cr</span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">Direct central grant (74.6%)</p>
            </div>

            <div data-reveal-item className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">Maharashtra state government</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-ink)] mt-2 block">₹6.70 Cr</span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">State electronics policy (10.0%)</p>
            </div>

            <div data-reveal-item className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">Industry &amp; MCCIA</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-ink)] mt-2 block">₹10.30 Cr</span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">+ 2,500 sq. m. prime land</p>
            </div>

            <div data-reveal-item className="border border-[var(--mecf-blueprint-active)] bg-white p-6 transition-colors">
              <span className="font-mono text-xs text-[var(--mecf-muted)] block">Operational asset base</span>
              <span className="font-display text-3xl font-bold text-[var(--mecf-blueprint-active)] mt-2 block">₹71.0 Cr</span>
              <p className="text-xs text-[var(--mecf-muted)] mt-1">World-class testing CFC</p>
            </div>
          </div>
        </div>
      </section>

      {/* ₹67.0 Crore project cost breakdown table */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs text-[var(--mecf-muted)]">Financial architecture</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--mecf-ink)]">
              ₹67.0 Crore project cost breakdown
            </h2>
            <p className="mt-2 text-sm text-[var(--mecf-muted)]">
              Public-Private Partnership (PPP) model backed by Central Government, State Government,
              MCCIA, and user-industry contributions.
            </p>
          </div>

          <div ref={tableRef} className="overflow-x-auto border border-[var(--mecf-blueprint-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] font-mono text-[11px] text-[var(--mecf-muted)]">
                  <th className="py-4 px-6 font-medium">Funding / resource source</th>
                  <th className="py-4 px-6 font-medium">Contribution amount</th>
                  <th className="py-4 px-6 font-medium">Share (%)</th>
                  <th className="py-4 px-6 font-medium">Purpose / allocation details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--mecf-blueprint-line)]">
                {PROJECT_FUNDING_BREAKDOWN.map((row) => (
                  <tr key={row.source} className="hover:bg-[var(--mecf-blueprint-hover)] transition-colors">
                    <td className="py-4 px-6 font-display font-bold text-[var(--mecf-ink)]">
                      {row.source}
                    </td>
                    <td className="py-4 px-6 font-mono font-bold text-[var(--mecf-blueprint-active)]">
                      {row.amount}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-[var(--mecf-ink)]">
                      {row.share}
                    </td>
                    <td className="py-4 px-6 text-sm text-[var(--mecf-muted)]">
                      {row.allocation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Journey from cluster inception to operational excellence */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-y border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs text-[var(--mecf-muted)]">Historical milestones</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--mecf-ink)]">
              Journey from cluster inception to operational excellence
            </h2>
          </div>

          <div ref={milestonesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ORIGIN_MILESTONES.map((m) => (
              <div
                key={m.year}
                data-reveal-item
                className="bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors hover:border-[var(--mecf-blueprint-active)]"
              >
                <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">
                  {m.year}
                </span>
                <h3 className="font-display text-base font-bold text-[var(--mecf-ink)] mt-2">
                  {m.title}
                </h3>
                <p className="mt-3 text-xs text-[var(--mecf-muted)] leading-relaxed">
                  {m.details}
                </p>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div ref={ctaRef} className="mt-12 border border-[var(--mecf-blueprint-active)] bg-white p-7 md:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs text-[var(--mecf-muted)]">Experience world-class testing</span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--mecf-ink)]">
                Book a slot or request a tailored rate quotation
              </h3>
              <p className="mt-1 text-sm text-[var(--mecf-muted)]">
                Our Pune facility team can configure multi-chamber test sequences to match your compliance timeline.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="whitespace-nowrap rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer shrink-0"
            >
              Enquire us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
