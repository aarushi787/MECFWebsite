import { useRef } from 'react';
import { QualityBeyondSection } from '../components/QualityBeyondSection';
import { FourTradesSection } from '../components/FourTradesSection';
import { ResilientImage } from '../components/ResilientImage';
import { FieldLineCursor } from '../components/FieldLineCursor';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { PromotedSupportedBy } from '../components/PromotedSupportedBy';
import { FacilityShowcase } from '../components/FacilityShowcase';
import { IndustriesSection } from '../components/IndustriesSection';
import { ContinuitySpine, type SpineNode } from '../components/ContinuitySpine';
import { ASSETS, CORE_ADVANTAGES, GOVERNANCE_TIMELINE, OPERATING_PARTNERS } from '../data/konkData';
import { useCountUpOnView, useReveal, useStaggerReveal } from '../engine/reveal';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const STATS_AT_A_GLANCE: { target: number; label: string; format: (n: number) => string }[] = [
  { target: 4, label: 'Floors of testing infrastructure', format: (n) => String(n).padStart(2, '0') },
  { target: 10, label: 'Industry segments served', format: (n) => String(n).padStart(2, '0') },
  { target: 3, label: 'Specialized operating partners', format: (n) => String(n).padStart(2, '0') },
  { target: 0, label: 'Individual capex — pay-per-use', format: (n) => `₹${n}` },
];

// Where each major section sits along the page, for the Continuity spine.
const SPINE_NODES: SpineNode[] = [
  { progress: 0.03, label: 'Power on' },
  { progress: 0.16, label: 'Facility showcase' },
  { progress: 0.27, label: 'Operating partners' },
  { progress: 0.42, label: 'Journey of a board' },
  { progress: 0.58, label: 'Testing verticals' },
  { progress: 0.74, label: 'Industries' },
  { progress: 0.97, label: 'Pass' },
];

function StatTile({ target, label, format }: { target: number; label: string; format: (n: number) => string }) {
  const { ref, value } = useCountUpOnView<HTMLDivElement>(target);

  return (
    <div ref={ref} className="px-3 py-7 sm:px-5">
      <p className="font-display text-3xl font-bold tabular-nums text-ink md:text-4xl">{format(value)}</p>
      <p className="mt-1 text-[13px] leading-tight text-muted">{label}</p>
    </div>
  );
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroTextRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.8 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.8, delay: 0.15, start: 'top 95%' });
  const statsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]');
  const partnersRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]');
  const timelineHeadingRef = useReveal<HTMLHeadingElement>();
  const timelineRef = useStaggerReveal<HTMLOListElement>('[data-reveal-item]');
  const advantagesHeadingRef = useReveal<HTMLDivElement>();
  const advantagesRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]');

  return (
    <div ref={pageRef} className="relative bg-paper text-ink">
      <ContinuitySpine nodes={SPINE_NODES} targetRef={pageRef} />

      {/* Hero — headline left, the real chamber photo right */}
      <section id="top" className="relative overflow-hidden border-b border-rule">
        <FieldLineCursor />

        <svg viewBox="0 0 200 120" className="pointer-events-none absolute -top-2 -left-2 hidden h-28 w-44 opacity-60 sm:block" aria-hidden="true">
          <path d="M0 60 H60 L80 30 H140" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" />
          <path d="M0 90 H40 L60 70 H120" fill="none" stroke="var(--color-rule)" strokeWidth="1.5" />
          <circle cx="140" cy="30" r="2.5" fill="var(--color-accent)" />
        </svg>
        <svg viewBox="0 0 200 120" className="pointer-events-none absolute -top-2 -right-2 hidden h-28 w-44 scale-x-[-1] opacity-60 sm:block" aria-hidden="true">
          <path d="M0 60 H60 L80 30 H140" fill="none" stroke="var(--color-success)" strokeWidth="1.5" />
          <path d="M0 90 H40 L60 70 H120" fill="none" stroke="var(--color-rule)" strokeWidth="1.5" />
          <circle cx="140" cy="30" r="2.5" fill="var(--color-success)" />
        </svg>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div ref={heroTextRef} className="lg:col-span-6">
            <span role="status" className="inline-flex items-center gap-2 rounded-pill border border-rule bg-paper-2 px-3.5 py-1.5 text-xs text-ink-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
              Live now at MIDC Bhosari: the 10m chamber is online
            </span>

            <h1
              className="mt-6 max-w-xl font-display font-bold tracking-display text-ink text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', lineHeight: 1.03 }}
            >
              Compliance testing without the overseas queue.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-2 md:text-lg">
              India&rsquo;s MeitY-approved Common Facility Centre, booked by the hour, no capex.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-card border border-ink bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink-2 cursor-pointer"
              >
                Book lab or chamber slot
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex min-h-[46px] items-center rounded-card border border-rule bg-transparent px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent-ink"
              >
                Call +91 99756 06686
              </a>
            </div>
          </div>

          <div ref={heroImageRef} className="lg:col-span-6">
            <div className="overflow-hidden rounded-card border border-rule bg-paper-2 p-2.5 shadow-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[9px] bg-ink">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="10m semi-anechoic EMI/EMC chamber at the MECF facility, MIDC Bhosari"
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2 rounded-md bg-ink/80 px-2.5 py-1 text-xs font-medium text-paper">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  <span>10m semi-anechoic chamber</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MECF at a Glance */}
      <section aria-label="MECF at a glance" className="border-y border-rule bg-paper">
        <div ref={statsRef} className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-rule px-4 sm:px-6 lg:px-10 md:grid-cols-4">
          {STATS_AT_A_GLANCE.map(({ target, label, format }) => (
            <div key={label} data-reveal-item>
              <StatTile target={target} label={label} format={format} />
            </div>
          ))}
        </div>
      </section>

      <FacilityShowcase />

      {/* Operating Partners */}
      <section aria-label="Operating partners" className="border-b border-rule bg-paper-2 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-center text-sm text-muted">Operated in partnership with three technical leaders.</p>

          <div ref={partnersRef} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {OPERATING_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                data-reveal-item
                className="flex items-center gap-3 rounded-card border border-rule bg-paper px-5 py-4 transition-colors hover:border-ink-2"
              >
                {partner.logo ? (
                  <ResilientImage src={partner.logo} alt={partner.name} className="h-8 w-auto max-w-[72px] shrink-0 object-contain" />
                ) : (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-ink">{partner.name}</div>
                  <div className="truncate text-xs text-muted">{partner.role.replace(/ · /g, ', ')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PromotedSupportedBy />

      <JourneyOfBoardSection onBookStage={onEnquireWithNote} />

      <div id="section-chambers">
        <FourTradesSection onEnquireTrade={onEnquireWithNote} />
      </div>

      <div id="home-intro">
        <QualityBeyondSection onExploreFacilities={() => onNavigate('services')} />
      </div>

      <IndustriesSection onSelectSectorForQuote={onEnquireWithNote} />

      {/* How MECF Came to Be */}
      <section aria-label="How MECF came to be" className="bg-paper py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <h2 ref={timelineHeadingRef} className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            How MECF came to be
          </h2>
          <ol ref={timelineRef} className="mt-10 grid grid-cols-1 gap-8 border-t border-rule pt-8 md:grid-cols-5 md:gap-6">
            {GOVERNANCE_TIMELINE.map((step, idx) => (
              <li key={step.yr} data-reveal-item className="md:border-l md:border-rule md:pl-6 first:md:border-l-0 first:md:pl-0">
                <span className="font-mono text-xs text-accent-ink">0{idx + 1}</span>
                <p className="mt-2 font-display text-lg font-bold text-ink">{step.yr}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Advantages + Closing CTA */}
      <section id="section-specs" className="bg-paper py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div ref={advantagesHeadingRef} className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
              Engineered to replace overseas testing dependencies
            </h2>
          </div>

          <div ref={advantagesRef} className="border-t border-b border-rule divide-y divide-rule">
            {CORE_ADVANTAGES.map((adv) => (
              <div key={adv.id} data-reveal-item className="grid grid-cols-1 md:grid-cols-12 gap-4 py-8 px-4 sm:px-6 items-baseline">
                <div className="md:col-span-5 flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-base font-bold text-ink">{adv.title}</h3>
                </div>
                <p className="md:col-span-7 text-sm text-muted leading-relaxed">{adv.caption}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-rule pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="text-xs text-muted">Section 8 non-profit SPV</p>
              <h3 className="mt-1 font-display text-2xl md:text-3xl font-bold text-ink">
                Ready to book your testing slot or enquire with us?
              </h3>
              <p className="mt-2 text-sm text-muted max-w-xl">
                Consult with our engineering desk at MIDC Bhosari. Walk-ins and sample drops welcome.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-card border border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-paper hover:bg-ink-2 transition-colors cursor-pointer"
              >
                Book a testing slot
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex items-center rounded-card border border-ink px-6 py-3.5 text-sm font-semibold text-ink hover:bg-ink/10 transition-colors"
              >
                Call +91 99756 06686
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
