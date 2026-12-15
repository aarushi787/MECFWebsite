import { useEffect, useRef, useState } from 'react';
import { Check, Phone, Mail, ChevronDown, ArrowRight } from 'lucide-react';
import { ASSETS, TESTING_VERTICALS, CHAMBER_SPECS, OPERATIONS_TEAM, type TestingVertical } from '../data/konkData';
import { EmcSpectrumSimulator } from '../components/EmcSpectrumSimulator';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

const WHY_MECF = [
  { n: '01', label: 'Zero capex', note: 'No membership fee or chamber purchase — pay only for the hours you book.' },
  { n: '02', label: 'Express lab slots', note: 'Local scheduling replaces the multi-month overseas lab queue.' },
  { n: '03', label: 'On-site debugging', note: 'Fix a failing design the same day it fails, on the same bench.' },
  { n: '04', label: 'Verified testing capabilities', note: 'NABL ISO/IEC 17025 reports accepted for BIS CRS, CE, FCC, CISPR, IEC and MIL-STD.' },
];

// Display-only reordering into the brief's lifecycle sequence (design → pre-compliance
// → environmental → EMC). TESTING_VERTICALS itself is untouched: ids, content, contacts
// and risk notes all stay exactly as stored.
const STAGE_ORDER: { id: TestingVertical['id']; navLabel: string; stageLabel: string; sectionId: string }[] = [
  { id: 'simulation', navLabel: '01 Virtual Prototyping & Design', stageLabel: 'Stage 01 // Design centre', sectionId: 'stage-design' },
  { id: 'measurement', navLabel: '02 Pre-Compliance & RF Testing', stageLabel: 'Stage 02 // Pre-compliance & RF', sectionId: 'stage-measurement' },
  { id: 'safety', navLabel: '03 Environmental & Mechanical Testing', stageLabel: 'Stage 03 // Environmental & mechanical', sectionId: 'stage-environmental' },
  { id: 'emc', navLabel: '04 EMI/EMC Certification Testing', stageLabel: 'Stage 04 // EMI/EMC certification', sectionId: 'stage-emc' },
];

// Per-stage material signature: a small real device, not decoration — each stage
// gets one visual cue native to what that partner actually does, instead of all
// four stages sharing one identical shell.
function StageSignature({ id }: { id: TestingVertical['id'] }) {
  if (id === 'simulation') {
    // A PCB copper-trace line with via points, for the CAE/design stage.
    return (
      <svg viewBox="0 0 220 20" className="mt-3 h-5 w-full max-w-[220px]" aria-hidden="true">
        <path
          d="M2 16 H60 L72 4 H140 L152 16 H218"
          fill="none"
          stroke="var(--mecf-amber)"
          strokeWidth="1.5"
        />
        <circle cx="2" cy="16" r="2.5" fill="var(--mecf-amber)" />
        <circle cx="72" cy="4" r="2.5" fill="var(--mecf-amber)" />
        <circle cx="152" cy="16" r="2.5" fill="var(--mecf-amber)" />
        <circle cx="218" cy="16" r="2.5" fill="var(--mecf-amber)" />
      </svg>
    );
  }
  if (id === 'measurement') {
    // An oscilloscope-style signal trace, for RF test & measurement.
    return (
      <svg viewBox="0 0 220 20" className="mt-3 h-5 w-full max-w-[220px]" aria-hidden="true">
        <path
          d="M2 10 H30 C40 10 40 2 50 2 S60 18 70 18 S80 10 95 10 H130 C140 10 140 2 150 2 S160 18 170 18 S180 10 218 10"
          fill="none"
          stroke="var(--mecf-blueprint-active)"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  if (id === 'safety') {
    // A real temperature-range scale (-70°C to +180°C), not decoration.
    return (
      <div className="mt-3 max-w-[220px]">
        <div
          className="h-1.5 w-full rounded-full"
          style={{ background: 'linear-gradient(to right, var(--mecf-cold), var(--mecf-blueprint-border) 45%, var(--mecf-amber))' }}
        />
        <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[var(--mecf-muted)]">
          <span>-70&deg;C</span>
          <span>+180&deg;C</span>
        </div>
      </div>
    );
  }
  // EMC chamber: the site's frequency-sweep signature device (9 kHz - 40 GHz).
  return (
    <div className="mt-3 max-w-[220px]">
      <div className="freq-sweep h-px w-full" />
      <div className="mt-1 font-mono text-[10px] text-[var(--mecf-muted)]">9 kHz &ndash; 40 GHz</div>
    </div>
  );
}

function findContact(id: 'ketan' | 'vardhaman') {
  return id === 'ketan'
    ? OPERATIONS_TEAM.find((t) => t.name.includes('Ketan'))
    : OPERATIONS_TEAM.find((t) => t.name === 'Vardhaman Jain');
}

interface ServicesPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

function StandardsPanel({ vertical, onNavigate }: { vertical: TestingVertical; onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[var(--mecf-blueprint-border)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-xs font-semibold text-[var(--mecf-ink)] cursor-pointer"
      >
        <span>Applicable standards</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="border-t border-[var(--mecf-blueprint-border)] px-4 py-4 space-y-2">
          {vertical.platforms.map((item) => (
            <div key={item} className="flex items-start gap-2 font-mono text-[11px] text-[var(--mecf-muted)]">
              <span className="text-[var(--mecf-blueprint-active)]">&bull;</span>
              <span>{item}</span>
            </div>
          ))}
          <button
            type="button"
            onClick={() => onNavigate('compliance')}
            className="mt-2 text-xs font-semibold text-[var(--mecf-blueprint-active)] hover:underline cursor-pointer"
          >
            View full compliance standards &rarr;
          </button>
        </div>
      )}
    </div>
  );
}

export function ServicesPage({ onNavigate, onEnquireWithNote }: ServicesPageProps) {
  const [activeStage, setActiveStage] = useState(STAGE_ORDER[0].sectionId);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveStage(visible[0].target.id);
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
    );
    STAGE_ORDER.forEach(({ sectionId }) => {
      const el = sectionRefs.current[sectionId];
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToStage = (sectionId: string) => {
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const whyMecfRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const matrixRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.06 });
  const journeyRef = useReveal<HTMLDivElement>({ y: 16 });
  const ctaRef = useReveal<HTMLDivElement>({ y: 20 });

  return (
    <div className="pb-16">
      {/* Light architectural hero — elegant split layout, not a generic centered hero */}
      <section className="bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">MECF / Engineering infrastructure</span>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
              >
                From first design to final validation.
              </h1>
              <p className="mt-5 max-w-xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
                An integrated electronics engineering ecosystem bringing simulation, pre-compliance
                testing, environmental screening and EMI/EMC validation under one roof.
              </p>

              {/* Small four-stage indicator */}
              <div className="mt-7 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--mecf-muted)]">
                {STAGE_ORDER.map((stage, idx) => (
                  <span key={stage.id} className="flex items-center gap-2">
                    <span className="text-[var(--mecf-blueprint-active)]">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{stage.stageLabel.replace(/^Stage \d+ \/\/ /, '')}</span>
                    {idx < STAGE_ORDER.length - 1 && <ArrowRight className="h-3 w-3 text-[var(--mecf-blueprint-border)]" />}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => scrollToStage(STAGE_ORDER[0].sectionId)}
                  className="rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Explore our facilities
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:border-[var(--mecf-blueprint-active)] transition-colors cursor-pointer"
                >
                  Discuss your testing requirements
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative border border-[var(--mecf-blueprint-border)] bg-white p-2">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src={ASSETS.anechoicChamber}
                    alt="Inside the MECF 10m Semi-Anechoic EMI/EMC Chamber"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  {/* Subtle technical corner markers */}
                  <div className="pointer-events-none absolute inset-3 border border-white/25" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal editorial strip of the four existing value props */}
          <div
            ref={whyMecfRef}
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--mecf-blueprint-border)] border border-[var(--mecf-blueprint-border)]"
          >
            {WHY_MECF.map((item) => (
              <div key={item.n} data-reveal-item className="bg-white px-6 py-5">
                <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">{item.n}</span>
                <h3 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">{item.label}</h3>
                <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky facility navigation */}
      <nav
        aria-label="Facility sections"
        className="sticky top-[73px] z-30 border-b border-[var(--mecf-blueprint-border)] bg-white/95 backdrop-blur-md overflow-x-auto"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center gap-6 whitespace-nowrap">
          {STAGE_ORDER.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => scrollToStage(stage.sectionId)}
              className={`relative py-3.5 font-mono text-xs transition-colors cursor-pointer ${
                activeStage === stage.sectionId
                  ? 'text-[var(--mecf-blueprint-active)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[var(--mecf-blueprint-active)]'
                  : 'text-[var(--mecf-muted)] hover:text-[var(--mecf-ink)]'
              }`}
            >
              {stage.navLabel}
            </button>
          ))}
        </div>
      </nav>

      {/* Four engineering-stage specification sheets */}
      {STAGE_ORDER.map((stage, idx) => {
        const vertical = TESTING_VERTICALS.find((v) => v.id === stage.id);
        if (!vertical) return null;
        const expert = findContact(vertical.expertContact);
        // Stage01 image-left, Stage02 content-left/image-right, Stage03 image-left,
        // Stage04 is the large immersive EMC chamber (still image-left, plus the
        // full-width simulator below it).
        const imageFirst = idx % 2 === 0;

        return (
          <section
            key={vertical.id}
            id={stage.sectionId}
            ref={(el) => {
              sectionRefs.current[stage.sectionId] = el;
            }}
            className={`py-16 md:py-24 scroll-mt-[130px] ${idx % 2 === 0 ? 'bg-white' : 'bg-[var(--mecf-blueprint-warm)]'}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-10 items-start">
                <div className={`lg:col-span-6 space-y-5 ${imageFirst ? 'lg:order-2' : ''}`}>
                  <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">
                    {stage.stageLabel}
                  </span>
                  <StageSignature id={vertical.id} />
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
                    {vertical.title}
                  </h2>
                  <p className="font-mono text-xs text-[var(--mecf-muted)]">{vertical.partner}</p>
                  <p className="text-sm md:text-base text-[var(--mecf-muted)] leading-relaxed">{vertical.blurb}</p>

                  <div className="pt-2">
                    <h3 className="font-mono text-xs text-[var(--mecf-ink)] font-semibold mb-3">
                      Technical capabilities
                    </h3>
                    <ul className="space-y-2.5">
                      {vertical.details.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs md:text-sm text-[var(--mecf-ink)]">
                          <Check className="h-4 w-4 text-[var(--mecf-muted)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Engineering risk callout */}
                  <div
                    className="flex items-start gap-3 border-l-4 p-4"
                    style={{ borderColor: 'var(--mecf-amber)', backgroundColor: '#FFFBEB' }}
                  >
                    <p className="text-xs md:text-sm leading-relaxed" style={{ color: '#B45309' }}>
                      <span className="font-bold mr-1">Risk of skipping this test:</span>
                      {vertical.riskNote}
                    </p>
                  </div>

                  <StandardsPanel vertical={vertical} onNavigate={onNavigate} />
                </div>

                <div className={`lg:col-span-4 ${imageFirst ? 'lg:order-1' : ''}`}>
                  <div className="border border-[var(--mecf-blueprint-border)] bg-white p-2">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                      <ResilientImage
                        src={vertical.image}
                        alt={vertical.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-[var(--mecf-muted)] italic">{vertical.imageAlt}</p>

                  {expert && (
                    <div className="mt-4 flex items-center gap-3 border border-[var(--mecf-blueprint-border)] bg-white p-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--mecf-ink)] font-display text-sm font-bold text-white">
                        {expert.initial}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[var(--mecf-ink)]">{expert.name}</p>
                        <p className="text-[11px] text-[var(--mecf-muted)]">{expert.role}</p>
                      </div>
                      <div className="ml-auto flex items-center gap-2 shrink-0">
                        <a href={`tel:${expert.phone.replace(/\s/g, '')}`} className="text-[var(--mecf-blueprint-active)]" aria-label={`Call ${expert.name}`}>
                          <Phone className="h-3.5 w-3.5" />
                        </a>
                        <a href={`mailto:${expert.email}`} className="text-[var(--mecf-blueprint-active)]" aria-label={`Email ${expert.name}`}>
                          <Mail className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => onEnquireWithNote(`Testing enquiry for: ${vertical.title}`)}
                      className="rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-5 py-3 text-xs font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                    >
                      Reserve a slot
                    </button>
                  </div>
                </div>
              </div>

              {vertical.id === 'emc' && (
                <div className="mt-10">
                  <EmcSpectrumSimulator
                    chamberName={vertical.title}
                    onBookBenchTime={(note) => onEnquireWithNote(note)}
                  />
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Engineering journey connection — ties the four stages together without
          repeating their full descriptions. */}
      <section className="py-16 md:py-20 bg-[var(--mecf-ink)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white max-w-xl">
            From design intent to compliance confidence.
          </h2>

          <div ref={journeyRef} className="mt-12 relative">
            <div className="absolute left-0 right-0 top-[18px] h-px bg-white/15" aria-hidden="true">
              <div className="journey-line-fill h-full bg-[var(--mecf-cyan)]" />
            </div>
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-6">
              {STAGE_ORDER.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => scrollToStage(stage.sectionId)}
                  className="group flex flex-col items-start text-left cursor-pointer"
                >
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[var(--mecf-cyan)] bg-[var(--mecf-ink)] font-mono text-[9px] font-bold text-[var(--mecf-cyan)] transition-colors group-hover:bg-[var(--mecf-cyan)] group-hover:text-white">
                    {String(STAGE_ORDER.indexOf(stage) + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-3 font-mono text-[11px] text-white/50">
                    {stage.navLabel.replace(/^\d+ /, '')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facility comparison matrix */}
      <section className="py-20 md:py-24 bg-white border-y border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="font-mono text-xs text-[var(--mecf-muted)]">Side-by-side</span>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
            Compare our engineering facilities
          </h2>
          <p className="mt-2 text-sm text-[var(--mecf-muted)] max-w-xl">
            Find the right testing infrastructure for your product development requirements.
          </p>

          <div ref={matrixRef} className="mt-10 overflow-x-auto border border-[var(--mecf-blueprint-border)]">
            <table className="w-full min-w-[760px] border-collapse">
              <thead>
                <tr className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] text-left">
                  <th className="py-3 pl-5 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Facility / vertical</th>
                  <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Key equipment &amp; capabilities</th>
                  <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Booking unit</th>
                  <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Typical turnaround</th>
                  <th className="py-3 pr-5 font-mono text-[11px] text-[var(--mecf-muted)]">Lead engineer</th>
                </tr>
              </thead>
              <tbody>
                {STAGE_ORDER.map((stage, idx) => {
                  const vertical = TESTING_VERTICALS.find((v) => v.id === stage.id);
                  if (!vertical) return null;
                  const expert = findContact(vertical.expertContact);
                  return (
                    <tr
                      key={vertical.id}
                      data-reveal-item
                      className="border-b border-[var(--mecf-blueprint-line)] last:border-b-0 hover:bg-[var(--mecf-blueprint-bg)] transition-colors"
                    >
                      <td className="py-4 pl-5 pr-4 align-top">
                        <div className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--mecf-blueprint-active)] font-mono text-[10px] font-bold text-white">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[var(--mecf-ink)]">{vertical.title}</p>
                            <p className="mt-0.5 font-mono text-[11px] text-[var(--mecf-muted)]">{vertical.partner}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 align-top">
                        <ul className="space-y-1">
                          {vertical.platforms.map((p) => (
                            <li key={p} className="font-mono text-[11px] text-[var(--mecf-muted)]">{p}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 pr-4 align-top font-mono text-[11px] text-[var(--mecf-muted)]">
                        Contact lab for confirmation
                      </td>
                      <td className="py-4 pr-4 align-top font-mono text-[11px] text-[var(--mecf-muted)]">
                        Contact lab for confirmation
                      </td>
                      <td className="py-4 pr-5 align-top text-xs text-[var(--mecf-ink)]">{expert?.name ?? '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-6 font-mono text-[11px] text-[var(--mecf-muted)]">
            Physical chamber specifications ({CHAMBER_SPECS.map((c) => c.name).join(' · ')}) are detailed above within
            each applicable stage.
          </p>
        </div>
      </section>

      {/* Final enquiry section */}
      <section className="py-20 md:py-24 bg-[var(--mecf-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={ctaRef} className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight max-w-2xl">
                Have a product to validate?
              </h2>
              <p className="mt-3 text-sm text-white/75 max-w-xl leading-relaxed">
                Connect with our technical team to identify the right facility, testing capability
                and engineering support for your product.
              </p>
              <p className="mt-4 text-sm text-white/60">
                MECF, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026, Maharashtra, India
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onEnquireWithNote('General testing requirement enquiry')}
                className="rounded-lg border border-[var(--mecf-amber)] bg-[var(--mecf-amber)] px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:brightness-110 transition-[filter] cursor-pointer"
              >
                Discuss your testing requirements
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-white/50 transition-colors cursor-pointer"
              >
                Contact lab team
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-white/50 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>Call +91 99756 06686</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
