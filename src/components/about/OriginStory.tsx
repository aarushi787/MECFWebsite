import { motion } from 'framer-motion';
import { ORIGIN_MILESTONES, PROJECT_FUNDING_BREAKDOWN, ASSETS } from '../../data/konkData';
import { ResilientImage } from '../ResilientImage';
import { CountUp } from '../../motion/CountUp';
import { DURATION, EASE, VIEWPORT } from '../../motion/tokens';

const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.base, ease: EASE },
} as const;

const SECTION = 'py-20 lg:py-28';
const CONTAINER = 'page-container';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const H2 = 'mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] text-balance md:text-4xl';

const FUNDING_KPIS = [
  { label: 'MeitY grant-in-aid', value: 50, note: 'Direct central grant (74.6%)' },
  { label: 'Maharashtra state government', value: 6.7, note: 'State electronics policy (10.0%)' },
  { label: 'Industry & MCCIA', value: 10.3, note: '15.4% contribution' },
  { label: 'Operational asset base', value: 71, note: 'World-class testing CFC' },
] as const;

/** The origin story, folded into About at #origin: policy background, funding, cost table and milestones. */
export function OriginStory() {
  return (
    <div id="origin" className="scroll-mt-24">
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:items-start lg:gap-x-8">
            <motion.div {...REVEAL} className="col-span-12 lg:col-span-7">
              <p className={EYEBROW}>Origin · a policy-backed answer to expensive infrastructure</p>
              <h2 className={H2}>
                A 10&nbsp;m semi-anechoic chamber or high-tonnage shaker is too capital-intensive for individual manufacturers
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[var(--ink-muted)]">
                MCCIA used the MeitY Electronics Manufacturing Cluster framework to create shared
                infrastructure that industry can access when it needs it.
              </p>
              <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
                <h3 className="text-lg font-semibold text-[var(--ink-primary)]">Reconciliation of facility investment figures</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  The initial sanctioned project cost under the MeitY EMC Scheme stood at{' '}
                  <strong className="text-[var(--ink-primary)]">₹67.00&nbsp;Crore</strong> (comprising ₹50.00&nbsp;Cr MeitY Grant,
                  ₹6.70&nbsp;Cr Maharashtra Government support, ₹10.30&nbsp;Cr Industry equity, and the 2,500&nbsp;sq.&nbsp;m.
                  MCCIA land grant). With subsequent capital augmentations, specialised RF instrumentation,
                  and toolchain additions, the current operational testing asset base is{' '}
                  <strong className="text-[var(--accent-copper-ink)]">₹71.00&nbsp;Crore</strong>.
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-6">
                <h3 className="text-lg font-semibold text-[var(--ink-primary)]">Section&nbsp;8 non-profit framework</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  MECF operates strictly on a cost-recovery, non-profit mandate where all operating surpluses
                  are directly reinvested to add newer international standards, RF amplifiers, and environmental chambers.
                </p>
              </div>
            </motion.div>

            <motion.figure {...REVEAL} className="col-span-12 m-0 lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="MECF EMI/EMC Laboratory at MIDC Bhosari, Pune"
                  className="h-full w-full object-cover object-[95%_50%]"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                EMI/EMC Laboratory, MIDC Bhosari. 10&nbsp;m SAC operated with TÜV Rheinland India.
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={CONTAINER}>
          <dl className="m-0 flex flex-col gap-10 lg:flex-row lg:gap-0 lg:divide-x lg:divide-[var(--border-hairline)]">
            {FUNDING_KPIS.map((kpi, idx) => (
              <div key={kpi.label} className={`lg:flex-1 ${idx === 0 ? 'lg:pr-8' : 'lg:px-8'}`}>
                <dt className={EYEBROW}>{kpi.label}</dt>
                <dd className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] tabular-nums md:text-4xl">
                  <CountUp prefix="₹" value={kpi.value} decimals={2} suffix=" Cr" />
                </dd>
                <dd className="mt-2 text-sm text-[var(--ink-muted)]">{kpi.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="max-w-3xl">
            <p className={EYEBROW}>Financial architecture</p>
            <h2 className={H2}>₹67.00&nbsp;Crore project cost breakdown</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
              Public-Private Partnership (PPP) model backed by Central Government, State Government,
              MCCIA, and user-industry contributions.
            </p>
          </motion.div>

          <motion.div {...REVEAL} className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">Project funding breakdown by source</caption>
              <thead>
                <tr className="border-b border-[var(--border-hairline)] font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <th scope="col" className="px-4 py-3 pl-0 font-medium">Funding / resource source</th>
                  <th scope="col" className="px-4 py-3 font-medium">Contribution amount</th>
                  <th scope="col" className="px-4 py-3 font-medium">Share (%)</th>
                  <th scope="col" className="px-4 py-3 font-medium">Purpose / allocation details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {PROJECT_FUNDING_BREAKDOWN.map((row) => (
                  <tr key={row.source}>
                    <th scope="row" className="px-4 py-4 pl-0 text-left font-semibold text-[var(--ink-primary)]">{row.source}</th>
                    <td className="px-4 py-4 font-mono font-semibold text-[var(--ink-primary)] tabular-nums">{row.amount}</td>
                    <td className="px-4 py-4 font-mono text-xs tabular-nums">
                      {row.share === 'In-Kind' ? (
                        <span className="font-semibold text-[var(--accent-copper-ink)]">In-kind</span>
                      ) : (
                        <span className="text-[var(--ink-primary)]">{row.share}</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-[var(--ink-muted)]">{row.allocation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Timeline: heading column stays pinned while the milestones scroll past on desktop. */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8`}>
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className={EYEBROW}>Historical milestones</p>
              <h2 className={H2}>Journey from cluster inception to operational excellence</h2>
            </div>
          </div>
          <ol className="col-span-12 m-0 min-w-0 list-none border-l border-[color-mix(in_srgb,var(--brand-green)_30%,transparent)] p-0 lg:col-span-8">
            {ORIGIN_MILESTONES.map((m) => {
              const isOperational = m.stage === 'Active Testing Hub';
              return (
                <motion.li key={m.year} {...REVEAL} className="relative pb-12 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-[var(--canvas-inset)] ${
                      isOperational ? 'border-[var(--brand-green)] bg-[var(--brand-green)]' : 'border-[var(--brand-green)]'
                    }`}
                  />
                  <span className={`font-mono text-xs font-semibold ${isOperational ? 'text-[var(--accent-copper-ink)]' : 'text-[var(--ink-muted)]'}`}>
                    {m.year}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--ink-primary)]">{m.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">{m.details}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
