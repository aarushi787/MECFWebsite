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
      {/* Section 01 — Cinematic hero: PCB -> laboratory -> MECF facility */}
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
      <section ref={aboutRef} aria-label="About MECF — how MECF came to be" className="bg-[#F8FAFC] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div data-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
                About MECF
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B162C] md:text-4xl">
                A shared vision. A unified engineering ecosystem.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#0B162C] cursor-pointer"
            >
              <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-[#0B162C]">
                Learn more
              </span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </button>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 border-t border-[#CBD5E1] pt-8 md:grid-cols-5 md:gap-6">
            {GOVERNANCE_TIMELINE.map((step, idx) => (
              <li
                key={step.yr}
                data-reveal
                className="md:border-l md:border-[#CBD5E1] md:pl-6 first:md:border-l-0 first:md:pl-0"
              >
                <span className="font-mono text-xs text-[#477B60]">0{idx + 1}</span>
                <p className="mt-2 font-display text-lg font-bold text-[#0B162C]">{step.yr}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ComplianceTeaserSection onNavigate={onNavigate} />

      {/* Section 07 — Final CTA on the muted lab surface, just above the navy footer */}
      <section aria-label="Let's build what's next" className="relative border-t border-[var(--lab-border)] bg-[var(--lab-muted-surface)] py-20 md:py-28">
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--lab-amber-text)]">
            Section&nbsp;8 Non-Profit SPV
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--lab-ink)] md:text-5xl">
            Let&rsquo;s build what&rsquo;s next.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--lab-body)]">
            Connect with MECF to explore engineering capabilities, testing infrastructure, and
            collaboration opportunities at MIDC Bhosari, Pune.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[var(--lab-amber)] px-7 py-3.5 text-sm font-semibold text-[var(--lab-ink)] transition-[filter] hover:brightness-110 cursor-pointer"
            >
              Get in touch <span aria-hidden="true">&rarr;</span>
            </button>
            <a
              href="tel:+919975606686"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--lab-ink)] transition-colors hover:bg-white/60"
            >
              Call +91 99756 06686
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
