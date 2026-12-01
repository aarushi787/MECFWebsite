import { Building2, Target, Eye, Shield, Users, CheckCircle, ArrowRight, Phone, Mail, Award, Check, ChevronRight } from 'lucide-react';
import {
  ASSETS,
  EXECUTIVE_BOARD,
  EXECUTIVE_COMMITTEE,
  OPERATIONS_TEAM,
  MECF_ACRONYM,
} from '../data/konkData';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="pb-16">
      {/* Section 1: Hero Banner with Breadcrumbs */}
      <section className="bg-[#F6F4F0] pt-12 pb-14 border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-[#64748B] mb-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#2F9C78] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#4EAE87] font-medium">About MECF</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#263241] max-w-3xl leading-tight">
            About MECF <span className="text-[#2F9C78]">&amp; Governance</span>
          </h1>
          <p className="text-base sm:text-lg text-[#667085] mt-4 max-w-2xl leading-relaxed">
            Incorporated as a Section 8 Organization by MCCIA to provide common, high-end electronics testing infrastructure for India&rsquo;s engineering industry.
          </p>
        </div>
      </section>

      {/* Section 2: Shared testing infrastructure */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
                Our Institutional Mandate
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263241] leading-tight">
                Shared testing infrastructure for India&rsquo;s electronics ecosystem.
              </h2>
              <p className="text-base text-[#667085] leading-relaxed">
                MECF was created by MCCIA as a Section 8 Organization to make high-end electronics testing accessible without each company building its own lab.
              </p>
              <p className="text-base text-[#667085] leading-relaxed">
                The facility supports startups, MSMEs, defense innovators, and multinationals with pay-per-use access to compliance-grade infrastructure.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-[#FBFAF8] border border-[#E7E2D9]">
                  <div className="text-xs font-bold text-[#2F4054] uppercase">Legal Status</div>
                  <div className="text-sm font-semibold text-[#263241] mt-1">Section 8 Organization</div>
                  <div className="text-xs text-[#667085] mt-0.5">Surplus reinvested into lab upgrades</div>
                </div>
                <div className="p-5 rounded-xl bg-[#FBFAF8] border border-[#E7E2D9]">
                  <div className="text-xs font-bold text-[#2F4054] uppercase">Land Grant</div>
                  <div className="text-sm font-semibold text-[#263241] mt-1">2,500 sq. m. Industrial Plot</div>
                  <div className="text-xs text-[#667085] mt-0.5">Provided by MCCIA at MIDC Bhosari</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-[#E7E2D9] aspect-[4/3] relative group">
                <img
                  src="/assets/images/facility/mecf-building-exterior.jpg"
                  alt="MECF Pune Facility at MIDC Bhosari"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white pointer-events-none">
                  <p className="font-semibold text-sm">MECF Common Facility Centre</p>
                  <p className="text-xs text-white/80">Plot J/P-8, MIDC Bhosari, Telco Road, Pune</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Built with the people who use it */}
      <section className="py-16 sm:py-20 bg-[#F6F4F0] border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
              Industry &amp; Stakeholder Engagement
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#263241] mt-2">
              Built with the people who use it.
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Industry leaders, chamber members, and technology partners regularly visit the facility to review capabilities and plan testing programmes with the MECF team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden border border-[#E7E2D9] bg-white shadow-xs group">
              <div className="aspect-[16/10] overflow-hidden bg-[#F8F7F4]">
                <img
                  src={ASSETS.teamMeet}
                  alt="Welcoming Industry Leaders"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">Industrial Engagement</span>
                <h3 className="font-display text-lg font-bold text-[#263241] mt-1">Welcoming Industry Leaders</h3>
                <p className="mt-1 text-xs text-[#667085]">Senior executives and engineering heads visiting the Bhosari testing floor.</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#E7E2D9] bg-white shadow-xs group">
              <div className="aspect-[16/10] overflow-hidden bg-[#F8F7F4]">
                <img
                  src={ASSETS.teamDiscussion}
                  alt="Collaboration in Conversation"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">Technical Alignment</span>
                <h3 className="font-display text-lg font-bold text-[#263241] mt-1">Collaboration in Conversation</h3>
                <p className="mt-1 text-xs text-[#667085]">Planning custom multi-chamber testing sequences with MECF &amp; partner engineers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: What MECF Stands For */}
      <section className="py-16 sm:py-20 bg-[#FBFAF8] border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
              Strategic Vision Framework
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#263241] mt-2">
              What MECF Stands For
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Our name defines our core promise to the Indian electronics manufacturing ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MECF_ACRONYM.map((item) => (
              <div
                key={item.letter}
                className="rounded-2xl border border-[#E7E2D9] bg-white p-7 transition-all hover:border-[#2F9C78] hover:shadow-md"
              >
                <span className="font-display text-5xl font-black text-[#2F9C78]/25 block">
                  {item.letter}
                </span>
                <h3 className="font-display text-lg font-bold text-[#263241] mt-3">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Executive Board of MECF */}
      <section className="py-16 sm:py-20 bg-[#F6F4F0] border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
              Board of Directors
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#263241] mt-2">
              Executive Board of MECF
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Composed of esteemed industry leaders, chamber executives, and government representatives guiding the cluster foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {EXECUTIVE_BOARD.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-[#E7E2D9] bg-white p-5 hover:border-[#2F9C78] transition-colors flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="h-44 w-full mb-4 overflow-hidden rounded-lg bg-[#F8F7F4] flex items-center justify-center">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-full bg-[#2F9C78]/10 text-[#2F9C78] flex items-center justify-center font-display font-bold text-xl">
                        {member.name.replace(/^(Shri|Ms\.)\s+/, '').charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2F9C78]">
                    {member.role}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#263241] mt-1">
                    {member.name}
                  </h3>
                </div>
                <p className="text-xs text-[#667085] mt-2 pt-2 border-t border-[#E7E2D9]">{member.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Executive Committee */}
      <section className="py-16 bg-white border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
              Operational Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#263241] mt-2">
              Executive Committee
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Overseeing day-to-day facility execution, technical partnerships, and infrastructure expansions.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E7E2D9] bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E7E2D9] bg-[#F6F4F0] text-xs font-mono uppercase tracking-wider text-[#667085]">
                  <th className="py-4 px-6 w-16">Sr.</th>
                  <th className="py-4 px-6">Committee Member Name</th>
                  <th className="py-4 px-6">Role on Committee</th>
                  <th className="py-4 px-6">Organization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E2D9]">
                {EXECUTIVE_COMMITTEE.map((row) => (
                  <tr key={row.sr} className="hover:bg-[#F6F4F0]/60 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs text-[#2F9C78] font-bold">
                      0{row.sr}
                    </td>
                    <td className="py-4 px-6 font-display font-bold text-[#263241]">
                      {row.name}
                    </td>
                    <td className="py-4 px-6 text-xs font-mono uppercase text-[#667085]">
                      {row.role}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#263241]">
                      {row.organization}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 7: Operations & Technical Team */}
      <section className="py-16 sm:py-20 bg-[#F6F4F0] border-b border-[#E7E2D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
              Facility Staff
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#263241] mt-2">
              Our Operations &amp; Technical Team
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Direct contacts for lab chamber scheduling, test quotes, facility maintenance, and accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {OPERATIONS_TEAM.map((contact) => (
              <div
                key={contact.name}
                className="rounded-2xl border border-[#E7E2D9] bg-white p-8 flex flex-col justify-between shadow-xs hover:border-[#2F9C78] transition-colors"
              >
                <div>
                  <div className="h-12 w-12 rounded-full bg-[#2F9C78] text-white flex items-center justify-center font-display font-bold text-xl mb-6">
                    {contact.initial}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#263241]">
                    {contact.name}
                  </h3>
                  <span className="block font-mono text-xs text-[#2F9C78] font-semibold mt-1">
                    {contact.role}
                  </span>
                  <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                    {contact.department}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E7E2D9] space-y-3">
                  <div className="flex items-center gap-2.5 text-xs">
                    <Mail className="h-4 w-4 text-[#2F9C78] shrink-0" />
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#263241] hover:text-[#2F9C78] font-mono break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs">
                    <Phone className="h-4 w-4 text-[#2F9C78] shrink-0" />
                    <a
                      href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                      className="text-[#263241] hover:text-[#2F9C78] font-mono font-bold"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: CTA Banner */}
      <section className="bg-white py-12 text-[#263241]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="rounded-2xl border border-[#E7E2D9] bg-[#FBFAF8] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2F9C78]">
                Book a Facility Visit
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-2 text-[#263241]">
                Ready to Test at MECF Pune?
              </h2>
              <p className="text-sm text-[#667085] mt-2">
                Connect directly with our engineering coordinators to review chamber slots, technical fixtures, and MCCIA member discounts.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="bg-[#C89446] hover:bg-[#D9A75A] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#111215] transition-colors cursor-pointer rounded-xs"
              >
                Get a Testing Quote
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="border border-[#D4D1C8] hover:border-[#2F9C78] bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#263241] transition-colors cursor-pointer rounded-xs"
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
