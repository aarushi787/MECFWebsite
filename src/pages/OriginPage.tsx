import { ArrowRight, BadgeCheck, Banknote, Building2, Landmark } from 'lucide-react';
import { motion } from 'framer-motion';
import { ORIGIN_MILESTONES, PROJECT_FUNDING_BREAKDOWN, ASSETS } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';
import { CountUp } from '../motion/CountUp';
import { DURATION, EASE, VIEWPORT } from '../motion/tokens';

interface OriginPageProps {
  onNavigate: (pageId: string) => void;
}

const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.base, ease: EASE },
} as const;

/** The timeline connectors draw from the first milestone onward, once, when scrolled into view. */
const DRAW_X = {
  initial: { scaleX: 0 },
  whileInView: { scaleX: 1 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.slow, ease: EASE },
} as const;

const DRAW_Y = {
  initial: { scaleY: 0 },
  whileInView: { scaleY: 1 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.base, ease: EASE },
} as const;

const SECTION = 'py-20 lg:py-28';
const CONTAINER = 'mx-auto max-w-7xl px-5 sm:px-10';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]';
const H2 = 'mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] text-balance md:text-4xl';
const BTN_PRIMARY =
  'inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110';

// One icon per milestone `stage`, purely illustrative: no claim beyond the milestone's own title and details.
const MILESTONE_ICONS: Record<string, typeof Landmark> = {
  'Cluster Identification': Landmark,
  'Section 8 SPV': Building2,
  'Sanction & Funding': Banknote,
  'Active Testing Hub': BadgeCheck,
};

const FUNDING_KPIS = [
  { label: 'MeitY grant-in-aid', value: 50, note: 'Direct central grant (74.6%)' },
  { label: 'Maharashtra state government', value: 6.7, note: 'State electronics policy (10.0%)' },
  { label: 'Industry & MCCIA', value: 10.3, note: '15.4% contribution' },
  { label: 'Operational asset base', value: 71, note: 'World-class testing CFC' },
] as const;

export function OriginPage({ onNavigate }: OriginPageProps) {
  return (
    <div>
      <PageHero
        eyebrow="Origin of MECF"
        title="How MCCIA & Government of India built Pune’s premier electronics CFC."
        subtext="Shared, world-class testing infrastructure for domestic manufacturers, funded under the MeitY Electronics Manufacturing Cluster framework."
        image={{
          src: ASSETS.facilityEntrance,
          alt: 'MECF Common Facility Centre entrance, MIDC Bhosari, Pune',
          caption: 'MECF Common Facility Centre, Plot J/P-8, MIDC Bhosari, Telco Road, Pune',
        }}
      />

      {/* Policy-backed infrastructure */}
      <section className={`bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div {...REVEAL} className="lg:col-span-7">
              <p className={EYEBROW}>A policy-backed answer to expensive infrastructure</p>
              <h2 className={H2}>
                A 10&nbsp;m semi-anechoic chamber or high-tonnage shaker is too capital-intensive for individual manufacturers
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#52525B]">
                MCCIA used the MeitY Electronics Manufacturing Cluster framework to create shared
                infrastructure that industry can access when it needs it.
              </p>
              <div className="mt-8 border-t border-[#E5E5E0] pt-6">
                <h3 className="text-lg font-semibold text-[#0B162C]">Reconciliation of facility investment figures</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  The initial sanctioned project cost under the MeitY EMC Scheme stood at{' '}
                  <strong className="text-[#0B162C]">₹67.00&nbsp;Crore</strong> (comprising ₹50.00&nbsp;Cr MeitY Grant,
                  ₹6.70&nbsp;Cr Maharashtra Government support, ₹10.30&nbsp;Cr Industry equity, and the 2,500&nbsp;sq.&nbsp;m.
                  MCCIA land grant). With subsequent capital augmentations, specialised RF instrumentation,
                  and toolchain additions, the current operational testing asset base is{' '}
                  <strong className="text-[#8A4F16]">₹71.00&nbsp;Crore</strong>.
                </p>
              </div>
              <div className="mt-6 border-t border-[#E5E5E0] pt-6">
                <h3 className="text-lg font-semibold text-[#0B162C]">Section&nbsp;8 non-profit framework</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  MECF operates strictly on a cost-recovery, non-profit mandate where all operating surpluses
                  are directly reinvested to add newer international standards, RF amplifiers, and environmental chambers.
                </p>
              </div>
            </motion.div>

            <motion.figure {...REVEAL} className="m-0 lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="MECF EMI/EMC Laboratory at MIDC Bhosari, Pune"
                  className="h-full w-full object-cover object-[95%_50%]"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                EMI/EMC Laboratory, MIDC Bhosari. 10&nbsp;m SAC operated with TÜV Rheinland India.
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* Funding KPIs */}
      <section className={`border-y border-[#E5E5E0] bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[#E5E5E0]">
            {FUNDING_KPIS.map((kpi, idx) => (
              <div key={kpi.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
                <dt className={EYEBROW}>{kpi.label}</dt>
                <dd className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] tabular-nums md:text-4xl">
                  <CountUp prefix="₹" value={kpi.value} decimals={2} suffix=" Cr" />
                </dd>
                <dd className="mt-2 text-sm text-[#52525B]">{kpi.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Financial architecture */}
      <section className={`bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="max-w-3xl">
            <p className={EYEBROW}>Financial architecture</p>
            <h2 className={H2}>₹67.00&nbsp;Crore project cost breakdown</h2>
            <p className="mt-4 text-base leading-relaxed text-[#52525B]">
              Public-Private Partnership (PPP) model backed by Central Government, State Government,
              MCCIA, and user-industry contributions.
            </p>
          </motion.div>

          <motion.div {...REVEAL} className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E5E0] font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">
                  <th className="px-4 py-3 pl-0 font-medium">Funding / resource source</th>
                  <th className="px-4 py-3 font-medium">Contribution amount</th>
                  <th className="px-4 py-3 font-medium">Share (%)</th>
                  <th className="px-4 py-3 font-medium">Purpose / allocation details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E0]">
                {PROJECT_FUNDING_BREAKDOWN.map((row) => (
                  <tr key={row.source}>
                    <td className="px-4 py-4 pl-0 font-semibold text-[#0B162C]">{row.source}</td>
                    <td className="px-4 py-4 font-mono font-semibold text-[#0B162C] tabular-nums">{row.amount}</td>
                    <td className="px-4 py-4 font-mono text-xs tabular-nums">
                      {row.share === 'In-Kind' ? (
                        <span className="font-semibold text-[#8A4F16]">In-kind</span>
                      ) : (
                        <span className="text-[#0B162C]">{row.share}</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-[#52525B]">{row.allocation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Historical milestones */}
      <section className={`overflow-hidden border-y border-[#E5E5E0] bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="mx-auto mb-14 max-w-3xl text-center">
            <p className={EYEBROW}>Historical milestones</p>
            <h2 className={H2}>Journey from cluster inception to operational excellence</h2>
          </motion.div>

          <div className="relative">
            {/* Horizontal connector (desktop): starts at circle 01 centre, ends at circle 04 centre */}
            <div className="absolute left-[23px] right-[calc(25%-41px)] top-[23px] hidden h-px lg:block" aria-hidden="true">
              <div className="absolute inset-0 bg-[#E5E5E0]" />
              <motion.div {...DRAW_X} className="absolute inset-0 origin-left bg-[#0B162C]" />
            </div>

            <ol className="relative m-0 grid list-none grid-cols-1 gap-10 p-0 lg:grid-cols-4 lg:gap-6">
              {ORIGIN_MILESTONES.map((m, idx) => {
                const Icon = MILESTONE_ICONS[m.stage] ?? Landmark;
                const isOperational = m.stage === 'Active Testing Hub';
                const isLast = idx === ORIGIN_MILESTONES.length - 1;
                return (
                  <li key={m.year} className="relative flex gap-4 lg:flex-col lg:gap-0">
                    {/* Vertical connector (mobile/tablet) */}
                    {!isLast && (
                      <motion.span
                        {...DRAW_Y}
                        aria-hidden="true"
                        className="absolute -bottom-10 left-[22px] top-[46px] w-px origin-top bg-[#0B162C] lg:hidden"
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border-2 bg-white ${
                        isOperational ? 'border-[#D88A45] text-[#8A4F16]' : 'border-[#0B162C] text-[#0B162C]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex-1 lg:mt-5">
                      <span className={`font-mono text-xs font-semibold ${isOperational ? 'text-[#8A4F16]' : 'text-[#52525B]'}`}>
                        {m.year}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-[#0B162C]">{m.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{m.details}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={`bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className={EYEBROW}>Experience world-class testing</p>
              <h2 className={H2}>Book a slot or request a tailored rate quotation</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52525B]">
                Our Pune facility team can configure multi-chamber test sequences to match your
                compliance timeline.
              </p>
              <div className="mt-8">
                <button type="button" onClick={() => onNavigate('contact')} className={BTN_PRIMARY}>
                  <span>Enquire Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <figure className="m-0 lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
                <ResilientImage
                  src={ASSETS.vibrationShaker}
                  alt="The 3.5-Ton shaker in MECF’s Shock and Vibration Lab"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                3.5-Ton shaker, Shock and Vibration Lab
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
