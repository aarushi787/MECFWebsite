import { useEffect, useRef } from 'react';
import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { revealOnScroll } from '../engine/reveal';
import { SectionEyebrow } from './SectionEyebrow';

/** Split section introducing MECF right after the hero: facility photograph and the claim. */
export function InstitutionalIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 20, stagger: 0.08 });
  }, []);

  return (
    <section ref={sectionRef} aria-label="Our infrastructure" className="border-t border-[var(--border-hairline)] bg-white py-16 lg:py-24">
      <div className="page-container">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:items-center lg:gap-x-8">
        <div data-reveal className="order-2 col-span-12 lg:order-1 lg:col-span-6">
          <figure className="relative m-0 overflow-hidden rounded-lg">
            <ResilientImage
              src={ASSETS.facilityExterior}
              alt="The MECF Common Facility Centre building at MIDC Bhosari, Pune"
              className="aspect-[4/3] w-full object-cover saturate-[0.55]"
              fallbackTitle="MECF Common Facility Centre"
            />
            {/* Cool slate grade so the warm daylight photo sits with the hero's cool laboratory tones. */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[var(--ink-primary)] opacity-[0.12] mix-blend-multiply" />
          </figure>
        </div>

        <div className="order-1 col-span-12 lg:order-2 lg:col-span-6">
          <div data-reveal>
            <SectionEyebrow>Our infrastructure</SectionEyebrow>
          </div>
          <h2 data-reveal className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
            Building the infrastructure for tomorrow&rsquo;s electronics.
          </h2>
          <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
            MECF is a MeitY-approved Common Facility Centre, incorporated as a Section&nbsp;8 non-profit
            by the Mahratta Chamber of Commerce, Industries and Agriculture. Four floors at MIDC
            Bhosari bring design simulation, SMT prototyping, environmental and vibration testing,
            and a 10&nbsp;m semi-anechoic EMI/EMC chamber under one roof &mdash; open to every industry,
            MSME, startup and institution on a pay-per-use basis, with no membership required.
          </p>
        </div>
      </div>

      </div>
    </section>
  );
}
