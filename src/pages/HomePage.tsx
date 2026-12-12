import { useEffect, useRef, useState } from 'react';
import { QualityBeyondSection } from '../components/QualityBeyondSection';
import { IndustryMatrix } from '../components/IndustryMatrix';
import { FourTradesSection } from '../components/FourTradesSection';
import { ResilientImage } from '../components/ResilientImage';
import { FieldLineCursor } from '../components/FieldLineCursor';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { ASSETS, CORE_ADVANTAGES, GOVERNANCE_TIMELINE, OPERATING_PARTNERS } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const STATS_AT_A_GLANCE: [string, string][] = [
  ['4', 'Floors of testing infrastructure'],
  ['10', 'Industry segments served'],
  ['5', 'Operating partners under one roof'],
  ['0', 'Individual capex — pay-per-use'],
];

function useCountUp(target: number, start: boolean, duration = 900): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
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
  }, [start, target, duration]);

  return value;
}

function StatTile({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const numeric = Number(value);
  const isNumeric = Number.isFinite(numeric) && value.trim() !== '';
  const count = useCountUp(isNumeric ? numeric : 0, visible);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="px-3 py-7 sm:px-5">
      <p className="font-display text-3xl font-bold tabular-nums text-[#263241] md:text-4xl">
        {isNumeric ? count : value}
      </p>
      <p className="mt-1 text-[13px] leading-tight text-[#667085]">{label}</p>
    </div>
  );
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  return (
    <div>
      {/* Hero — Chamber Dark, full-bleed */}
      <section id="top" className="relative overflow-hidden bg-[var(--mecf-chamber)]">
        <div className="absolute inset-0">
          <ResilientImage
            src={ASSETS.anechoicChamber}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--mecf-chamber)] via-[var(--mecf-chamber)]/70 to-[var(--mecf-chamber)]/30" />
        </div>

        <FieldLineCursor />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-8 md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--mecf-chamber-line)] bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--mecf-cyan)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--mecf-cyan)]" aria-hidden="true" />
            MIDC Bhosari &middot; 10m Chamber Online
          </span>

          <h1
            className="mt-6 max-w-3xl font-display font-bold tracking-tight text-[var(--mecf-chamber-text)] text-balance"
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
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#9B5539] bg-[#9B5539] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C98A65] cursor-pointer"
            >
              Request a Quote
            </button>
            <a
              href="tel:+919975606686"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[var(--mecf-chamber-line)] bg-transparent px-6 py-3 font-mono text-sm text-[var(--mecf-chamber-text)] transition-colors hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-cyan)]"
            >
              Call +91 99756 06686
            </a>
          </div>
        </div>
      </section>

      {/* MECF at a Glance */}
      <section aria-label="MECF at a glance" className="border-y border-[#D9DFDA] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#D9DFDA] px-4 sm:px-8 md:grid-cols-4">
          {STATS_AT_A_GLANCE.map(([n, label]) => (
            <StatTile key={label} value={n} label={label} />
          ))}
        </div>
      </section>

      {/* Operating Partners — continuous marquee, static wrap under reduced motion */}
      <section aria-label="Operating partners" className="overflow-hidden bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-center text-sm font-medium text-[#667085]">
            Operated in partnership with global &amp; national leaders
          </p>
        </div>
        <div className="mt-8 overflow-hidden">
          <ul className="marquee-track flex w-max items-center gap-x-16">
            {OPERATING_PARTNERS.map((partner) => (
              <li
                key={partner}
                className="font-display text-base font-semibold tracking-wider uppercase whitespace-nowrap text-[#263241]/70 transition-colors hover:text-[#9B5539] md:text-lg"
              >
                {partner}
              </li>
            ))}
            {OPERATING_PARTNERS.map((partner) => (
              <li
                key={`${partner}-dup`}
                aria-hidden="true"
                className="marquee-dup font-display text-base font-semibold tracking-wider uppercase whitespace-nowrap text-[#263241]/70 md:text-lg"
              >
                {partner}
              </li>
            ))}
          </ul>
        </div>
      </section>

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
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#263241] md:text-4xl">
            How MECF came to be
          </h2>
          <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[#D9DFDA] pt-8 md:grid-cols-5 md:gap-6">
            {GOVERNANCE_TIMELINE.map((step, idx) => (
              <li
                key={step.yr}
                className="md:border-l md:border-[#D9DFDA] md:pl-6 first:md:border-l-0 first:md:pl-0"
              >
                <span className="font-mono text-xs text-[#9B5539]">0{idx + 1}</span>
                <p className="mt-2 font-display text-lg font-bold text-[#263241]">{step.yr}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Advantages + Closing CTA */}
      <section id="section-specs" className="bg-[#FFFFFF] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#263241] md:text-4xl">
              Engineered to replace overseas testing dependencies
            </h2>
          </div>

          <div className="border-t border-b border-[#D9DFDA] divide-y divide-[#D9DFDA] bg-white">
            {CORE_ADVANTAGES.map((adv) => (
              <div
                key={adv.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 px-4 sm:px-6 items-baseline"
              >
                <div className="md:col-span-5 flex flex-wrap items-baseline gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#9B5539]">
                    {adv.tag}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#263241]">{adv.title}</h3>
                </div>
                <p className="md:col-span-7 text-sm text-[#667085] leading-relaxed">{adv.caption}</p>
              </div>
            ))}
          </div>

          {/* Banner CTA */}
          <div className="mt-14 border border-[#9B5539] bg-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#667085]">
                Section 8 Non-Profit SPV
              </span>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-[#263241]">
                Ready to book your testing slot or request a quote?
              </h3>
              <p className="mt-2 text-sm text-[#667085] max-w-xl">
                Consult with our engineering desk at MIDC Bhosari. Walk-ins and sample drops welcome.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#9B5539] bg-[#9B5539] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#263241] hover:bg-[#C98A65] transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg border border-[#9B5539] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#263241] hover:bg-[#9B5539]/10 transition-colors cursor-pointer"
              >
                Enquire Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
