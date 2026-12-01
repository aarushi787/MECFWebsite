import { ASSETS, GOVERNANCE_TIMELINE } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

export function AboutStorySection() {
  return (
    <section
      id="about"
      aria-labelledby="ab-h"
      className="bg-white py-24 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left MECF Facility Exterior Portrait */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] h-full w-full overflow-hidden rounded-xl">
              <ResilientImage
                src={ASSETS.facilityExterior}
                alt="Entrance and signage of the MCCIA Electronic Cluster Foundation facility at MIDC Bhosari, Pune"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right EMC Origin & 5-Row Governance Timeline */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#575652]">
              MeitY EMC Origin &amp; Governance
            </p>
            <h2
              id="ab-h"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-[#111215] text-balance md:text-5xl"
              style={{ lineHeight: 1.02 }}
            >
              Approved Common Facility
              <br />
              Centre by MCCIA
            </h2>

            <ol className="mt-10 divide-y divide-[#E4E2DC] border-t border-b border-[#E4E2DC]">
              {GOVERNANCE_TIMELINE.map((item) => (
                <li
                  key={item.yr}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#B2693F] sm:col-span-3">
                    {item.yr}
                  </span>
                  <span className="text-base leading-relaxed text-[#575652] sm:col-span-9">
                    {item.note}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
