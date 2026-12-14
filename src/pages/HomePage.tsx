import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Phone, CheckCircle2 } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  ASSETS,
  CHAMBER_SPECS,
  PARTNER_PROFILES,
  TESTING_VERTICALS,
} from '../data/konkData';
import { useCountUpOnView, useReveal, useStaggerReveal } from '../engine/reveal';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const PILLARS = [
  { n: '01', label: 'Pay-per-use', note: 'Hourly, daily and project-based slots under Section 8 non-profit guidelines.' },
  { n: '02', label: 'Global acceptance', note: 'Accredited testing recognized for BIS CRS, CE, FCC, CISPR, IEC and MIL-STD.' },
  { n: '03', label: 'Zero capex', note: 'Access high-capital chambers, shakers and simulation suites on demand.' },
  { n: '04', label: 'One roof', note: 'Simulate, debug, screen and certify in Pune without overseas shipping delays.' },
];

// The brief's engineering-lifecycle sequence: virtual prototyping through final
// certification. TESTING_VERTICALS is stored safety→emc→measurement→simulation;
// this reorders the display only, the underlying ids/data are untouched.
const LIFECYCLE_ORDER: Array<(typeof TESTING_VERTICALS)[number]['id']> = [
  'simulation',
  'measurement',
  'safety',
  'emc',
];

// Journey-of-a-board step copy: verticals 1–4 draw their meta pairs straight from
// TESTING_VERTICALS/CHAMBER_SPECS verified facts; step 5 is a synthesized outcome
// step using only facts already verified elsewhere on the site (STANDARDS_LOOKUP,
// the footer's "NABL ISO/IEC 17025 Accredited" line) — no new claim is introduced.
// `tag` and `visible` are restatements of each vertical's own verified `riskNote`
// (the consequence of skipping the step, reframed as what the step itself reveals).
const JOURNEY_META: Record<
  (typeof TESTING_VERTICALS)[number]['id'],
  { tag: string; visible: string; metaA: [string, string]; metaB: [string, string]; ctaLabel: string; note: string }
> = {
  simulation: {
    tag: 'EM Field Mapping',
    visible: 'Reveals current-loop bottlenecks and thermal hotspots before copper is etched.',
    metaA: ['Toolchain', 'Ansys · PCB / FPGA / EDA'],
    metaB: ['Outcome', 'Fewer board respins'],
    ctaLabel: 'Schedule design & virtual validation slot',
    note: 'Design & virtual validation enquiry: Ansys 3D EM, PCB / FPGA / EDA (3D Engineering Automation LLP)',
  },
  measurement: {
    tag: 'Near-Field Scan',
    visible: 'Finds and fixes EMI peaks on the bench before they cost a second paid chamber slot.',
    metaA: ['Capabilities', 'Pre-Compliance EMI · RF'],
    metaB: ['Focus', 'Find problems early'],
    ctaLabel: 'Schedule pre-compliance & rework bench slot',
    note: 'Pre-compliance & rework bench enquiry: near-field RF, SMT / BGA rework (Cyronics Instruments Pvt. Ltd.)',
  },
  emc: {
    tag: 'Chamber Sweep',
    visible: 'Confirms radiated/conducted emissions and immunity margins before certification is booked overseas.',
    metaA: ['Frequency span', '9 kHz – 40 GHz'],
    metaB: ['Chamber class', '10m Semi-Anechoic'],
    ctaLabel: 'Schedule 10m semi-anechoic chamber slot',
    note: 'Full-compliance EMI/EMC enquiry: 10m semi-anechoic chamber (TÜV Rheinland India)',
  },
  safety: {
    tag: 'Climatic Stress',
    visible: 'Surfaces thermal-cycle solder fatigue and resonance risk before tooling is locked.',
    metaA: ['Climatic / IP', '-70°C to +180°C · IP68'],
    metaB: ['Vibration', '3.5T · 5–3000 Hz'],
    ctaLabel: 'Schedule climatic, IP & vibration floors slot',
    note: 'Climatic, IP & vibration enquiry: thermal cycling, ingress protection, 3.5-Ton shaker (MECF environmental & mechanical labs)',
  },
};

// One accent per stage, drawn from the site's own established tokens (the same
// amber/cold-blue/amber-bright already used for these verticals' material
// signatures on the Services page) so the journey reads as five distinct stages
// instead of one repeated green, without inventing a new palette.
const STAGE_ACCENT: Record<(typeof TESTING_VERTICALS)[number]['id'] | 'outcome', string> = {
  simulation: 'var(--mecf-amber)',
  measurement: 'var(--mecf-cyan)',
  safety: 'var(--mecf-cold)',
  emc: 'var(--mecf-amber-bright)',
  outcome: 'var(--mecf-cyan)',
};

const JOURNEY_OUTCOME_STEP = {
  tag: 'Certified Pass',
  stageLabel: 'Step 05 · Global market access',
  title: 'Global market access',
  partner: 'NABL ISO/IEC 17025 Accredited Output',
  blurb:
    'Leave MIDC Bhosari with NABL-accredited test reports recognized for BIS CRS, CE marking, FCC, CISPR, IEC and MIL-STD approvals — without shipping prototypes overseas.',
  visible: 'Turns validated test telemetry into a NABL-accredited, globally recognized certification report.',
  metaA: ['Accreditation', 'NABL ISO/IEC 17025'] as [string, string],
  metaB: ['Marks supported', 'BIS · CE · FCC · MIL-STD'] as [string, string],
  ctaLabel: 'View compliance standards',
};

const STANDARDS_LOOKUP = [
  { sector: 'Automotive & EV', standards: 'CISPR 25, ISO 16750' },
  { sector: 'Defense & aerospace', standards: 'MIL-STD-461, MIL-STD-810G, JSS 55555' },
  { sector: 'Consumer & IT', standards: 'BIS CRS, CE, FCC' },
  { sector: 'Medical', standards: 'IEC 60601' },
];

const PARTNER_LOGOS: Record<string, string> = {
  tuv: ASSETS.partnerTuv,
  cyronics: ASSETS.partnerCyronics,
  '3d-eng': ASSETS.partner3D,
  mccia: ASSETS.institutionalMccia,
  'meity-gom': ASSETS.institutionalMeity,
};

// Verified facts only: 4 floors (GOVERNANCE_TIMELINE "Facility"), 10 industry
// segments (INDUSTRY_SECTORS.length), 3 technical operating partners
// (OPERATING_PARTNERS.length), ₹0 capex (CORE_ADVANTAGES "Pay-Per-Use").
const INFRA_METRICS: { target: number; label: string; format: (n: number) => string }[] = [
  { target: 4, label: 'Floors of testing infrastructure', format: (n) => String(n).padStart(2, '0') },
  { target: 10, label: 'Industry segments served', format: (n) => String(n).padStart(2, '0') },
  { target: 3, label: 'Technical operating partners', format: (n) => String(n).padStart(2, '0') },
  { target: 0, label: 'Individual capex — pay-per-use', format: (n) => `₹${n}` },
];

const TRUST_BADGES = [
  'Section 8 non-profit SPV',
  'MeitY EMC Scheme',
  'NABL ISO/IEC 17025 accredited',
];

// Static schematic illustration for the Journey of a Board panel: a generic PCB
// outline (SMPS / DUT CORE / I/O blocks, corner mounting holes, field-probe
// arrows) rendered once and reused across all five steps — purely illustrative,
// not a claim about any specific board.
function JourneyDiagram() {
  return (
    <svg viewBox="0 0 320 220" className="w-full h-auto" aria-hidden="true">
      <g>
        <path d="M40 40 L40 20 M40 20 L30 28 M40 20 L50 28" stroke="var(--mecf-cyan)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M280 180 L280 200 M280 200 L270 192 M280 200 L290 192" stroke="var(--mecf-cyan)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>
      <rect x="30" y="50" width="260" height="120" rx="10" fill="none" stroke="var(--mecf-cyan)" strokeWidth="1.5" />
      {[
        [40, 60],
        [280, 60],
        [40, 160],
        [280, 160],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="none" stroke="var(--mecf-cyan)" strokeWidth="1.2" />
      ))}
      <rect x="55" y="85" width="44" height="50" rx="4" fill="none" stroke="var(--mecf-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="77" y="113" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--mecf-muted)">
        SMPS
      </text>
      <circle cx="160" cy="110" r="34" fill="none" stroke="var(--mecf-cyan)" strokeWidth="1.8" />
      <text x="160" y="108" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--mecf-ink)">
        DUT
      </text>
      <text x="160" y="119" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--mecf-ink)">
        CORE
      </text>
      <rect x="226" y="85" width="40" height="50" rx="4" fill="none" stroke="var(--mecf-muted)" strokeWidth="1.2" />
      <text x="246" y="113" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--mecf-muted)">
        I/O
      </text>
      <path d="M99 100 L126 100" stroke="var(--mecf-cyan)" strokeWidth="1.2" fill="none" />
      <path d="M194 100 L226 100" stroke="var(--mecf-cyan)" strokeWidth="1.2" fill="none" />
      <path d="M160 144 L160 160 L99 160 L99 135" stroke="var(--mecf-cyan)" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

function MetricTile({ target, label, format }: { target: number; label: string; format: (n: number) => string }) {
  const { ref, value } = useCountUpOnView<HTMLDivElement>(target);
  return (
    <div ref={ref} className="px-4 py-6">
      <p className="font-display text-3xl md:text-4xl font-bold tabular-nums text-[var(--mecf-ink)]">
        {format(value)}
      </p>
      <p className="mt-1 text-[13px] leading-tight text-[var(--mecf-muted)]">{label}</p>
    </div>
  );
}

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  const heroTextRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.8 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.8, delay: 0.15, start: 'top 95%' });
  const pillarsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const trustStripRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 12, stagger: 0.05 });
  const metricsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const lifecycleRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.08 });
  const matrixRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const consortiumRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.06 });

  const lifecycleVerticals = LIFECYCLE_ORDER.map((id) => TESTING_VERTICALS.find((v) => v.id === id)).filter(
    (v): v is (typeof TESTING_VERTICALS)[number] => Boolean(v)
  );

  const journeySteps = [
    ...lifecycleVerticals.map((v, idx) => ({
      id: v.id as (typeof TESTING_VERTICALS)[number]['id'] | 'outcome',
      stageLabel: `Step 0${idx + 1} · ${v.title}`,
      title: v.title,
      partner: v.partner,
      blurb: v.blurb,
      tag: JOURNEY_META[v.id].tag,
      visible: JOURNEY_META[v.id].visible,
      metaA: JOURNEY_META[v.id].metaA,
      metaB: JOURNEY_META[v.id].metaB,
      ctaLabel: JOURNEY_META[v.id].ctaLabel,
      onAction: () => onEnquireWithNote(JOURNEY_META[v.id].note),
    })),
    {
      id: 'outcome' as (typeof TESTING_VERTICALS)[number]['id'] | 'outcome',
      ...JOURNEY_OUTCOME_STEP,
      onAction: () => onNavigate('compliance'),
    },
  ];

  const [journeyStep, setJourneyStep] = useState(0);
  const journeyCardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = journeyCardRefs.current.findIndex((el) => el === visible.target);
          if (idx !== -1) setJourneyStep(idx);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.25, 0.5, 0.75] }
    );
    journeyCardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeJourneyStep = journeySteps[journeyStep];
  const scrollToJourneyStep = (idx: number) => {
    journeyCardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="pb-16">
      {/* Monumental architectural hero — the chamber photo as the one bright, full-bleed element */}
      <section className="relative overflow-hidden bg-[var(--mecf-ink)]">
        <div ref={heroImageRef} className="relative h-[560px] md:h-[680px] w-full">
          <ResilientImage
            src={ASSETS.anechoicChamber}
            alt="10m semi-anechoic EMI/EMC chamber at the MECF facility, MIDC Bhosari"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[var(--mecf-ink)]/92 via-[var(--mecf-ink)]/55 to-[var(--mecf-ink)]/10"
          />
          <div className="freq-sweep absolute inset-x-0 bottom-0 h-px" />

          <div ref={heroTextRef} className="absolute inset-0 flex flex-col justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
              <span className="font-mono text-xs text-white/70">10m semi-anechoic chamber · 9 kHz to 40 GHz</span>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-white text-balance max-w-3xl"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)', lineHeight: 1.04 }}
              >
                Compliance testing without the overseas queue.
              </h1>
              <p className="mt-5 max-w-xl text-base md:text-lg text-white/80 leading-relaxed">
                India&rsquo;s MeitY-approved Common Facility Centre, booked by the hour or day, zero capex.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onEnquireWithNote('Book a lab or chamber slot')}
                  className="whitespace-nowrap rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:brightness-95 transition-[filter] cursor-pointer"
                >
                  Book lab or chamber slot
                </button>
                <a
                  href="tel:+919975606686"
                  className="whitespace-nowrap inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call +91 99756 06686
                </a>
              </div>
            </div>
          </div>

          <p className="absolute bottom-4 right-4 font-mono text-[11px] text-white/60">
            Operated with TÜV Rheinland India
          </p>
        </div>

        <div className="bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <h2 className="sr-only">Why book through MECF</h2>
            {/* 4-column numbered pillar bar */}
            <div
              ref={pillarsRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--mecf-blueprint-line)] py-8"
            >
              {PILLARS.map((p) => (
                <div key={p.n} data-reveal-item className="lg:px-6 first:lg:pl-0 py-4 lg:py-0">
                  <span className="font-mono text-xs text-[var(--mecf-muted)]">{p.n} /</span>
                  <h3 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">{p.label}</h3>
                  <p className="mt-1.5 text-xs text-[var(--mecf-muted)] leading-relaxed">{p.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip — institutional accreditation, reusing facts already verified in the footer */}
      <section className="py-6 bg-white border-b border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div
            ref={trustStripRef}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center"
          >
            {TRUST_BADGES.map((badge) => (
              <span key={badge} data-reveal-item className="inline-flex items-center gap-1.5 text-xs text-[var(--mecf-muted)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--mecf-blueprint-active)]" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure metrics */}
      <section aria-label="MECF infrastructure at a glance" className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-warm)]">
        <div
          ref={metricsRef}
          className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[var(--mecf-blueprint-line)] px-4 sm:px-8 md:grid-cols-4"
        >
          {INFRA_METRICS.map((metric) => (
            <div key={metric.label} data-reveal-item>
              <MetricTile {...metric} />
            </div>
          ))}
        </div>
      </section>

      {/* Journey of a board: five stages under one roof */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs text-[var(--mecf-muted)]">Journey of a board — five stages under one roof</span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
                From raw schematic to NABL-certified hardware without leaving Pune
              </h2>
              <p className="mt-3 text-sm text-[var(--mecf-muted)] leading-relaxed">
                Step through how a single PCB moves across MECF's operating partners — from design
                validation to a globally accepted certification report.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="group whitespace-nowrap inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer shrink-0"
            >
              <span>Explore full facility catalogue</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </button>
          </div>

          <div ref={lifecycleRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sticky stage visual */}
            <div data-reveal-item className="lg:col-span-5 lg:sticky lg:top-28 h-max">
              <div
                className="border bg-white p-5 transition-colors duration-200"
                style={{ borderColor: `color-mix(in srgb, ${STAGE_ACCENT[activeJourneyStep.id]} 35%, transparent)` }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--mecf-ink)]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full motion-safe:animate-pulse motion-reduce:animate-none"
                      style={{ backgroundColor: STAGE_ACCENT[activeJourneyStep.id] }}
                    />
                    Stage {String(journeyStep + 1).padStart(2, '0')} / 05
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors duration-200"
                    style={{
                      borderColor: `color-mix(in srgb, ${STAGE_ACCENT[activeJourneyStep.id]} 40%, transparent)`,
                      backgroundColor: `color-mix(in srgb, ${STAGE_ACCENT[activeJourneyStep.id]} 10%, transparent)`,
                      color: STAGE_ACCENT[activeJourneyStep.id],
                    }}
                  >
                    {activeJourneyStep.tag}
                  </span>
                </div>

                <div className="mt-4 border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-4">
                  <JourneyDiagram />
                </div>

                <p className="mt-4 text-xs font-semibold text-[var(--mecf-ink)]">{activeJourneyStep.partner}</p>

                <div className="mt-2 border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-4">
                  <span className="font-mono text-[10px] text-[var(--mecf-muted)]">
                    What becomes visible
                  </span>
                  <p className="mt-1.5 text-xs text-[var(--mecf-ink)] leading-relaxed">{activeJourneyStep.visible}</p>
                </div>

                {/* Progress track */}
                <div
                  role="tablist"
                  aria-label="Jump to a journey stage"
                  className="mt-5 flex items-center justify-between"
                >
                  {journeySteps.map((step, idx) => (
                    <button
                      key={step.title}
                      type="button"
                      role="tab"
                      aria-selected={journeyStep === idx}
                      aria-label={`Stage ${idx + 1}: ${step.title}`}
                      onClick={() => scrollToJourneyStep(idx)}
                      className="group flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span
                        className="h-2 w-2 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor:
                            journeyStep === idx ? STAGE_ACCENT[step.id] : 'var(--mecf-blueprint-border)',
                        }}
                      />
                      <span
                        className="font-mono text-[10px] transition-colors duration-200"
                        style={{ color: journeyStep === idx ? STAGE_ACCENT[step.id] : 'var(--mecf-muted)' }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scrolling step cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {journeySteps.map((step, idx) => (
                <div
                  key={step.title}
                  ref={(el) => {
                    journeyCardRefs.current[idx] = el;
                  }}
                  data-reveal-item
                  className="border bg-white p-6 md:p-7 flex flex-col transition-colors duration-200"
                  style={{
                    borderColor: journeyStep === idx ? STAGE_ACCENT[step.id] : 'var(--mecf-blueprint-border)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px]" style={{ color: STAGE_ACCENT[step.id] }}>
                      {step.stageLabel}
                    </span>
                    <span className="rounded-full border border-[var(--mecf-blueprint-border)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--mecf-muted)]">
                      {step.partner}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--mecf-ink)] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--mecf-muted)] leading-relaxed">{step.blurb}</p>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-3">
                      <span className="font-mono text-[10px] text-[var(--mecf-muted)]">
                        {step.metaA[0]}
                      </span>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[var(--mecf-ink)]">{step.metaA[1]}</p>
                    </div>
                    <div className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-3">
                      <span className="font-mono text-[10px] text-[var(--mecf-muted)]">
                        {step.metaB[0]}
                      </span>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[var(--mecf-ink)]">{step.metaB[1]}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={step.onAction}
                    className="group mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold cursor-pointer self-start"
                    style={{ color: STAGE_ACCENT[step.id] }}
                  >
                    <span>{step.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key facility capabilities & standards matrix */}
      <section className="py-20 md:py-24 bg-[var(--mecf-blueprint-bg)] border-y border-[var(--mecf-blueprint-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="text-xs text-[var(--mecf-muted)]">Physical parameters</span>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
            Key facility capabilities
          </h2>

          <div ref={matrixRef} className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHAMBER_SPECS.map((c) => (
              <div
                key={c.id}
                data-reveal-item
                className="bg-white border border-[var(--mecf-blueprint-border)] p-5 flex flex-col"
              >
                <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">
                  {c.rangeLabel}: {c.rangeValue}
                </span>
                <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">{c.name}</h3>
                <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{c.description}</p>
                <p className="mt-auto pt-3 font-mono text-[10px] text-[var(--mecf-muted)]">{c.standards}</p>
              </div>
            ))}
          </div>

          {/* Standards quick-lookup */}
          <div className="mt-10 bg-white border border-[var(--mecf-blueprint-border)]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[var(--mecf-blueprint-line)]">
              <h3 className="font-display text-sm font-bold text-[var(--mecf-ink)]">
                Standards &amp; verticals quick-lookup
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('compliance')}
                className="group whitespace-nowrap inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-blueprint-active)] cursor-pointer"
              >
                <span>View applicable standards</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--mecf-blueprint-line)]">
              {STANDARDS_LOOKUP.map((row) => (
                <div key={row.sector} className="px-6 py-4">
                  <p className="text-sm font-semibold text-[var(--mecf-ink)]">{row.sector}</p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--mecf-muted)]">{row.standards}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-visibility consortium & institutional backbone */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="text-xs text-[var(--mecf-muted)]">The MECF consortium</span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
                Five partners, one unified facility
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('operating-partners')}
              className="group whitespace-nowrap inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer shrink-0"
            >
              <span>View operating partners &amp; scope</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </button>
          </div>

          <div ref={consortiumRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PARTNER_PROFILES.map((partner) => {
              const logo = PARTNER_LOGOS[partner.id];
              const isCompactLogo = partner.id === 'tuv' || partner.id === 'cyronics' || partner.id === '3d-eng';
              return (
                <div
                  key={partner.id}
                  data-reveal-item
                  className="rounded-xl bg-white border border-[var(--mecf-blueprint-border)] p-8 flex flex-col items-center text-center transition-colors duration-200 hover:border-[var(--mecf-blueprint-active)]"
                >
                  {logo && (
                    <div className="h-24 flex items-center justify-center">
                      <img
                        src={logo}
                        alt={partner.name}
                        className={`w-auto object-contain ${isCompactLogo ? 'max-h-24' : 'max-h-16'}`}
                      />
                    </div>
                  )}
                  <div className="mt-6 w-full border-t border-[var(--mecf-blueprint-border)]" />
                  <h3 className="mt-5 font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">
                    {partner.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--mecf-muted)]">
                    {partner.badge}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing lab enquiry & MIDC Bhosari location */}
      <section className="py-20 md:py-24 bg-[var(--mecf-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">
                Ready to schedule your lab slot or technical consultation?
              </h2>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onEnquireWithNote('General lab slot and consultation enquiry')}
                  className="rounded-lg border border-[var(--mecf-amber)] bg-[var(--mecf-amber)] px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Enquire now
                </button>
                <a
                  href="tel:+919975606686"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-white/50 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call +91 99756 06686
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-white/5 p-6 space-y-3">
                <p className="text-sm text-white/80 leading-relaxed">
                  MECF, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026, Maharashtra, India
                </p>
                <p className="text-sm text-white/80">
                  Phone: <a href="tel:+912029970416" className="font-mono text-white hover:underline">+91-20-29970416</a>
                  {' '}/ <a href="tel:+919975606686" className="font-mono text-white hover:underline">+91 99756 06686</a>
                </p>
                <p className="text-sm text-white/80">
                  Email: <a href="mailto:ceo@mecf.in" className="text-white hover:underline">ceo@mecf.in</a>
                  {' '}/ <a href="mailto:gm@mecf.in" className="text-white hover:underline">gm@mecf.in</a>
                </p>
                <p className="text-sm text-white/80">Monday &ndash; Friday: 09:00 AM &ndash; 05:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
