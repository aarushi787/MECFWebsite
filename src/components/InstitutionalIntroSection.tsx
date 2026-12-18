import { useEffect, useRef } from 'react';
import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { revealOnScroll } from '../engine/reveal';

interface InstitutionalIntroSectionProps {
  onNavigate: (pageId: string) => void;
}

/**
 * Architectural split section introducing MECF right after the hero: a wide facility
 * photograph on the left, an editorial claim and CTA to the About page on the right.
 */
export function InstitutionalIntroSection({ onNavigate }: InstitutionalIntroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 26, stagger: 0.1 });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our infrastructure"
      className="bg-[#F8FAFC] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div data-reveal className="order-2 lg:order-1">
          <figure className="overflow-hidden rounded-2xl">
            <ResilientImage
              src={ASSETS.emiEmcLab}
              alt="EMI/EMC testing laboratory floor at the MECF Common Facility Centre, Pune"
              className="aspect-[4/3] w-full object-cover"
              fallbackTitle="MECF EMI/EMC Laboratory"
            />
          </figure>
        </div>

        <div className="order-1 lg:order-2">
          <p data-reveal className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
            Our Infrastructure
          </p>
          <h2
            data-reveal
            className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl"
          >
            Building the infrastructure for tomorrow&rsquo;s electronics.
          </h2>
          <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-[#475569]">
            MECF is a MeitY-approved Common Facility Centre, incorporated as a Section 8 non-profit
            by the Mahratta Chamber of Commerce, Industries and Agriculture. Four floors at MIDC
            Bhosari bring design simulation, SMT prototyping, environmental and vibration testing,
            and a 10&nbsp;m semi-anechoic EMI/EMC chamber under one roof — open to every industry,
            MSME, startup and institution on a pay-per-use basis, with no membership required.
          </p>
          <button
            data-reveal
            type="button"
            onClick={() => onNavigate('about')}
            className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B162C] cursor-pointer"
          >
            <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#0B162C]">
              About MECF
            </span>
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
