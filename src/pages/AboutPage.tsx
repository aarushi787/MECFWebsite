import { Mail, Phone } from 'lucide-react';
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
  const pillarsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const boardRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.03 });
  const teamRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.08 });
  const ctaRef = useReveal<HTMLDivElement>({ y: 20 });

  return (
    <div className="pb-16">
      {/* Section 01: Institutional hero & mandate */}
      <section className="blueprint-grid bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h1
                className="font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
              >
                Building India&rsquo;s electronics testing infrastructure.
              </h1>
              <p className="max-w-2xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
                MECF was created by MCCIA as a Section 8 Organization to make high-end electronics
                testing accessible without each company building its own lab. The facility supports
                startups, MSMEs, defense innovators and multinationals with pay-per-use access to
                compliance-grade infrastructure.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--mecf-blueprint-border)] border border-[var(--mecf-blueprint-border)] max-w-2xl">
                <div className="bg-white p-5">
                  <div className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">Legal status</div>
                  <div className="text-sm font-semibold text-[var(--mecf-ink)] mt-1">Section 8 Organization</div>
                  <div className="text-xs text-[var(--mecf-muted)] mt-0.5">Surplus reinvested into lab upgrades</div>
                </div>
                <div className="bg-white p-5">
                  <div className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">Land grant</div>
                  <div className="text-sm font-semibold text-[var(--mecf-ink)] mt-1">2,500 sq. m. Industrial Plot</div>
                  <div className="text-xs text-[var(--mecf-muted)] mt-0.5">Plot J/P-8, MIDC Bhosari, Telco Road, Pune</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src={ASSETS.facilityExterior}
                    alt="MECF Common Facility Centre at MIDC Bhosari, Pune"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="mt-2 font-mono text-[11px] text-[var(--mecf-muted)] italic">
                Facility / MECF Common Facility Centre &mdash; Plot J/P-8, MIDC Bhosari, Telco Road, Pune
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Industry & stakeholder engagement */}
      <section className="py-16 md:py-24 bg-white border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Industry &amp; stakeholder engagement</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
              Connecting industry, institutions &amp; innovation.
            </h2>
            <p className="mt-2 text-sm text-[var(--mecf-muted)]">
              Industry leaders, chamber members and technology partners regularly visit the facility
              to review capabilities and plan testing programmes with the MECF team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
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

            <div className="lg:col-span-5">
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
      </section>

      {/* Section 03: M-E-C-F vision framework */}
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
              <div key={item.letter} data-reveal-item className="bg-white p-7">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-5xl font-black text-[var(--mecf-blueprint-active)]/15">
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

      {/* Section 04: Executive Board */}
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
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-px bg-[var(--mecf-blueprint-border)] border border-[var(--mecf-blueprint-border)]"
          >
            {EXECUTIVE_BOARD.map((member, idx) => (
              <div
                key={member.name}
                data-reveal-item
                className="bg-white p-3.5 flex flex-col"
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
                <p className="mt-1 font-mono text-[10px] font-bold text-[var(--mecf-blueprint-active)] leading-snug">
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

      {/* Section 05: Executive Committee */}
      <section className="py-16 md:py-24 bg-[var(--mecf-blueprint-warm)] border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-8">
            <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Operational leadership</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
              Executive Committee.
            </h2>
          </div>

          <div className="overflow-x-auto border border-[var(--mecf-blueprint-border)] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-warm)] text-xs font-mono text-[var(--mecf-muted)]">
                  <th className="py-4 px-6 w-16">No.</th>
                  <th className="py-4 px-6">Name</th>
                  <th className="py-4 px-6">Designation</th>
                  <th className="py-4 px-6">Organization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--mecf-blueprint-border)]">
                {EXECUTIVE_COMMITTEE.map((row) => (
                  <tr key={row.sr} className="hover:bg-[var(--mecf-blueprint-hover)] transition-colors">
                    <td className="py-4 px-6 font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">
                      {String(row.sr).padStart(2, '0')}
                    </td>
                    <td className="py-4 px-6 font-display font-bold text-[var(--mecf-ink)]">{row.name}</td>
                    <td className="py-4 px-6 text-xs font-mono text-[var(--mecf-muted)]">{row.role}</td>
                    <td className="py-4 px-6 text-sm text-[var(--mecf-ink)]">{row.organization}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 06: Operations & Technical Team */}
      <section className="py-16 md:py-24 bg-white border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Facility staff</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
              Our Operations &amp; Technical Team.
            </h2>
          </div>

          <div ref={teamRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OPERATIONS_TEAM.map((contact) => (
              <div
                key={contact.name}
                data-reveal-item
                className="border border-[var(--mecf-blueprint-border)] bg-white p-7 flex flex-col justify-between hover:border-[var(--mecf-blueprint-active)] transition-colors"
              >
                <div>
                  <div className="relative h-14 w-14 overflow-hidden mb-5">
                    {contact.image ? (
                      <ResilientImage src={contact.image} alt={contact.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-[var(--mecf-ink)]">
                        <span className="font-display text-lg font-bold text-white">{contact.initial}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--mecf-ink)]">{contact.name}</h3>
                  <span className="block font-mono text-xs text-[var(--mecf-blueprint-active)] font-semibold mt-1">
                    {contact.role}
                  </span>
                  <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{contact.department}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--mecf-blueprint-border)] space-y-3">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2.5 text-xs text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] font-mono break-all"
                  >
                    <Mail className="h-4 w-4 text-[var(--mecf-blueprint-active)] shrink-0" />
                    {contact.email}
                  </a>
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center gap-2.5 text-xs text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] font-mono font-bold"
                  >
                    <Phone className="h-4 w-4 text-[var(--mecf-blueprint-active)] shrink-0" />
                    {contact.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07: Closing facility visit CTA */}
      <section className="py-16 md:py-20 bg-[var(--mecf-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div
            ref={ctaRef}
            className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <span className="font-mono text-xs text-white/60">Book a facility visit</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">
                Ready to test at MECF Pune?
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Connect with our team to explore our engineering infrastructure, testing facilities
                and technical support.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onEnquireWithNote('About MECF — general facility enquiry')}
                className="rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:brightness-95 transition-[filter] cursor-pointer"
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
        </div>
      </section>
    </div>
  );
}
