import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { INDUSTRY_SECTORS, TESTING_VERTICALS, type TestingVertical } from '../data/konkData';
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

const TIMELINE_OPTIONS: { id: TimelineId; label: string }[] = [
  { id: 'urgent', label: 'This week' },
  { id: 'month', label: 'Within a month' },
  { id: 'exploring', label: 'Just exploring options' },
];

const STEP_LABELS = ['Product', 'Stage', 'Timeline', 'Plan'];

export function TestPlannerPage({ onNavigate, onEnquireWithNote }: TestPlannerPageProps) {
  const [step, setStep] = useState(0);
  const [sectorId, setSectorId] = useState<string | null>(null);
  const [stageId, setStageId] = useState<StageId | null>(null);
  const [timeline, setTimeline] = useState<TimelineId | null>(null);

  const heroRef = useReveal<HTMLDivElement>({ y: 20 });
  const panelRef = useReveal<HTMLDivElement>({ y: 16, duration: 0.5 });
  const resultRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.07 });

  const sector = INDUSTRY_SECTORS.find((s) => s.id === sectorId) ?? null;
  const vertical = stageId ? (TESTING_VERTICALS.find((v) => v.id === stageId) ?? null) : null;
  const nextStageId = stageId ? NEXT_STAGE[stageId] : null;
  const nextVertical = nextStageId ? (TESTING_VERTICALS.find((v) => v.id === nextStageId) ?? null) : null;
  const timelineLabel = TIMELINE_OPTIONS.find((t) => t.id === timeline)?.label ?? null;

  function reset() {
    setStep(0);
    setSectorId(null);
    setStageId(null);
    setTimeline(null);
  }

  function buildNote() {
    const parts = [
      `Test planner result`,
      sector ? `Product/sector: ${sector.title} (${sector.standards})` : null,
      vertical ? `Development stage: ${vertical.title} — ${vertical.partner}` : null,
      timelineLabel ? `Timeline: ${timelineLabel}` : null,
      sector ? `Suggested scope: ${sector.scope.join(', ')}` : null,
    ].filter(Boolean);
    return parts.join('. ');
  }

  return (
    <div className="pb-16 bg-white text-[var(--mecf-ink)]">
      {/* Light architectural header */}
      <section
        ref={heroRef}
        className="blueprint-grid bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-14 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <p className="font-mono text-xs text-[var(--mecf-blueprint-active)]">MECF / Test planner</p>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-3xl"
            style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
          >
            Find the right test for your product
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--mecf-muted)]">
            Answer three quick questions and get a suggested test plan drawn from MECF&rsquo;s own facility
            data &mdash; then enquire in one click.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          {/* Step progress */}
          <div className="flex items-center gap-3 mb-8" aria-label="Planner progress">
            {STEP_LABELS.map((label, idx) => (
              <div key={label} className="flex items-center gap-3">
                <span
                  className="flex items-center gap-2 font-mono text-[11px]"
                  style={{ color: idx <= step ? 'var(--mecf-blueprint-active)' : 'var(--mecf-muted)' }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-colors duration-200"
                    style={{
                      backgroundColor: idx <= step ? 'var(--mecf-blueprint-active)' : 'var(--mecf-blueprint-border)',
                    }}
                  />
                  {String(idx + 1).padStart(2, '0')} {label}
                </span>
                {idx < STEP_LABELS.length - 1 && (
                  <span className="h-px w-6 bg-[var(--mecf-blueprint-border)]" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div key={step} ref={panelRef}>
            {step === 0 && (
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--mecf-ink)]">What&rsquo;s your product?</h2>
                <p className="mt-1 text-sm text-[var(--mecf-muted)]">Pick the sector closest to what you&rsquo;re building.</p>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {INDUSTRY_SECTORS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSectorId(s.id);
                        setStep(1);
                      }}
                      className="text-left border border-[var(--mecf-blueprint-border)] bg-white p-4 transition-colors hover:border-[var(--mecf-blueprint-active)] cursor-pointer"
                    >
                      <span className="font-mono text-[10px] text-[var(--mecf-muted)]">{s.index}</span>
                      <p className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">
                        {s.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--mecf-muted)]">{s.standards}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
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
                  {STAGE_PROMPTS.map((prompt) => (
                    <button
                      key={prompt.id}
                      type="button"
                      onClick={() => {
                        setStageId(prompt.id);
                        setStep(2);
                      }}
                      className="text-left border bg-white p-5 transition-colors cursor-pointer"
                      style={{ borderColor: 'var(--mecf-blueprint-border)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = STAGE_ACCENT[prompt.id])}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--mecf-blueprint-border)')}
                    >
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: STAGE_ACCENT[prompt.id] }}
                      />
                      <p className="mt-2 font-display text-base font-bold text-[var(--mecf-ink)]">{prompt.label}</p>
                      <p className="mt-1.5 text-xs text-[var(--mecf-muted)] leading-relaxed">{prompt.detail}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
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
                  {TIMELINE_OPTIONS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTimeline(t.id);
                        setStep(3);
                      }}
                      className="border border-[var(--mecf-blueprint-border)] bg-white px-5 py-4 text-sm font-semibold text-[var(--mecf-ink)] transition-colors hover:border-[var(--mecf-blueprint-active)] cursor-pointer"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && sector && vertical && (
              <div ref={resultRef}>
                <div data-reveal-item className="flex items-center justify-between gap-4 flex-wrap">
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

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Sector recap */}
                  <div data-reveal-item className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
                    <span className="font-mono text-[11px] text-[var(--mecf-muted)]">{sector.index} &middot; {sector.category}</span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[var(--mecf-ink)]">{sector.title}</h3>
                    <p className="mt-2 text-sm text-[var(--mecf-muted)] leading-relaxed">{sector.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sector.scope.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--mecf-ink)]"
                        >
                          <CheckCircle2 className="h-3 w-3 text-[var(--mecf-blueprint-active)]" />
                          {item}
                        </span>
                      ))}
                    </div>
                    <div
                      className="mt-4 border-l-2 px-3 py-2.5 text-xs leading-relaxed"
                      style={{ borderColor: 'var(--mecf-amber)', backgroundColor: '#FFFBEB', color: '#B45309' }}
                    >
                      {sector.riskNote}
                    </div>
                  </div>

                  {/* Recommended facility */}
                  <div
                    data-reveal-item
                    className="border bg-white p-6 transition-colors duration-200"
                    style={{ borderColor: STAGE_ACCENT[vertical.id] }}
                  >
                    <span className="font-mono text-[11px] font-semibold" style={{ color: STAGE_ACCENT[vertical.id] }}>
                      Recommended facility
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-[var(--mecf-ink)]">{vertical.title}</h3>
                    <p className="mt-0.5 text-xs text-[var(--mecf-muted)]">{vertical.partner}</p>
                    <p className="mt-2 text-sm text-[var(--mecf-muted)] leading-relaxed">{vertical.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {vertical.platforms.map((item) => (
                        <span
                          key={item}
                          className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--mecf-ink)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {nextVertical && (
                      <div className="mt-5 border-t border-[var(--mecf-blueprint-border)] pt-4">
                        <span className="font-mono text-[10px] text-[var(--mecf-muted)]">Natural next step</span>
                        <p className="mt-1 text-xs text-[var(--mecf-ink)]">
                          <span className="font-semibold">{nextVertical.title}</span> &mdash; {nextVertical.partner}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div data-reveal-item className="mt-8 flex flex-wrap items-center gap-4">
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
                    onClick={() => onNavigate('services')}
                    className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer"
                  >
                    <span>Explore full facility catalogue</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
