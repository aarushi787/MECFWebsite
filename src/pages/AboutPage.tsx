import { ArrowRight, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  ASSETS,
  EXECUTIVE_BOARD,
  EXECUTIVE_COMMITTEE,
  OPERATIONS_TEAM,
  MECF_ACRONYM,
} from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';
import { DURATION, EASE, VIEWPORT } from '../motion/tokens';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.base, ease: EASE },
} as const;

const SECTION = 'py-20 lg:py-28';
const CONTAINER = 'mx-auto max-w-7xl px-5 sm:px-10';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]';
const H2 = 'mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] text-balance md:text-4xl';
const BTN_PRIMARY =
  'inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110';
const BTN_QUIET =
  'inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E5E0] bg-white px-6 py-3 text-sm font-semibold text-[#0B162C] transition-colors hover:bg-[#FAFAF9]';

function monogram(name: string) {
  return name.replace(/^(Shri|Ms\.|Mr\.)\s+/, '').charAt(0);
}

export function AboutPage({ onNavigate, onEnquireWithNote }: AboutPageProps) {
  const scrollToFacts = () => {
    document.getElementById('about-facts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <PageHero
        eyebrow="About MECF"
        title="Building India’s electronics testing infrastructure."
        subtext="Created by MCCIA as a Section 8 Organisation, MECF gives startups, MSMEs, defence innovators and multinationals pay-per-use access to compliance-grade testing."
        actions={
          <>
            <button type="button" onClick={() => onNavigate('origin')} className={BTN_PRIMARY}>
              <span>Explore our story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={scrollToFacts} className={BTN_QUIET}>
              Know more
            </button>
          </>
        }
        image={{
          src: ASSETS.facilityExterior,
          alt: 'MECF Common Facility Centre at MIDC Bhosari, Pune',
          caption: 'MECF Common Facility Centre, Plot J/P-8, MIDC Bhosari, Telco Road, Pune',
        }}
      />

      {/* Institutional facts */}
      <section id="about-facts" className={`scroll-mt-[90px] border-b border-[#E5E5E0] bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.dl {...REVEAL} className="grid grid-cols-1 gap-10 md:grid-cols-2 md:divide-x md:divide-[#E5E5E0]">
            <div className="md:pr-10">
              <dt className={EYEBROW}>Legal status</dt>
              <dd className="mt-3 text-xl font-semibold text-[#0B162C]">Section 8 Organisation</dd>
              <dd className="mt-1 text-sm text-[#52525B]">Surplus reinvested into lab upgrades.</dd>
            </div>
            <div className="md:pl-10">
              <dt className={EYEBROW}>Land grant</dt>
              <dd className="mt-3 text-xl font-semibold text-[#0B162C]">2,500&nbsp;sq.&nbsp;m. industrial plot</dd>
              <dd className="mt-1 text-sm text-[#52525B]">Plot J/P-8, MIDC Bhosari, Telco Road, Pune.</dd>
            </div>
          </motion.dl>
        </div>
      </section>

      {/* Stakeholder engagement */}
      <section className={`border-b border-[#E5E5E0] bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <motion.div {...REVEAL} className="lg:col-span-4">
              <p className={EYEBROW}>Industry &amp; stakeholder engagement</p>
              <h2 className={H2}>Connecting industry, institutions &amp; innovation.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B]">
                Industry leaders, chamber members and technology partners regularly visit the facility
                to review capabilities and plan testing programmes with the MECF team.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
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
                <motion.figure key={item.title} {...REVEAL} className="m-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
                    <ResilientImage src={item.src} alt={item.title} className="h-full w-full object-cover object-center" />
                  </div>
                  <figcaption className="mt-4">
                    <h3 className="text-base font-semibold text-[#0B162C]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#52525B]">{item.text}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guiding principles */}
      <section className={`border-b border-[#E5E5E0] bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="max-w-3xl">
            <p className={EYEBROW}>MECF · MCCIA Electronic Cluster Foundation</p>
            <h2 className={H2}>Our guiding principles.</h2>
          </motion.div>
          <ol className="mt-12 grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-4">
            {MECF_ACRONYM.map((item, idx) => (
              <motion.li key={item.letter} {...REVEAL} className="border-t border-[#E5E5E0] py-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-5xl font-semibold tracking-[-0.025em] text-[#0B162C]">{item.letter}</span>
                  <span className="font-mono text-xs text-[#71717A]">0{idx + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#0B162C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{item.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Executive Board */}
      <section className={`border-b border-[#E5E5E0] bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="max-w-3xl">
            <p className={EYEBROW}>Board of directors</p>
            <h2 className={H2}>Executive Board.</h2>
            <p className="mt-3 text-base text-[#52525B]">Leadership and institutional representation.</p>
          </motion.div>

          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {EXECUTIVE_BOARD.map((member) => (
              <motion.li key={member.name} {...REVEAL}>
                <div className="aspect-square w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
                  {member.image ? (
                    <ResilientImage
                      src={member.image}
                      alt={member.name}
                      className={`h-full w-full object-cover object-top ${member.hasWhiteMatte ? 'mix-blend-multiply' : ''}`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F4F4F1]">
                      <span className="text-3xl font-semibold text-[#52525B]">{monogram(member.name)}</span>
                    </div>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-semibold leading-snug text-[#0B162C]">{member.name}</h3>
                <p className="mt-1 text-xs font-medium text-[#8A4F16]">{member.role}</p>
                <p className="mt-1 text-xs leading-snug text-[#52525B]">{member.organization}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Operational leadership */}
      <section className={`border-b border-[#E5E5E0] bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="max-w-3xl">
            <p className={EYEBROW}>Operational leadership</p>
            <h2 className={H2}>Executive Committee &amp; facility team.</h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <motion.div {...REVEAL} className="lg:col-span-5">
              <h3 className="text-sm font-semibold text-[#0B162C]">Executive Committee</h3>
              <ul className="mt-4 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
                {EXECUTIVE_COMMITTEE.map((row) => (
                  <li key={row.sr} className="grid grid-cols-[2rem_1fr] gap-x-3 py-4">
                    <span className="font-mono text-xs text-[#71717A] tabular-nums">{String(row.sr).padStart(2, '0')}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B162C]">{row.name}</p>
                      <p className="mt-0.5 text-xs text-[#8A4F16]">{row.role}</p>
                      <p className="mt-0.5 text-xs text-[#52525B]">{row.organization}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...REVEAL} className="lg:col-span-7">
              <h3 className="text-sm font-semibold text-[#0B162C]">Our Operations &amp; Technical Team</h3>
              <ul className="mt-4 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
                {OPERATIONS_TEAM.map((contact) => (
                  <li key={contact.name} className="flex flex-wrap items-center gap-4 py-4">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-[#E5E5E0] bg-white">
                      {contact.image ? (
                        <ResilientImage src={contact.image} alt={contact.name} className="h-full w-full object-cover object-top" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#F4F4F1]">
                          <span className="text-base font-semibold text-[#52525B]">{contact.initial}</span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-[#0B162C]">{contact.name}</h4>
                      <p className="text-xs font-medium text-[#8A4F16]">{contact.role}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#52525B]">{contact.department}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={`mailto:${contact.email}`}
                        aria-label={`Email ${contact.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E5E0] bg-white text-[#52525B] transition-colors hover:text-[#0B162C]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                        aria-label={`Call ${contact.name}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E5E0] bg-white text-[#52525B] transition-colors hover:text-[#0B162C]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={`bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className={EYEBROW}>Book a facility visit</p>
              <h2 className={H2}>Ready to test at MECF Pune?</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#52525B]">
                Connect with our team to explore our engineering infrastructure, testing facilities
                and technical support.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onEnquireWithNote('About MECF — general facility enquiry')}
                  className={BTN_PRIMARY}
                >
                  <span>Enquire Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => onNavigate('services')} className={BTN_QUIET}>
                  View testing verticals
                </button>
              </div>
            </div>
            <figure className="m-0 lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="Inside the MECF 10 m Semi-Anechoic EMI/EMC Chamber"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                10&nbsp;m Semi-Anechoic EMI/EMC Chamber
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
