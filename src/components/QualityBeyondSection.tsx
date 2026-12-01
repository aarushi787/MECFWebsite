import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

export function QualityBeyondSection() {
  return (
    <section
      aria-labelledby="bk-h"
      className="relative overflow-hidden bg-white py-28 md:py-36"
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
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#575652]">
            A National Infrastructure Asset
          </p>
          <h2
            id="bk-h"
            className="mt-4 font-display font-bold tracking-tight text-[#111215] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', lineHeight: 1.05 }}
          >
            Four floors of testing infrastructure under one roof
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#575652] md:text-lg">
            Approved under MeitY&rsquo;s Electronics Manufacturing Cluster (EMC) scheme, MCCIA
            Electronic Cluster Foundation (MECF) delivers NABL-accredited testing for Indian
            manufacturers, MSMEs, startups, and multinationals with pay-per-use flexibility and
            zero individual capex.
          </p>
        </div>
      </div>
    </section>
  );
}
