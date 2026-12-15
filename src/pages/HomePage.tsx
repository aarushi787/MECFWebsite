import { useEffect, useRef, useState } from 'react';
import { CinematicHero } from '../components/CinematicHero';
import { InstitutionalIntroSection } from '../components/InstitutionalIntroSection';
import { ConsortiumSection } from '../components/ConsortiumSection';
import { ComplianceTeaserSection } from '../components/ComplianceTeaserSection';
import { QualityBeyondSection } from '../components/QualityBeyondSection';
import { IndustryMatrix } from '../components/IndustryMatrix';
import { FourTradesSection } from '../components/FourTradesSection';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { ResilientImage } from '../components/ResilientImage';
import { ASSETS, CORE_ADVANTAGES, GOVERNANCE_TIMELINE } from '../data/konkData';
import { prefersReducedMotion } from '../engine/env';
import { revealOnScroll } from '../engine/reveal';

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
  const aboutRef = useRef<HTMLElement>(null);
  const advantagesRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    if (aboutRef.current) cleanups.push(revealOnScroll(aboutRef.current, '[data-reveal]', { y: 20, stagger: 0.07 }));
    if (advantagesRef.current) cleanups.push(revealOnScroll(advantagesRef.current, '[data-reveal]', { y: 20, stagger: 0.07 }));
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div>
      {/* Section 01 — Cinematic hero: PCB -> laboratory -> MECF facility */}
      <CinematicHero onNavigate={onNavigate} />

      {/* MECF at a Glance */}
      <section id="glance" aria-label="MECF at a glance" className="border-y border-[#CBD5E1] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#CBD5E1] px-4 sm:px-6 lg:px-10 md:grid-cols-4">
          {STATS_AT_A_GLANCE.map(({ target, label, format }) => (
            <StatTile key={label} target={target} label={label} format={format} />
          ))}
        </div>
      </section>

      {/* Section 02 — Institutional introduction */}
      <InstitutionalIntroSection onNavigate={onNavigate} />

      {/* Section 04 — MECF Consortium: five partners, one unified facility */}
      <ConsortiumSection />

      {/* Section 03 — Journey of a Board — sticky narrative, Design -> Pre-Compliance -> EMC -> Environmental -> Certification */}
      <JourneyOfBoardSection onBookStage={onEnquireWithNote} />

      {/* Section 05 & 06 — Engineering Capabilities + Featured EMC Spectrum Simulator */}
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

      {/* Section 07 — Compliance & Standards teaser */}
      <ComplianceTeaserSection onNavigate={onNavigate} />

      {/* Section 08 — About MECF: how MECF came to be */}
      <section ref={aboutRef} aria-label="About MECF — how MECF came to be" className="bg-[#F8FAFC] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div data-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
                About MECF
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B162C] md:text-4xl">
                A shared vision. A unified engineering ecosystem.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0B162C] cursor-pointer"
            >
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#0B162C]">
                Learn more
              </span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[#CBD5E1] pt-8 md:grid-cols-5 md:gap-6">
            {GOVERNANCE_TIMELINE.map((step, idx) => (
              <li
                key={step.yr}
                data-reveal
                className="md:border-l md:border-[#CBD5E1] md:pl-6 first:md:border-l-0 first:md:pl-0"
              >
                <span className="font-mono text-xs text-[#477B60]">0{idx + 1}</span>
                <p className="mt-2 font-display text-lg font-bold text-[#0B162C]">{step.yr}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Advantages */}
      <section ref={advantagesRef} id="section-specs" className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div data-reveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B162C] md:text-4xl">
              Engineered to replace overseas testing dependencies
            </h2>
          </div>

          <div data-reveal className="border-t border-b border-[#CBD5E1] divide-y divide-[#CBD5E1] bg-white">
            {CORE_ADVANTAGES.map((adv) => (
              <div
                key={adv.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-5 px-4 sm:px-6 items-baseline"
              >
                <div className="md:col-span-5 flex flex-wrap items-baseline gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#477B60]">
                    {adv.tag}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#0B162C]">{adv.title}</h3>
                </div>
                <p className="md:col-span-7 text-sm text-[#475569] leading-relaxed">{adv.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — Final CTA: architectural, dark, built from real facility imagery */}
      <section aria-label="Let's build what's next" className="relative isolate overflow-hidden bg-[#0B162C] py-20 md:py-28">
        <div className="absolute inset-0">
          <ResilientImage
            src={ASSETS.facilityExterior}
            alt="MECF Common Facility Centre, MIDC Bhosari, Pune"
            className="h-full w-full object-cover object-center opacity-30"
            fallbackTitle="MECF Common Facility Centre"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B162C] via-[#0B162C]/85 to-[#0B162C]/60" aria-hidden="true" />
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.1]" aria-hidden="true">
          <defs>
            <pattern id="final-cta-grid" width="42" height="42" patternUnits="userSpaceOnUse">
              <path d="M 42 0 L 0 0 0 42" fill="none" stroke="#F5F3EA" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#final-cta-grid)" />
        </svg>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D88A45]">
            Section 8 Non-Profit SPV
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] md:text-5xl">
            Let&rsquo;s build what&rsquo;s next.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
            Connect with MECF to explore engineering capabilities, testing infrastructure, and
            collaboration opportunities at MIDC Bhosari, Pune.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#D88A45] px-7 py-3.5 text-sm font-semibold text-[#0B162C] transition-colors hover:bg-[#E8A266] cursor-pointer"
            >
              Get in touch <span aria-hidden="true">&rarr;</span>
            </button>
            <a
              href="tel:+919975606686"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              Call +91 99756 06686
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
