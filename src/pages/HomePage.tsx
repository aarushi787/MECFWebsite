import { useEffect, useState } from 'react';
import { QualityBeyondSection } from '../components/QualityBeyondSection';
import { IndustryMatrix } from '../components/IndustryMatrix';
import { FourTradesSection } from '../components/FourTradesSection';
import { ResilientImage } from '../components/ResilientImage';
import { FieldLineCursor } from '../components/FieldLineCursor';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { PromotedSupportedBy } from '../components/PromotedSupportedBy';
import { ASSETS, CORE_ADVANTAGES, GOVERNANCE_TIMELINE, OPERATING_PARTNERS } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const STATS_AT_A_GLANCE: { target: number; label: string; format: (n: number) => string }[] = [
  { target: 4, label: 'Floors of testing infrastructure', format: (n) => String(n).padStart(2, '0') },
  { target: 10, label: 'Industry segments served', format: (n) => String(n).padStart(2, '0') },
  { target: 3, label: 'Specialized operating partners', format: (n) => String(n).padStart(2, '0') },
  { target: 0, label: 'Individual capex — pay-per-use', format: (n) => `₹${n}` },
];

function useCountUp(target: number, duration = 900): number {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function StatTile({ target, label, format }: { target: number; label: string; format: (n: number) => string }) {
  const count = useCountUp(target);

  return (
    <div className="px-3 py-7 sm:px-5">
      <p className="font-display text-3xl font-bold tabular-nums text-[#0F1E36] md:text-4xl">
        {format(count)}
      </p>
      <p className="mt-1 text-[13px] leading-tight text-[#667085]">{label}</p>
    </div>
  );
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  return (
    <div>
      {/* Hero — Cleanroom white canvas, headline left / framed chamber photo right */}
      <section id="top" className="relative overflow-hidden bg-[var(--mecf-chamber)] border-b border-[var(--mecf-chamber-line)]">
        <FieldLineCursor />

        {/* Subtle MECF-inspired corner trace accents */}
        <svg
          viewBox="0 0 200 120"
          className="pointer-events-none absolute -top-2 -left-2 hidden h-28 w-44 opacity-60 sm:block"
          aria-hidden="true"
        >
          <path d="M0 60 H60 L80 30 H140" fill="none" stroke="#E67E22" strokeWidth="1.5" />
          <path d="M0 90 H40 L60 70 H120" fill="none" stroke="#DCE3EC" strokeWidth="1.5" />
          <circle cx="140" cy="30" r="2.5" fill="#E67E22" />
        </svg>
        <svg
          viewBox="0 0 200 120"
          className="pointer-events-none absolute -top-2 -right-2 hidden h-28 w-44 scale-x-[-1] opacity-60 sm:block"
          aria-hidden="true"
        >
          <path d="M0 60 H60 L80 30 H140" fill="none" stroke="#009B4D" strokeWidth="1.5" />
          <path d="M0 90 H40 L60 70 H120" fill="none" stroke="#DCE3EC" strokeWidth="1.5" />
          <circle cx="140" cy="30" r="2.5" fill="#009B4D" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber-raised)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--mecf-cyan)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--mecf-cyan)]" aria-hidden="true" />
              MIDC Bhosari &middot; 10m Chamber Online
            </span>

            <h1
              className="mt-6 max-w-xl font-display font-bold tracking-tight text-[var(--mecf-chamber-text)] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', lineHeight: 1.03 }}
            >
              Compliance testing without the overseas queue.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--mecf-chamber-muted)] md:text-lg">
              MECF runs India&rsquo;s MeitY-approved Common Facility Centre at MIDC Bhosari, Pune
              &mdash; a 10m semi-anechoic chamber, climatic and vibration labs, and NABL-accredited
              reports accepted for BIS CRS, CE, FCC, CISPR and MIL-STD. Book by the hour; no
              membership, no capex.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B4A78] cursor-pointer"
              >
                Book Lab / Chamber Slot &rarr;
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-[var(--mecf-chamber-line)] bg-transparent px-6 py-3 font-mono text-sm text-[var(--mecf-chamber-text)] transition-colors hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-cyan)]"
              >
                Call +91 99756 06686
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber-raised)] p-2.5 shadow-xl shadow-slate-200/60">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--mecf-chamber-text)]">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="10m semi-anechoic EMI/EMC chamber at the MECF facility, MIDC Bhosari"
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2 rounded-md bg-[var(--mecf-chamber-text)]/80 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>10M SEMI-ANECHOIC CHAMBER</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MECF at a Glance */}
      <section aria-label="MECF at a glance" className="border-y border-[#DCE3EC] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#DCE3EC] px-4 sm:px-6 lg:px-10 md:grid-cols-4">
          {STATS_AT_A_GLANCE.map(({ target, label, format }) => (
            <StatTile key={label} target={target} label={label} format={format} />
          ))}
        </div>
      </section>

      {/* Operating Partners — three evenly distributed technical partner cards */}
      <section aria-label="Operating partners" className="bg-[#F7F9FC] border-b border-[#DCE3EC] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#DCE3EC]" aria-hidden="true" />
            <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E3A63]/75">
              Operated in partnership with technical leaders
            </p>
            <span className="h-px w-8 bg-[#DCE3EC]" aria-hidden="true" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {OPERATING_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="flex items-center gap-3 rounded-xl border border-[#DCE3EC] bg-white px-5 py-4"
              >
                {partner.logo ? (
                  <ResilientImage
                    src={partner.logo}
                    alt={partner.name}
                    className="h-8 w-auto max-w-[72px] shrink-0 object-contain"
                  />
                ) : (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: partner.dotColor }}
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0">
                  <div className="truncate font-mono text-xs font-bold tracking-wide text-[#0F1E36] uppercase">
                    {partner.name}
                  </div>
                  <div className="truncate font-mono text-[10px] tracking-widest text-[#667085] uppercase">
                    {partner.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promoted & Supported By — institutional backers (MeitY, Govt. of Maharashtra, MCCIA) */}
      <PromotedSupportedBy />

      {/* Journey of a Board — sticky narrative, Design -> Pre-Compliance -> EMC -> Environmental -> Certification */}
      <JourneyOfBoardSection onBookStage={onEnquireWithNote} />

      {/* Testing & Engineering Verticals */}
      <div id="section-chambers">
        <FourTradesSection onEnquireTrade={onEnquireWithNote} />
      </div>

      {/* Facility Proof Banner */}
      <div id="home-intro">
        <QualityBeyondSection />
      </div>

      {/* Industry Matrix: 10 Industry Segments -> Standards -> Compliance Risk */}
      <div id="section-sectors">
        <IndustryMatrix onSelectSectorForQuote={onEnquireWithNote} />
      </div>

      {/* How MECF Came to Be */}
      <section aria-label="How MECF came to be" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F1E36] md:text-4xl">
            How MECF came to be
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[#DCE3EC] pt-8 md:grid-cols-5 md:gap-6">
            {GOVERNANCE_TIMELINE.map((step, idx) => (
              <li
                key={step.yr}
                className="md:border-l md:border-[#DCE3EC] md:pl-6 first:md:border-l-0 first:md:pl-0"
              >
                <span className="font-mono text-xs text-[#1E3A63]">0{idx + 1}</span>
                <p className="mt-2 font-display text-lg font-bold text-[#0F1E36]">{step.yr}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Advantages + Closing CTA */}
      <section id="section-specs" className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F1E36] md:text-4xl">
              Engineered to replace overseas testing dependencies
            </h2>
          </div>

          <div className="border-t border-b border-[#DCE3EC] divide-y divide-[#DCE3EC] bg-white">
            {CORE_ADVANTAGES.map((adv) => (
              <div
                key={adv.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 px-4 sm:px-6 items-baseline"
              >
                <div className="md:col-span-5 flex flex-wrap items-baseline gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#1E3A63]">
                    {adv.tag}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0F1E36]">{adv.title}</h3>
                </div>
                <p className="md:col-span-7 text-sm text-[#667085] leading-relaxed">{adv.caption}</p>
              </div>
            ))}
          </div>

          {/* Banner CTA */}
          <div className="mt-14 border border-[#1E3A63] bg-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#667085]">
                Section 8 Non-Profit SPV
              </span>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#0F1E36]">
                Ready to book your testing slot or enquire with us?
              </h3>
              <p className="mt-2 text-sm text-[#667085] max-w-xl">
                Consult with our engineering desk at MIDC Bhosari. Walk-ins and sample drops welcome.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F1E36] hover:bg-[#2B4A78] transition-colors cursor-pointer"
              >
                Book a Testing Slot
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex items-center rounded-lg border border-[#1E3A63] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F1E36] hover:bg-[#1E3A63]/10 transition-colors"
              >
                Call +91 99756 06686
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
