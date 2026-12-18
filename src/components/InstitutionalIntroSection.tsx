import { useEffect, useRef } from 'react';
import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { revealOnScroll } from '../engine/reveal';

interface InstitutionalIntroSectionProps {
  onNavigate: (pageId: string) => void;
}

/** Split section introducing MECF right after the hero: facility photograph, claim and link to About. */
export function InstitutionalIntroSection({ onNavigate }: InstitutionalIntroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 20, stagger: 0.08 });
  }, []);

  return (
    <section ref={sectionRef} aria-label="Our infrastructure" className="border-t border-[#E5E5E0] bg-[#FAFAF9] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div data-reveal className="order-2 lg:order-1">
          <figure>
            <ResilientImage
              src={ASSETS.facilityExterior}
              alt="The MECF Common Facility Centre building at MIDC Bhosari, Pune"
              className="aspect-[4/3] w-full rounded-lg object-cover"
              fallbackTitle="MECF Common Facility Centre"
            />
          </figure>
        </div>

        <div className="order-1 lg:order-2">
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Our infrastructure</p>
          <h2 data-reveal className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] sm:text-4xl">
            Building the infrastructure for tomorrow&rsquo;s electronics.
          </h2>
          <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B]">
            MECF is a MeitY-approved Common Facility Centre, incorporated as a Section&nbsp;8 non-profit
            by the Mahratta Chamber of Commerce, Industries and Agriculture. Four floors at MIDC
            Bhosari bring design simulation, SMT prototyping, environmental and vibration testing,
            and a 10&nbsp;m semi-anechoic EMI/EMC chamber under one roof &mdash; open to every industry,
            MSME, startup and institution on a pay-per-use basis, with no membership required.
          </p>
          <button data-reveal type="button" onClick={() => onNavigate('about')} className="group inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-[#8A4F16] underline decoration-[#E5E5E0] underline-offset-[6px] transition-colors hover:text-[#0B162C] hover:decoration-[#D88A45] mt-8">
            About MECF <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </button>
        </div>
      </div>
    </section>
  );
}
