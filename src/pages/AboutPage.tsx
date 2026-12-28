import { ArrowRight } from 'lucide-react';
import { ASSETS, MECF_ACRONYM } from '../data/konkData';
import { OriginStory } from '../components/about/OriginStory';
import { GovernanceLedger } from '../components/about/GovernanceLedger';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote?: (note: string) => void;
}

const FACILITY_VISIT_NOTE = 'Enquiry about a facility visit to MECF, Bhosari, Pune.';
const SECTION = 'py-20 lg:py-28';
const CONTAINER = 'page-container';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const H2 = 'mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] text-balance md:text-4xl';

const PILLARS: readonly { title: string; body: string }[] = [
  {
    title: 'Governance',
    body: 'Created by MCCIA as a Section 8 non-profit: an Indian non-profit company that reinvests all of its surplus into lab upgrades. Supported under the Ministry of Electronics and Information Technology (MeitY) Electronics Manufacturing Cluster (EMC) Scheme.',
  },
  {
    title: 'Infrastructure',
    body: 'Four floors on a 2,500 sq. m. industrial plot in the Maharashtra Industrial Development Corporation (MIDC) estate at Bhosari: design simulation, surface-mount technology (SMT) prototyping, environmental and vibration testing, and a 10 m semi-anechoic chamber for electromagnetic interference and compatibility (EMI/EMC) testing.',
  },
  {
    title: 'Open access',
    body: 'Pay-per-use and open to every industry, micro, small and medium enterprise (MSME), startup and institution, with no membership required.',
  },
];

export function AboutPage({ onNavigate, onEnquireWithNote }: AboutPageProps) {
  return (
    <div>
      <PageHero
        eyebrow="About MECF"
        title="Building India’s electronics testing infrastructure."
        subtext="The MCCIA Electronic Cluster Foundation (MECF) was created by the Mahratta Chamber of Commerce, Industries and Agriculture (MCCIA) as a Section 8 non-profit. It gives startups, small and medium businesses, defence innovators and multinationals pay-per-use access to compliance-grade testing."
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

      {/* Facility visits */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="flex flex-col gap-12">
            <div className="max-w-3xl">
              <p className={EYEBROW}>Facility visits</p>
              <h2 className={H2}>Facility visits and test planning.</h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
                Industry leaders, chamber members and technology partners regularly visit the facility
                to review capabilities and plan testing programmes with the MECF team.
              </p>
            </div>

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
          <div className="max-w-3xl">
            <p className={EYEBROW}>MECF · MCCIA Electronic Cluster Foundation</p>
            <h2 className={H2}>Our guiding principles.</h2>
          </div>
          <ol className="m-0 mt-12 flex list-none flex-col border-b border-[var(--border-hairline)] p-0">
            {MECF_ACRONYM.map((item, idx) => (
              <li key={item.letter} className="flex flex-col gap-3 border-t border-[var(--border-hairline)] py-6 md:flex-row md:items-baseline md:gap-10">
                <div className="flex items-baseline gap-4 md:w-1/4">
                  <span className="font-mono text-xs text-[var(--ink-faint)]">0{idx + 1}</span>
                  <span className="text-5xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">{item.letter}</span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--ink-primary)] md:w-1/4">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] md:flex-1">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <GovernanceLedger />

      <section aria-labelledby="about-next-heading" className={`bg-[var(--canvas)] ${SECTION}`}>
        <div className={`${CONTAINER} flex flex-col gap-8 md:flex-row md:items-center md:justify-between`}>
          <div className="max-w-2xl">
            <p className={EYEBROW}>Next steps</p>
            <h2 id="about-next-heading" className={H2}>
              See what MECF can test, or plan a visit.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
              Review the testing capabilities on each floor, or send the lab desk a note about visiting the facility.
            </p>
          </div>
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
