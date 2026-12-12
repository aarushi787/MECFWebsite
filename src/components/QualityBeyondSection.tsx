import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

interface QualityBeyondSectionProps {
  onExploreFacilities?: () => void;
}

export function QualityBeyondSection({ onExploreFacilities }: QualityBeyondSectionProps) {
  return (
    <section
      aria-labelledby="bk-h"
      className="relative min-h-[70vh] overflow-hidden bg-white py-24 md:py-28"
    >
      {/* Full-bleed Shock & Vibration Lab Backdrop with Daylight Architectural Veil */}
      <div className="absolute inset-0">
        <ResilientImage
          src={ASSETS.vibrationShaker}
          alt="Electrodynamic 3.5-Ton vibration shaker and climatic chamber in the MECF Pune laboratory"
          className="h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/75"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="bk-h"
            className="mt-4 font-display font-bold tracking-tight text-[#0F1E36] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', lineHeight: 1.05 }}
          >
            Four floors of testing infrastructure under one roof
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#667085] md:text-lg">
            Approved under MeitY&rsquo;s Electronics Manufacturing Cluster (EMC) scheme, MCCIA
            Electronic Cluster Foundation (MECF) delivers NABL-accredited testing for Indian
            manufacturers, MSMEs, startups, and multinationals with pay-per-use flexibility and
            zero individual capex.
          </p>
          {onExploreFacilities && (
            <button
              type="button"
              onClick={onExploreFacilities}
              className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#1E3A63] bg-[#1E3A63] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2B4A78] cursor-pointer"
            >
              Explore Facilities &rarr;
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
