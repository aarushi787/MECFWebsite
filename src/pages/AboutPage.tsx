import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import {
  ASSETS,
  EXECUTIVE_BOARD,
  EXECUTIVE_COMMITTEE,
  OPERATIONS_TEAM,
  MECF_ACRONYM,
} from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

function monogram(name: string) {
  return name.replace(/^(Shri|Ms\.|Mr\.)\s+/, '').charAt(0);
}

export function AboutPage({ onNavigate, onEnquireWithNote }: AboutPageProps) {
  const heroTextRef = useReveal<HTMLDivElement>({ y: 18 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 14, delay: 0.1 });
  const factsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const engagementRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.08 });
  const pillarsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const boardRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.03 });
  const execRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.06 });
  const teamRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.08 });
  const ctaRef = useReveal<HTMLDivElement>({ y: 20 });

  const scrollToFacts = () => {
    document.getElementById('about-facts')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      {/* Section 01: Institutional hero — deep navy, split editorial layout */}
      <section className="relative overflow-hidden bg-[var(--mecf-ink)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div ref={heroTextRef} className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs text-[var(--mecf-cyan)]">About MECF</span>
              <h1
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', lineHeight: 1.08 }}
              >
                Building India&rsquo;s electronics testing infrastructure.
              </h1>
              <p className="max-w-lg text-sm md:text-base text-white/70 leading-relaxed">
                MECF was created by MCCIA as a Section 8 Organization to make high-end electronics
                testing accessible without each company building its own lab. The facility supports
                startups, MSMEs, defence innovators and multinationals with pay-per-use access to
                compliance-grade infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('origin')}
                  className="rounded-lg border border-[var(--mecf-cyan)] bg-[var(--mecf-cyan)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Explore Our Story
                </button>
                <button
                  type="button"
                  onClick={scrollToFacts}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-white/50 transition-colors cursor-pointer"
                >
                  Know More
                </button>
              </div>
            </div>

            <div ref={heroImageRef} className="lg:col-span-7">
              <div className="relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={ASSETS.facilityExterior}
                    alt="MECF Common Facility Centre at MIDC Bhosari, Pune"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  {/* Subtle angled transition from the navy hero text column into the photograph */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[var(--mecf-ink)] to-transparent lg:block"
                    aria-hidden="true"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" aria-hidden="true" />
                </div>
                <p className="mt-2 font-mono text-[11px] text-white/50 italic">
                  MECF Common Facility Centre &mdash; Plot J/P-8, MIDC Bhosari, Telco Road, Pune
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Institutional facts strip */}
      <section id="about-facts" className="bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-10 scroll-mt-[90px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={factsRef} className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_auto] gap-6 md:gap-8 items-center">
            <div data-reveal-item className="flex items-start gap-3">
              <Building2 className="h-5 w-5 shrink-0 text-[var(--mecf-blueprint-active)]" />
              <div>
                <div className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">Legal status</div>
                <div className="text-sm font-semibold text-[var(--mecf-ink)] mt-1">Section 8 Organization</div>
                <div className="text-xs text-[var(--mecf-muted)] mt-0.5">Surplus reinvested into lab upgrades</div>
              </div>
            </div>

            <div className="hidden md:block h-14 w-px bg-[var(--mecf-blueprint-border)]" aria-hidden="true" />

            <div data-reveal-item className="flex items-start gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-[var(--mecf-blueprint-active)]" />
              <div>
                <div className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">Land grant</div>
                <div className="text-sm font-semibold text-[var(--mecf-ink)] mt-1">2,500 sq. m. Industrial Plot</div>
                <div className="text-xs text-[var(--mecf-muted)] mt-0.5">Plot J/P-8, MIDC Bhosari, Telco Road, Pune</div>
              </div>
            </div>

            <div className="hidden md:block h-14 w-px bg-[var(--mecf-blueprint-border)]" aria-hidden="true" />

            <div data-reveal-item className="border border-[var(--mecf-blueprint-border)] bg-white p-1.5 md:ml-auto">
              <div className="relative h-16 w-28 overflow-hidden">
                <ResilientImage
                  src={ASSETS.signboard}
                  alt="MECF facility signboard, MIDC Bhosari, Pune"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Industry & stakeholder engagement */}
      <section className="py-16 md:py-24 bg-white border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Industry &amp; stakeholder engagement</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
                Connecting industry, institutions &amp; innovation.
              </h2>
              <p className="mt-3 text-sm text-[var(--mecf-muted)] leading-relaxed">
                Industry leaders, chamber members and technology partners regularly visit the facility
                to review capabilities and plan testing programmes with the MECF team.
              </p>
            </div>

            <div ref={engagementRef} className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-reveal-item>
                <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                    <ResilientImage
                      src={ASSETS.teamMeet}
                      alt="Welcoming Industry Leaders"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[var(--mecf-ink)]">Welcoming Industry Leaders</h3>
                <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                  Senior executives and engineering heads visiting the Bhosari testing floor.
                </p>
              </div>

              <div data-reveal-item>
                <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                    <ResilientImage
                      src={ASSETS.teamDiscussion}
                      alt="Collaboration in Conversation"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[var(--mecf-ink)]">Collaboration in Conversation</h3>
                <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                  Planning custom multi-chamber testing sequences with MECF &amp; partner engineers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: M-E-C-F vision framework */}
      <section className="py-16 md:py-24 bg-[var(--mecf-blueprint-warm)] border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Strategic vision framework</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
              What MECF stands for.
            </h2>
          </div>

          <div
            ref={pillarsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--mecf-blueprint-border)] border border-[var(--mecf-blueprint-border)]"
          >
            {MECF_ACRONYM.map((item, idx) => (
              <div
                key={item.letter}
                data-reveal-item
                className="bg-white p-7 transition-shadow hover:shadow-[0_2px_16px_rgba(11,22,44,0.08)]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl font-black text-[var(--mecf-cyan)]">
                    {item.letter}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--mecf-muted)]">0{idx + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--mecf-ink)]">{item.title}</h3>
                <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05: Executive Board — all 12 directors */}
      <section className="py-16 md:py-24 bg-white border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Board of directors</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
              Executive Board.
            </h2>
            <p className="mt-2 text-sm text-[var(--mecf-muted)]">Leadership and institutional representation.</p>
          </div>

          <div
            ref={boardRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-px bg-[var(--mecf-blueprint-border)] border border-[var(--mecf-blueprint-border)]"
          >
            {EXECUTIVE_BOARD.map((member, idx) => (
              <div
                key={member.name}
                data-reveal-item
                className="bg-white p-3.5 flex flex-col transition-colors hover:bg-[var(--mecf-blueprint-bg)]"
              >
                <div className="flex items-start justify-between gap-1">
                  <span className="font-mono text-base font-bold text-[var(--mecf-blueprint-border)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--mecf-blueprint-warm)] -mt-1">
                  {member.image ? (
                    <ResilientImage
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-[var(--mecf-ink)]">
                      <span className="font-display text-2xl font-bold text-white">{monogram(member.name)}</span>
                    </div>
                  )}
                </div>
                <h3 className="mt-2.5 font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">{member.name}</h3>
                <p className="mt-1 font-mono text-[10px] font-bold text-[var(--mecf-cyan)] leading-snug">
                  {member.role}
                </p>
                <p className="mt-1.5 pt-1.5 border-t border-[var(--mecf-blueprint-border)] text-[11px] text-[var(--mecf-muted)]">
                  {member.organization}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06: Operational leadership — Executive Committee + Ops & Technical Team, side by side */}
      <section className="py-16 md:py-24 bg-[var(--mecf-blueprint-warm)] border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Operational leadership</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
              Executive Committee &amp; facility team.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Executive Committee table */}
            <div className="lg:col-span-5">
              <h3 className="font-display text-sm font-bold text-[var(--mecf-ink)] mb-3">Executive Committee</h3>
              <div className="overflow-x-auto border border-[var(--mecf-blueprint-border)] bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] text-[11px] font-mono text-[var(--mecf-muted)]">
                      <th className="py-3 px-4 w-14">No.</th>
                      <th className="py-3 px-4">Name</th>
                      <th className="py-3 px-4">Designation</th>
                      <th className="py-3 px-4">Organization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--mecf-blueprint-border)]">
                    {EXECUTIVE_COMMITTEE.map((row) => (
                      <tr key={row.sr} className="hover:bg-[var(--mecf-blueprint-hover)] transition-colors">
                        <td className="py-3.5 px-4 font-mono text-xs font-bold text-[var(--mecf-cyan)]">
                          {String(row.sr).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-4 font-display text-sm font-bold text-[var(--mecf-ink)]">{row.name}</td>
                        <td className="py-3.5 px-4 text-xs font-mono text-[var(--mecf-muted)]">{row.role}</td>
                        <td className="py-3.5 px-4 text-xs text-[var(--mecf-ink)]">{row.organization}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Operations & Technical Team */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-sm font-bold text-[var(--mecf-ink)] mb-3">Our Operations &amp; Technical Team</h3>
              <div ref={execRef} className="flex flex-col gap-3">
                {OPERATIONS_TEAM.map((contact) => (
                  <div
                    key={contact.name}
                    data-reveal-item
                    className="flex flex-wrap items-center gap-4 border border-[var(--mecf-blueprint-border)] bg-white px-5 py-4 transition-colors hover:border-[var(--mecf-cyan)]"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden">
                      {contact.image ? (
                        <ResilientImage src={contact.image} alt={contact.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-[var(--mecf-ink)]">
                          <span className="font-display text-base font-bold text-white">{contact.initial}</span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-display text-sm font-bold text-[var(--mecf-ink)]">{contact.name}</h4>
                      <span className="block font-mono text-[11px] text-[var(--mecf-cyan)] font-semibold">
                        {contact.role}
                      </span>
                      <p className="mt-0.5 text-[11px] text-[var(--mecf-muted)] leading-relaxed">{contact.department}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <a
                        href={`mailto:${contact.email}`}
                        aria-label={`Email ${contact.name}`}
                        className="flex h-8 w-8 items-center justify-center border border-[var(--mecf-blueprint-border)] text-[var(--mecf-blueprint-active)] hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-cyan)] transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                        aria-label={`Call ${contact.name}`}
                        className="flex h-8 w-8 items-center justify-center border border-[var(--mecf-blueprint-border)] text-[var(--mecf-blueprint-active)] hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-cyan)] transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 07: Closing facility visit CTA */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-[var(--mecf-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={ctaRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs text-white/60">Book a facility visit</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">
                Ready to test at MECF Pune?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/70 leading-relaxed">
                Connect with our team to explore our engineering infrastructure, testing facilities
                and technical support.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onEnquireWithNote('About MECF — general facility enquiry')}
                  className="rounded-lg border border-[var(--mecf-cyan)] bg-[var(--mecf-cyan)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Enquire Us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="rounded-lg border border-white/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-white hover:border-white transition-colors cursor-pointer"
                >
                  View Testing Verticals
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden opacity-90">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="Inside the MECF 10m Semi-Anechoic EMI/EMC Chamber"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--mecf-ink)] via-transparent to-transparent" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
