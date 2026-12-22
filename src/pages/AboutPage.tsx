import { motion } from 'framer-motion';
import { ASSETS, MECF_ACRONYM } from '../data/konkData';
import { OriginStory } from '../components/about/OriginStory';
import { GovernanceLedger } from '../components/about/GovernanceLedger';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';
import { DURATION, EASE, VIEWPORT } from '../motion/tokens';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote?: (note: string) => void;
}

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

const PILLARS: readonly { title: string; body: string }[] = [
  {
    title: 'Governance',
    body: 'A Section 8 non-profit created by MCCIA, with its surplus reinvested into lab upgrades under the MeitY EMC Scheme.',
  },
  {
    title: 'Infrastructure',
    body: 'Four floors at MIDC Bhosari: design simulation, SMT prototyping, environmental and vibration testing and a 10 m semi-anechoic EMI/EMC chamber.',
  },
  {
    title: 'Open access',
    body: 'Pay-per-use and open to every industry, MSME, startup and institution, with no membership required.',
  },
];

export function AboutPage(_props: AboutPageProps) {
  return (
    <div>
      <PageHero
        eyebrow="About MECF"
        title="Building India’s electronics testing infrastructure."
        subtext="Created by MCCIA as a Section 8 Organisation, MECF gives startups, MSMEs, defence innovators and multinationals pay-per-use access to compliance-grade testing."
        isCoolGraded
        image={{
          src: ASSETS.facilityExterior,
          alt: 'MECF Common Facility Centre at MIDC Bhosari, Pune',
          caption: 'MECF Common Facility Centre, Plot J/P-8, MIDC Bhosari, Telco Road, Pune',
        }}
      />

      {/* Governance, infrastructure, open access */}
      <section aria-label="MECF in three parts" className="border-b border-[var(--border-hairline)] bg-white py-14 lg:py-16">
        <div className="page-container">
        <ul className="m-0 grid list-none grid-cols-1 divide-y divide-[var(--border-hairline)] p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar) => (
            <li key={pillar.title} className="py-6 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
              <h2 className="m-0 font-mono text-xs uppercase tracking-[0.14em] text-[var(--brand-green)]">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{pillar.body}</p>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* Institutional facts */}
      <section id="about-facts" className={`scroll-mt-[90px] border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.dl {...REVEAL} className="m-0 flex flex-col gap-10 md:flex-row md:divide-x md:divide-[var(--border-hairline)]">
            <div className="md:flex-1 md:pr-10">
              <dt className={EYEBROW}>Legal status</dt>
              <dd className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">Section 8 Organisation</dd>
              <dd className="mt-1 text-sm text-[var(--ink-muted)]">Surplus reinvested into lab upgrades.</dd>
            </div>
            <div className="md:flex-1 md:pl-10">
              <dt className={EYEBROW}>Land grant</dt>
              <dd className="mt-3 text-xl font-semibold text-[var(--ink-primary)]">2,500&nbsp;sq.&nbsp;m. industrial plot</dd>
              <dd className="mt-1 text-sm text-[var(--ink-muted)]">Plot J/P-8, MIDC Bhosari, Telco Road, Pune.</dd>
            </div>
          </motion.dl>
        </div>
      </section>

      {/* Stakeholder engagement */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="flex flex-col gap-12">
            <motion.div {...REVEAL} className="max-w-3xl">
              <p className={EYEBROW}>Industry &amp; stakeholder engagement</p>
              <h2 className={H2}>Connecting industry, institutions &amp; innovation.</h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
                Industry leaders, chamber members and technology partners regularly visit the facility
                to review capabilities and plan testing programmes with the MECF team.
              </p>
            </motion.div>

            <div className="flex flex-col gap-8 sm:flex-row">
              {[
                {
                  src: ASSETS.teamMeet,
                  title: 'Welcoming Industry Leaders',
                  text: 'Senior executives and engineering heads visiting the Bhosari testing floor.',
                },
                {
                  src: ASSETS.teamDiscussion,
                  title: 'Collaboration in Conversation',
                  text: 'Planning custom multi-chamber testing sequences with MECF & partner engineers.',
                },
              ].map((item) => (
                <motion.figure key={item.title} {...REVEAL} className="m-0 sm:flex-1">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
                    <ResilientImage src={item.src} alt={item.title} className="h-full w-full object-cover object-center" />
                  </div>
                  <figcaption className="mt-4">
                    <h3 className="text-base font-semibold text-[var(--ink-primary)]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">{item.text}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OriginStory />

      {/* Guiding principles */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="max-w-3xl">
            <p className={EYEBROW}>MECF · MCCIA Electronic Cluster Foundation</p>
            <h2 className={H2}>Our guiding principles.</h2>
          </motion.div>
          <ol className="m-0 mt-12 flex list-none flex-col border-b border-[var(--border-hairline)] p-0">
            {MECF_ACRONYM.map((item, idx) => (
              <motion.li key={item.letter} {...REVEAL} className="flex flex-col gap-3 border-t border-[var(--border-hairline)] py-6 md:flex-row md:items-baseline md:gap-10">
                <div className="flex items-baseline gap-4 md:w-1/4">
                  <span className="font-mono text-xs text-[var(--ink-faint)]">0{idx + 1}</span>
                  <span className="text-5xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">{item.letter}</span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--ink-primary)] md:w-1/4">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] md:flex-1">{item.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <GovernanceLedger />
    </div>
  );
}
