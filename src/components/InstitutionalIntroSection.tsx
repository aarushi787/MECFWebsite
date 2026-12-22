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
    <section ref={sectionRef} aria-label="Our infrastructure" className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-20 lg:py-28">
      <div className="page-container">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:items-center lg:gap-x-8">
        <div data-reveal className="order-2 col-span-12 lg:order-1 lg:col-span-6">
          <figure>
            <ResilientImage
              src={ASSETS.facilityExterior}
              alt="The MECF Common Facility Centre building at MIDC Bhosari, Pune"
              className="aspect-[4/3] w-full rounded-lg object-cover"
              fallbackTitle="MECF Common Facility Centre"
            />
          </figure>
        </div>

        <div className="order-1 col-span-12 lg:order-2 lg:col-span-6">
          <p data-reveal className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">Our infrastructure</p>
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
          <button data-reveal type="button" onClick={() => onNavigate('about')} className="group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] transition-colors hover:text-[var(--ink-primary)] hover:decoration-[var(--accent-copper)] mt-8">
            About MECF <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </button>
        </div>
      </div>
      </div>
    </section>
  );
}
