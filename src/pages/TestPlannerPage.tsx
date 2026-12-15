import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Pencil, RotateCcw } from 'lucide-react';
import {
  COMPLIANCE_STANDARDS,
  INDUSTRY_SECTORS,
  TESTING_VERTICALS,
  type ComplianceStandard,
  type TestingVertical,
} from '../data/konkData';
import { SECTOR_ICONS } from '../components/IndustryMatrix';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface TestPlannerPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

type StageId = TestingVertical['id'];
type TimelineId = 'urgent' | 'month' | 'exploring';

// Same accent-per-vertical system as HomePage's journey section (STAGE_ACCENT),
// duplicated locally per this site's existing convention (Home and Services
// already each keep their own local lifecycle-order/accent constants).
const STAGE_ACCENT: Record<StageId, string> = {
  simulation: 'var(--mecf-amber)',
  measurement: 'var(--mecf-cyan)',
  safety: 'var(--mecf-cold)',
  emc: 'var(--mecf-amber-bright)',
};

// Each prompt restates that vertical's own verified blurb/riskNote as a
// visitor-facing question choice — no new technical claim is introduced here.
const STAGE_PROMPTS: { id: StageId; label: string; detail: string }[] = [
  {
    id: 'simulation',
    label: 'Early design & simulation',
    detail: 'Still refining the schematic or layout, before copper is cut.',
  },
  {
    id: 'measurement',
    label: 'Prototype built, debugging EMI',
    detail: 'Hardware exists; chasing an EMI/RF peak before a formal chamber slot.',
  },
  {
    id: 'safety',
    label: 'Pre-production, need robustness proof',
    detail: 'Verifying climatic, ingress and vibration resilience before tooling locks.',
  },
  {
    id: 'emc',
    label: 'Ready for final certification',
    detail: 'Design is stable; need a NABL-accredited EMI/EMC test report.',
  },
];

// Display-only lifecycle sequence, matching the same order already used on
// Home (LIFECYCLE_ORDER) and Services (STAGE_ORDER): design → pre-compliance
// → environmental → EMC.
const NEXT_STAGE: Record<StageId, StageId | null> = {
  simulation: 'measurement',
  measurement: 'safety',
  safety: 'emc',
  emc: null,
};

const TIMELINE_OPTIONS: { id: TimelineId; label: string; detail: string }[] = [
  { id: 'urgent', label: 'This week', detail: 'Flagged to coordination as a priority slot request.' },
  { id: 'month', label: 'Within a month', detail: 'Standard scheduling against current chamber bookings.' },
  { id: 'exploring', label: 'Just exploring options', detail: 'No slot request yet — scoping only.' },
];

const STEP_LABELS = ['Product', 'Stage', 'Timeline', 'Plan'];

// Matches each sector's own already-approved `standards` field (e.g. "BIS CRS
// · CE · FCC") against the site's single COMPLIANCE_STANDARDS reference list,
// so Step 04 only ever shows a standard that both (a) the sector already
// claims and (b) MECF's own standards data documents in full. A token with no
// match is shown as a plain label with no invented detail.
function matchStandards(standardsField: string): { matched: ComplianceStandard[]; tokens: string[] } {
  const tokens = standardsField
    .split('·')
    .map((t) => t.trim())
    .filter(Boolean);
  const matched: ComplianceStandard[] = [];
  const seen = new Set<string>();
  for (const token of tokens) {
    for (const standard of COMPLIANCE_STANDARDS) {
      if (!seen.has(standard.code) && standard.code.includes(token)) {
        matched.push(standard);
        seen.add(standard.code);
      }
    }
  }
  return { matched, tokens };
}

export function TestPlannerPage({ onNavigate, onEnquireWithNote }: TestPlannerPageProps) {
  const [step, setStep] = useState(0);
  const [sectorId, setSectorId] = useState<string | null>(null);
  const [stageId, setStageId] = useState<StageId | null>(null);
  const [timeline, setTimeline] = useState<TimelineId | null>(null);
  const wizardRef = useRef<HTMLDivElement>(null);

  const heroRef = useReveal<HTMLDivElement>({ y: 20 });
  const heroPanelRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 14, stagger: 0.07 });
  const panelRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.04, duration: 0.5 });

  const sector = INDUSTRY_SECTORS.find((s) => s.id === sectorId) ?? null;
  const vertical = stageId ? (TESTING_VERTICALS.find((v) => v.id === stageId) ?? null) : null;
  const nextStageId = stageId ? NEXT_STAGE[stageId] : null;
  const nextVertical = nextStageId ? (TESTING_VERTICALS.find((v) => v.id === nextStageId) ?? null) : null;
  const timelineOption = TIMELINE_OPTIONS.find((t) => t.id === timeline) ?? null;
  const standardsMatch = sector ? matchStandards(sector.standards) : null;

  function reset() {
    setStep(0);
    setSectorId(null);
    setStageId(null);
    setTimeline(null);
  }

  function goToStep(target: number) {
    setStep(target);
    wizardRef.current?.scrollIntoView({ block: 'start' });
  }

  function buildNote() {
    const parts = [
      `Test planner result`,
      sector ? `Product/sector: ${sector.title} (${sector.standards})` : null,
      vertical ? `Development stage: ${vertical.title} — ${vertical.partner}` : null,
      timelineOption ? `Timeline: ${timelineOption.label}` : null,
      sector ? `Suggested scope: ${sector.scope.join(', ')}` : null,
    ].filter(Boolean);
    return parts.join('. ');
  }

  return (
    <div className="pb-16 bg-white text-[var(--mecf-ink)]">
      {/* Hero */}
      <section
        ref={heroRef}
        className="bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={heroPanelRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div data-reveal-item className="lg:col-span-7">
              <p className="font-mono text-xs text-[var(--mecf-blueprint-active)]">MECF / Test planner</p>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
              >
                Find the right test for your product.
              </h1>
              <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[var(--mecf-muted)]">
                Answer a few questions about your product, development stage and testing requirements.
                Get a suggested test plan drawn from MECF&rsquo;s facility data.
              </p>
              <button
                type="button"
                onClick={() => wizardRef.current?.scrollIntoView({ block: 'start' })}
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
              >
                <span>Start planning</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Compact four-step preview — doubles as the "lab visual": a
                restrained schematic of the assessment flow rather than a
                stock photo competing with the real facility photography used
                elsewhere on the site. */}
            <div data-reveal-item className="lg:col-span-5">
              <div className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
                <span className="font-mono text-[11px] text-[var(--mecf-muted)]">Assessment flow</span>
                <div className="mt-4 space-y-0">
                  {STEP_LABELS.map((label, idx) => (
                    <div key={label} className="relative flex items-start gap-3 pb-5 last:pb-0">
                      {idx < STEP_LABELS.length - 1 && (
                        <span
                          className="absolute left-[11px] top-6 bottom-0 w-px bg-[var(--mecf-blueprint-border)]"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-bold"
                        style={{
                          borderColor: 'var(--mecf-blueprint-active)',
                          color: 'var(--mecf-blueprint-active)',
                          backgroundColor: 'white',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--mecf-ink)] pt-0.5">{label}</span>
                    </div>
                  ))}
                </div>
                <div className="freq-sweep mt-2 h-px w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={wizardRef} className="py-14 md:py-20 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          {/* Step progress */}
          <div className="flex items-center gap-3 mb-8" aria-label="Planner progress">
            {STEP_LABELS.map((label, idx) => {
              const isCompleted = idx < step;
              const isActive = idx === step;
              const canJumpBack = idx < step;
              return (
                <div key={label} className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={!canJumpBack}
                    onClick={() => canJumpBack && goToStep(idx)}
                    className="flex items-center gap-2 font-mono text-[11px] disabled:cursor-default cursor-pointer"
                    style={{ color: isCompleted || isActive ? 'var(--mecf-blueprint-active)' : 'var(--mecf-muted)' }}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--mecf-cyan)' }} />
                    ) : (
                      <span
                        className="h-1.5 w-1.5 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor: isActive ? 'var(--mecf-blueprint-active)' : 'var(--mecf-blueprint-border)',
                        }}
                      />
                    )}
                    {String(idx + 1).padStart(2, '0')} {label}
                  </button>
                  {idx < STEP_LABELS.length - 1 && (
                    <span
                      className="h-px w-6 transition-colors duration-300"
                      style={{ backgroundColor: isCompleted ? 'var(--mecf-cyan)' : 'var(--mecf-blueprint-border)' }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div key={step} ref={panelRef}>
            {step === 0 && (
              <div data-reveal-item>
                <h2 className="font-display text-xl font-bold text-[var(--mecf-ink)]">What&rsquo;s your product?</h2>
                <p className="mt-1 text-sm text-[var(--mecf-muted)]">Pick the sector closest to what you&rsquo;re building.</p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {INDUSTRY_SECTORS.map((s) => {
                    const Icon = SECTOR_ICONS[s.id];
                    const selected = sectorId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setSectorId(s.id);
                          setStep(1);
                        }}
                        className="card-interactive text-left border bg-white p-4 cursor-pointer transition-colors duration-150"
                        style={{
                          borderColor: selected ? 'var(--mecf-blueprint-active)' : 'var(--mecf-blueprint-border)',
                          backgroundColor: selected ? 'var(--mecf-blueprint-bg)' : 'white',
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-mono text-[10px] text-[var(--mecf-muted)]">{s.index}</span>
                          {Icon && <Icon className="h-4 w-4 text-[var(--mecf-blueprint-active)]" aria-hidden="true" />}
                        </div>
                        <p className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">
                          {s.title}
                        </p>
                        <p className="mt-1 text-[11px] text-[var(--mecf-muted)]">{s.standards}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div data-reveal-item>
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--mecf-muted)] hover:text-[var(--mecf-blueprint-active)] transition-colors cursor-pointer mb-4"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <h2 className="font-display text-xl font-bold text-[var(--mecf-ink)]">
                  Where are you in development?
                </h2>
                <p className="mt-1 text-sm text-[var(--mecf-muted)]">This decides which MECF facility fits best right now.</p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {STAGE_PROMPTS.map((prompt) => {
                    const selected = stageId === prompt.id;
                    return (
                      <button
                        key={prompt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setStageId(prompt.id);
                          setStep(2);
                        }}
                        className="card-interactive text-left border bg-white p-5 cursor-pointer"
                        style={{
                          borderColor: selected ? STAGE_ACCENT[prompt.id] : 'var(--mecf-blueprint-border)',
                          backgroundColor: selected ? 'var(--mecf-blueprint-bg)' : 'white',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.borderColor = STAGE_ACCENT[prompt.id])}
                        onMouseLeave={(e) => {
                          if (!selected) e.currentTarget.style.borderColor = 'var(--mecf-blueprint-border)';
                        }}
                      >
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: STAGE_ACCENT[prompt.id] }}
                        />
                        <p className="mt-2 font-display text-base font-bold text-[var(--mecf-ink)]">{prompt.label}</p>
                        <p className="mt-1.5 text-xs text-[var(--mecf-muted)] leading-relaxed">{prompt.detail}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div data-reveal-item>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--mecf-muted)] hover:text-[var(--mecf-blueprint-active)] transition-colors cursor-pointer mb-4"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <h2 className="font-display text-xl font-bold text-[var(--mecf-ink)]">When do you need this done?</h2>
                <p className="mt-1 text-sm text-[var(--mecf-muted)]">Helps our coordination team prioritize your enquiry.</p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {TIMELINE_OPTIONS.map((t) => {
                    const selected = timeline === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setTimeline(t.id);
                          setStep(3);
                        }}
                        className="card-interactive text-left border bg-white px-5 py-4 cursor-pointer"
                        style={{
                          borderColor: selected ? 'var(--mecf-blueprint-active)' : 'var(--mecf-blueprint-border)',
                          backgroundColor: selected ? 'var(--mecf-blueprint-bg)' : 'white',
                        }}
                      >
                        <p className="text-sm font-semibold text-[var(--mecf-ink)]">{t.label}</p>
                        <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">{t.detail}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && sector && vertical && (
              <div data-reveal-item>
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <p className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Based on your answers</p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[var(--mecf-ink)]">
                      Your suggested test plan
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--mecf-muted)] hover:text-[var(--mecf-blueprint-active)] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Start over</span>
                  </button>
                </div>

                {/* A. Product summary */}
                <div className="mt-8 border border-[var(--mecf-blueprint-border)] bg-white p-6">
                  <span className="font-mono text-[11px] text-[var(--mecf-muted)]">A &middot; Product summary</span>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <SummaryField label="Product category" value={sector.title} onEdit={() => goToStep(0)} />
                    <SummaryField label="Development stage" value={vertical.title} onEdit={() => goToStep(1)} />
                    <SummaryField
                      label="Testing timeline"
                      value={timelineOption?.label ?? '—'}
                      onEdit={() => goToStep(2)}
                    />
                  </div>
                </div>

                {/* B. Recommended testing pathway */}
                <div className="mt-6 border bg-white p-6" style={{ borderColor: STAGE_ACCENT[vertical.id] }}>
                  <span className="font-mono text-[11px] font-semibold" style={{ color: STAGE_ACCENT[vertical.id] }}>
                    B &middot; Recommended testing pathway
                  </span>

                  <div className="mt-4 relative pl-8">
                    <span
                      className="absolute left-[11px] top-7 bottom-7 w-px"
                      style={{ backgroundColor: 'var(--mecf-blueprint-border)' }}
                      aria-hidden="true"
                    />
                    <div className="relative">
                      <span
                        className="absolute -left-8 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] font-bold"
                        style={{ borderColor: STAGE_ACCENT[vertical.id], color: STAGE_ACCENT[vertical.id] }}
                      >
                        {vertical.index}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--mecf-ink)]">{vertical.title}</h3>
                      <p className="mt-0.5 text-xs text-[var(--mecf-muted)]">{vertical.partner}</p>
                      <p className="mt-2 text-sm text-[var(--mecf-muted)] leading-relaxed">{vertical.blurb}</p>
                      <p
                        className="mt-3 border-l-2 px-3 py-2.5 text-xs leading-relaxed"
                        style={{ borderColor: STAGE_ACCENT[vertical.id], backgroundColor: 'var(--mecf-blueprint-bg)', color: 'var(--mecf-muted)' }}
                      >
                        <span className="font-semibold text-[var(--mecf-ink)]">Why this stage: </span>
                        {vertical.riskNote}
                      </p>
                    </div>

                    {nextVertical && (
                      <div className="relative mt-6">
                        <span
                          className="absolute -left-8 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] font-bold"
                          style={{ borderColor: 'var(--mecf-blueprint-border)', color: 'var(--mecf-muted)' }}
                        >
                          {nextVertical.index}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--mecf-muted)]">Natural next stage</span>
                        <p className="mt-1 text-sm font-semibold text-[var(--mecf-ink)]">{nextVertical.title}</p>
                        <p className="mt-0.5 text-xs text-[var(--mecf-muted)]">{nextVertical.partner}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* C. Facility mapping */}
                  <div className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
                    <span className="font-mono text-[11px] text-[var(--mecf-muted)]">C &middot; Facility mapping</span>
                    <p className="mt-2 text-sm text-[var(--mecf-ink)] font-semibold">{vertical.partner}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {vertical.platforms.map((item) => (
                        <span
                          key={item}
                          className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--mecf-ink)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <ul className="mt-4 space-y-1.5">
                      {vertical.details.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                          <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" style={{ color: 'var(--mecf-cyan)' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* D. Applicable standards */}
                  <div className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
                    <span className="font-mono text-[11px] text-[var(--mecf-muted)]">D &middot; Applicable standards</span>
                    <p className="mt-2 text-xs text-[var(--mecf-muted)]">For {sector.title}</p>
                    {standardsMatch && standardsMatch.matched.length > 0 ? (
                      <ul className="mt-3 space-y-3">
                        {standardsMatch.matched.map((std) => (
                          <li key={std.code} className="border-l-2 pl-3" style={{ borderColor: 'var(--mecf-blueprint-active)' }}>
                            <p className="font-display text-sm font-bold text-[var(--mecf-ink)]">{std.code}</p>
                            <p className="mt-0.5 text-[11px] text-[var(--mecf-muted)]">{std.scope}</p>
                            <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">{std.description}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {standardsMatch?.tokens.map((token) => (
                            <span
                              key={token}
                              className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--mecf-ink)]"
                            >
                              {token}
                            </span>
                          ))}
                        </div>
                        <p className="mt-3 text-xs text-[var(--mecf-muted)] leading-relaxed">
                          Contact MECF for exact standard applicability to your product.
                        </p>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => onNavigate('compliance')}
                      className="mt-4 text-xs font-semibold text-[var(--mecf-blueprint-active)] hover:underline cursor-pointer"
                    >
                      View full compliance standards &rarr;
                    </button>
                  </div>
                </div>

                {/* E. Next steps */}
                <div className="mt-6 border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-6">
                  <span className="font-mono text-[11px] text-[var(--mecf-muted)]">E &middot; Next steps</span>
                  <p className="mt-2 text-sm text-[var(--mecf-muted)] leading-relaxed max-w-2xl">
                    Send this test plan to MECF&rsquo;s coordination team to confirm facility availability and
                    get a formal quote, or keep refining your answers first.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onEnquireWithNote(buildNote())}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                    >
                      <span>Enquire about this test plan</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(0)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit answers</span>
                    </button>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Start again</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer"
                    >
                      <span>Explore full facility catalogue</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function SummaryField({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-[var(--mecf-muted)]">{label}</span>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${label.toLowerCase()}`}
          className="text-[var(--mecf-muted)] hover:text-[var(--mecf-blueprint-active)] transition-colors cursor-pointer"
        >
          <Pencil className="h-3 w-3" />
        </button>
      </div>
      <p className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">{value}</p>
    </div>
  );
}
