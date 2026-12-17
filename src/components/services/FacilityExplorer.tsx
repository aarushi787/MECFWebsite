import { useState } from 'react';
import { ASSETS } from '../../data/konkData';
import { FLOORS } from '../../data/servicesContent';
import { ResilientImage } from '../ResilientImage';

// Markers sit on the entries of the real directory sign in mecf-entrance.jpg.
// This is deliberately not a floor plan: rooms are exactly as the sign lists them.
const MARKER_LEFT_PCT = 87.5;

export function FacilityExplorer() {
  const [activeIndex, setActiveIndex] = useState(3);

  return (
    <section id="facility" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 md:py-[88px] lg:px-10 lg:py-28">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">Facility</p>
        <h2 className="max-w-[980px] font-display text-[31px] font-extrabold leading-[1.08] tracking-tight text-[var(--mecf-ink)] md:text-[38px] lg:text-[52px]">
          Four floors, one campus
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--mecf-muted)] md:text-[17px] lg:text-lg">
          The directory at the entrance lists what is on each floor. Select a marker to highlight that floor. Markers sit on
          the directory entries of the real sign; this is not a floor plan.
        </p>

        <div className="mt-9 grid items-start gap-7 md:mt-11 lg:mt-14 lg:grid-cols-[7fr_5fr] lg:gap-14">
          <div className="relative">
            <ResilientImage
              src={ASSETS.facilityEntrance}
              alt="The MECF entrance and floor directory sign listing the labs on each floor"
              loading="lazy"
              className="block h-[260px] w-full object-cover object-[88%_70%] md:h-[480px] lg:h-[560px]"
            />
            {FLOORS.map((floor, i) => (
              <button
                key={floor.name}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={activeIndex === i}
                aria-label={`${floor.name} floor: ${floor.rooms.join(', ')}`}
                style={{ left: `${MARKER_LEFT_PCT}%`, top: `${floor.topPct}%` }}
                className={`absolute hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[3px] border-white font-mono text-xs text-[var(--mecf-ink)] shadow-[0_0_0_6px_rgba(216,138,69,0.3)] sm:flex ${
                  activeIndex === i ? 'bg-[var(--mecf-amber)]' : 'bg-white'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <span className="absolute bottom-0 left-0 border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7]">
              MECF entrance and floor directory
            </span>
          </div>

          <div>
            {FLOORS.map((floor, i) => (
              <button
                key={floor.name}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={activeIndex === i}
                className="flex w-full cursor-pointer gap-4 border-t border-[var(--mecf-blueprint-border)] py-[18px] text-left"
              >
                <span
                  className={`flex h-8 w-8 flex-none items-center justify-center rounded-full font-mono text-xs ${
                    activeIndex === i ? 'bg-[var(--mecf-amber)] text-[var(--mecf-ink)]' : 'bg-[var(--mecf-ink)] text-white'
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-lg font-bold text-[var(--mecf-ink)]">{floor.name} floor</span>
                  <span className="mt-1 block text-[15px] leading-normal text-[var(--mecf-muted)]">{floor.rooms.join(' · ')}</span>
                </span>
              </button>
            ))}
            <p className="border-t border-[var(--mecf-blueprint-border)] pt-3.5 font-mono text-xs text-[var(--mecf-muted)]">
              Supported by MeitY, MIDC and MCCIA, as shown on the sign.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
