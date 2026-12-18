import { useEffect, useRef } from 'react';
import { CinematicHero } from '../components/CinematicHero';
import { InstitutionalIntroSection } from '../components/InstitutionalIntroSection';
import { ConsortiumSection } from '../components/ConsortiumSection';
import { ComplianceTeaserSection } from '../components/ComplianceTeaserSection';
import { IndustryMatrix } from '../components/IndustryMatrix';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { ASSETS, GOVERNANCE_TIMELINE } from '../data/konkData';
import { revealOnScroll } from '../engine/reveal';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!aboutRef.current) return;
    return revealOnScroll(aboutRef.current, '[data-reveal]', { y: 20, stagger: 0.07 });
  }, []);

  return (
    <div>
      {/* Section 01: split editorial hero */}
      <CinematicHero onNavigate={onNavigate} />

      {/* Section 02 — Infrastructure overview: four floors, design -> SMT -> EMI/EMC */}
      <div id="glance">
        <InstitutionalIntroSection onNavigate={onNavigate} />
      </div>

      {/* Section 03 — MECF Consortium: five partners, one unified facility */}
      <ConsortiumSection />

      {/* Section 04 — Journey of a Board — sticky narrative, Design -> Pre-Compliance -> EMC -> Environmental -> Certification */}
      <JourneyOfBoardSection onBookStage={onEnquireWithNote} />

      {/* Section 05 — Industries We Serve: a short visual overview, detailed
          standard-to-lab mapping lives on the Services page */}
      <div id="section-sectors">
        <IndustryMatrix onNavigate={onNavigate} />
      </div>

      {/* Section 06 — About MECF & Standards preview: institutional background, then a
          compact catalogue preview linking to the full Standards page. */}
      <section ref={aboutRef} aria-label="About MECF — how MECF came to be" className="border-t border-[#E5E5E0] bg-[#FAFAF9] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div data-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">About MECF</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] md:text-4xl">A shared vision. A unified engineering ecosystem.</h2>
            </div>
            <button type="button" onClick={() => onNavigate('about')} className="group inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-[#8A4F16] underline decoration-[#E5E5E0] underline-offset-[6px] transition-colors hover:text-[#0B162C] hover:decoration-[#D88A45]">
              Learn more <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </button>
          </div>

          <ol className="mt-12 grid grid-cols-1 border-t border-[#E5E5E0] md:grid-cols-5">
            {GOVERNANCE_TIMELINE.map((step, idx) => (
              <li key={step.yr} data-reveal className="border-b border-[#E5E5E0] py-6 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
                <span className="font-mono text-xs text-[#8A4F16]">0{idx + 1}</span>
                <p className="mt-2 text-lg font-semibold tracking-[-0.025em] text-[#0B162C]">{step.yr}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ComplianceTeaserSection onNavigate={onNavigate} />

      {/* Section 07: final CTA, just above the footer */}
      <section aria-label="Let's build what's next" className="border-t border-[#E5E5E0] bg-[#FAFAF9] py-20 lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Section&nbsp;8 non-profit SPV</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] md:text-5xl">Let&rsquo;s build what&rsquo;s next.</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525B]">
            Connect with MECF to explore engineering capabilities, testing infrastructure, and
            collaboration opportunities at MIDC Bhosari, Pune.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <button type="button" onClick={() => onNavigate('contact')} className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B162C]">
              Get in touch <span aria-hidden="true">&rarr;</span>
            </button>
            <a
              href="tel:+919975606686"
              className="text-sm font-semibold text-[#0B162C] underline decoration-[#E5E5E0] underline-offset-[6px] hover:decoration-[#D88A45]"
            >
              Call +91 99756 06686
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
