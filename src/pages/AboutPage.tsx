import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, DoorOpen, Landmark, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ASSETS, MECF_ACRONYM } from '../data/konkData';
import { OriginStory } from '../components/about/OriginStory';
import { GovernanceLedger } from '../components/about/GovernanceLedger';
import { ResilientImage } from '../components/ResilientImage';
import { EditorialHero } from '../components/EditorialHero';
import { EASE } from '../motion/tokens';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote?: (note: string) => void;
}

const FACILITY_VISIT_NOTE = 'Enquiry about a facility visit to MECF, Bhosari, Pune.';
const SECTION = 'section-y';
const CONTAINER = 'page-container';
const LETTER_STEP_S = 0.12;

const PILLARS: readonly { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Landmark,
    title: 'Governance',
    body: 'Created by MCCIA as a non-profit company that reinvests all of its surplus into lab upgrades. Supported under the Ministry of Electronics and Information Technology (MeitY) Electronics Manufacturing Cluster (EMC) Scheme.',
  },
  {
    icon: Building2,
    title: 'Infrastructure',
    body: 'Four floors on a 2,500 sq. m. industrial plot in the Maharashtra Industrial Development Corporation (MIDC) estate at Bhosari: design simulation, surface-mount technology (SMT) prototyping, environmental and vibration testing, and a 10 m semi-anechoic chamber for electromagnetic interference and compatibility (EMI/EMC) testing.',
  },
  {
    icon: DoorOpen,
    title: 'Open access',
    body: 'Pay-per-use and open to every industry, micro, small and medium enterprise (MSME), startup and institution, with no membership required.',
  },
];

export function AboutPage({ onNavigate, onEnquireWithNote }: AboutPageProps) {
  const reduceMotion = useReducedMotion();
  return (
    <div>
      <EditorialHero
        eyebrow="About MECF · Non-Profit"
        title="Building India’s electronics testing infrastructure."
        subtext="The MCCIA Electronic Cluster Foundation (MECF) was created by the Mahratta Chamber of Commerce, Industries and Agriculture (MCCIA) as a non-profit. It gives startups, small and medium businesses, defence innovators and multinationals pay-per-use access to compliance-grade testing."
        image={{ src: ASSETS.facilityExterior, alt: 'MECF Common Facility Centre at MIDC Bhosari, Pune', positionClass: 'object-[35%_50%]' }}
      />

      {/* Governance, infrastructure, open access */}
      <section aria-label="MECF in three parts" className="border-b border-[var(--border-hairline)] bg-[var(--canvas)] section-y">
        <div className="page-container">
        <ul className="m-0 grid list-none grid-cols-1 divide-y divide-[var(--border-hairline)] p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map(({ icon: Icon, ...pillar }) => (
            <li key={pillar.title} className="py-6 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
              <Icon aria-hidden="true" strokeWidth={1.25} className="h-5 w-5 text-[var(--brand-green)]" />
              <h2 className="m-0 mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--brand-green)]">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{pillar.body}</p>
            </li>
          ))}
        </ul>
        </div>
      </section>

      {/* Facility visits */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="flex flex-col gap-12">
            <SectionHeading
              eyebrow="Facility visits"
              title="Facility visits and test planning."
              intro="Industry leaders, chamber members and technology partners regularly visit the facility to review capabilities and plan testing programmes with the MECF team."
            />

            <div className="flex flex-col gap-8 sm:flex-row">
              {[
                {
                  src: ASSETS.teamMeet,
                  title: 'Industry leaders on the testing floor',
                  text: 'Senior executives and engineering heads visiting the Bhosari testing floor.',
                },
                {
                  src: ASSETS.teamDiscussion,
                  title: 'Test planning with MECF engineers',
                  text: 'Planning custom multi-chamber testing sequences with MECF and partner engineers.',
                },
              ].map((item) => (
                <figure key={item.title} className="m-0 sm:flex-1">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
                    <ResilientImage src={item.src} alt={item.title} className="h-full w-full object-cover object-center" />
                  </div>
                  <figcaption className="mt-4">
                    <h3 className="text-base font-semibold text-[var(--ink-primary)]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">{item.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OriginStory />

      {/* Guiding principles */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={CONTAINER}>
          <SectionHeading eyebrow="What MECF stands for" title="Our guiding principles." />
          <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-y-8 p-0 md:grid-cols-4 md:gap-x-8">
            {MECF_ACRONYM.map((item, idx) => (
              <motion.li
                key={item.letter}
                className="group flex gap-5 md:flex-col md:gap-0"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: EASE, delay: idx * LETTER_STEP_S }}
              >
                <span aria-hidden="true" className="w-14 flex-none text-6xl font-black leading-none text-[var(--ink-primary)] transition-colors duration-200 group-hover:text-[var(--brand-green)] md:w-auto md:border-b md:border-[var(--border-hairline)] md:pb-5 md:text-8xl">
                  {item.letter}
                </span>
                <div className="md:pt-5">
                  <h3 className="text-lg font-semibold text-[var(--ink-primary)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{item.desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <GovernanceLedger />

      <section aria-labelledby="about-next-heading" className={`bg-[var(--canvas)] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-8 md:flex-row md:items-center md:justify-between`}>
          <SectionHeading
            className="max-w-2xl"
            id="about-next-heading"
            eyebrow="Next steps"
            title="See what MECF can test, or plan a visit."
            intro="Review the testing capabilities on each floor, or send the lab desk a note about visiting the facility."
          />
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <button type="button" onClick={() => onNavigate('services')} className="btn-primary">
              Explore testing capabilities <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {onEnquireWithNote && (
              <button
                type="button"
                onClick={() => onEnquireWithNote(FACILITY_VISIT_NOTE)}
                className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
              >
                Enquire about a facility visit
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
