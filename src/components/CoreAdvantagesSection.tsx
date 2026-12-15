import { useEffect, useRef } from 'react';
import { CalendarClock, Clock, Globe2, Landmark, Layers3 } from 'lucide-react';
import { ASSETS, CORE_ADVANTAGES } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { revealOnScroll } from '../engine/reveal';
import { prefersReducedMotion } from '../engine/env';

// Verified directly from CORE_ADVANTAGES[0].caption — "10m Semi-Anechoic
// Chamber up to 40 GHz, Walk-in Climatic (-70°C to +180°C), IP68 tanks, and
// 3.5-Ton shaker." Kept as a literal breakout, not parsed from the string, so
// the numbers can never drift from what that caption actually says.
const INFRASTRUCTURE_STATS = [
  { value: '40 GHz', label: '10m Semi-Anechoic Chamber', long: false },
  { value: '−70°C to +180°C', label: 'Walk-in Climatic Chamber', long: true },
  { value: '3.5 Ton', label: 'Electrodynamic Shaker', long: false },
  { value: 'IP68', label: 'Ingress Protection Tanks', long: false },
];

// Verified directly from CORE_ADVANTAGES[4].caption — "...accepted globally
// for BIS CRS, CE, FCC, CISPR, IEC, and MIL-STD approvals."
const EXPORT_STANDARDS = ['BIS CRS', 'CE', 'FCC', 'CISPR', 'IEC', 'MIL-STD'];

export function CoreAdvantagesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const animate = !prefersReducedMotion();

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 22, stagger: 0.07 });
  }, []);

  const [infra, scheduling, rates, payPerUse, exportValidity, facility] = CORE_ADVANTAGES;

  return (
    <section
      ref={sectionRef}
      id="section-specs"
      aria-label="The MECF advantage"
      className="bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section introduction */}
        <div data-reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
            The MECF Advantage
          </p>
        </div>
        <div data-reveal className="mt-4 h-px w-24 bg-[#D88A45]" aria-hidden="true" />
        <h2 data-reveal className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B162C] md:text-4xl lg:text-5xl">
          Engineered to Replace Overseas Testing Dependencies.
        </h2>
        <p data-reveal className="mt-5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
          World-class testing infrastructure, accessible services, and integrated engineering
          expertise &mdash; bringing critical testing capabilities closer to industry.
        </p>

        {/* Bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch">
          {/* Card 01 — Infrastructure: the visual anchor */}
          <div
            data-reveal
            className="relative overflow-hidden rounded-sm border border-[#CBD5E1] bg-[#F5F3EA] p-6 sm:p-8 md:col-span-2 lg:col-span-8 lg:row-span-2 lg:p-10"
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
              <ResilientImage
                src={ASSETS.anechoicChamber}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#477B60]">
                01 / Infrastructure
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#0B162C] sm:text-3xl">
                Advanced Testing Under One Roof.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
                {infra.caption}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-[#CBD5E1] pt-7 sm:grid-cols-4">
                {INFRASTRUCTURE_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`sm:pl-6 ${idx > 0 ? 'sm:border-l sm:border-[#CBD5E1]' : ''}`}
                  >
                    <p
                      className={`font-display font-bold tracking-tight text-[#0B162C] ${
                        stat.long ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#475569]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right stack: scheduling, then rates + pay-per-use side by side */}
          <div className="contents lg:col-span-4 lg:row-span-2 lg:flex lg:flex-col lg:gap-5">
            {/* Card 02 — Express Scheduling */}
            <div
              data-reveal
              className="card-interactive rounded-sm border border-[#CBD5E1] bg-white p-6 sm:p-7 lg:flex-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#477B60]">
                  02 / Express Scheduling
                </span>
                <Clock className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-[#0B162C]">
                Testing Without Long Overseas Queues.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">{scheduling.caption}</p>
            </div>

            {/* Rates + pay-per-use, side by side */}
            <div className="contents lg:grid lg:flex-1 lg:grid-cols-2 lg:gap-5">
              {/* Card 03 — Market-Competitive Rates */}
              <div
                data-reveal
                className="card-interactive rounded-sm border border-[#CBD5E1] bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#477B60]">
                    03 / Section 8 Non-Profit
                  </span>
                  <Landmark className="h-3.5 w-3.5 shrink-0 text-[#475569]" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold text-[#0B162C]">
                  Accessible Testing for Industry.
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{rates.caption}</p>
              </div>

              {/* Card 04 — Pay-Per-Use Flexibility */}
              <div
                data-reveal
                className="card-interactive rounded-sm border border-[#CBD5E1] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#477B60]">
                    04 / Zero Capex
                  </span>
                  <CalendarClock className="h-3.5 w-3.5 shrink-0 text-[#475569]" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold text-[#0B162C]">
                  Pay Only for What You Need.
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">{payPerUse.caption}</p>
              </div>
            </div>
          </div>

          {/* Card 05 — Global Export Validity */}
          <div
            data-reveal
            className="card-interactive rounded-sm border border-[#CBD5E1] bg-white p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#477B60]">
                05 / NABL Accredited
              </span>
              <Globe2 className="h-4 w-4 shrink-0 text-[#1E3A63]" aria-hidden="true" />
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-[#0B162C]">
              Testing for Global Markets.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{exportValidity.caption}</p>
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#CBD5E1] pt-5">
              {EXPORT_STANDARDS.map((std) => (
                <span
                  key={std}
                  className="rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B162C]"
                >
                  {std}
                </span>
              ))}
            </div>
          </div>

          {/* Card 06 — Integrated Facility: wide, dark, contrasting anchor-weight */}
          <div
            data-reveal
            className="relative overflow-hidden rounded-sm bg-[#0B162C] p-7 sm:p-9 md:col-span-2 lg:col-span-7 lg:p-10"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
              viewBox="0 0 400 200"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#D88A45" strokeWidth="1">
                <path className={animate ? 'trace-draw' : undefined} d="M 20 40 H 380" />
                <path
                  className={animate ? 'trace-draw' : undefined}
                  style={{ animationDelay: '90ms' }}
                  d="M 20 90 H 380"
                />
                <path
                  className={animate ? 'trace-draw' : undefined}
                  style={{ animationDelay: '180ms' }}
                  d="M 20 140 H 380"
                />
                <path
                  className={animate ? 'trace-draw' : undefined}
                  style={{ animationDelay: '270ms' }}
                  d="M 20 190 H 380"
                />
              </g>
            </svg>
            <div className="relative flex h-full flex-col justify-between gap-7">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D88A45]">
                  06 / Integrated Facility
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  A Connected Engineering Ecosystem.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  {facility.caption}
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-white/15 pt-6">
                <Layers3 className="h-6 w-6 shrink-0 text-[#D88A45]" aria-hidden="true" />
                <div>
                  <p className="font-display text-3xl font-bold leading-none text-white">4</p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                    Floors &middot; MIDC Bhosari, Pune
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
