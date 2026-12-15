import { useId } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { ASSETS, PARTNER_PROFILES } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface OperatingPartnersPageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

const PARTNER_LOGOS: Record<string, string> = {
  tuv: '/assets/images/partners/tuv-rheinland-logo.png',
  cyronics: '/assets/images/partners/cyronics-logo.png',
  '3d-eng': '/assets/images/partners/3d-engineering-logo.png',
};

// Row 1: the three technical operating partners who run a bookable facility.
// Row 2: the two institutional/governance partners behind the SPV itself.
const TECHNICAL_PARTNER_IDS = ['tuv', 'cyronics', '3d-eng'];
const INSTITUTIONAL_PARTNER_IDS = ['mccia', 'meity-gom'];

function findPartner(id: string) {
  const partner = PARTNER_PROFILES.find((p) => p.id === id);
  if (!partner) throw new Error(`Partner profile "${id}" missing from PARTNER_PROFILES`);
  return partner;
}

// Decorative, abstract 9 kHz – 40 GHz telemetry motif for the hero backdrop —
// not a data readout, so it carries no measurement claim.
function TelemetryGrid() {
  const gradientId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 400"
      className="absolute inset-0 h-full w-full opacity-[0.22]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--mecf-amber)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--mecf-amber)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--mecf-amber)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 9 }).map((_, row) => (
        <line
          key={row}
          x1="0"
          y1={row * 44 + 12}
          x2="640"
          y2={row * 44 + 12}
          stroke="#ffffff"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: 14 }).map((_, col) => (
        <line
          key={col}
          x1={col * 48}
          y1="0"
          x2={col * 48}
          y2="400"
          stroke="#ffffff"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
      ))}
      <polyline
        points="0,210 40,210 60,140 80,260 100,90 120,300 150,210 190,210 210,170 230,230 260,210 320,210 350,120 380,280 410,210 470,210 500,180 530,220 560,210 640,210"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2"
        className="trace-draw motion-reduce:[stroke-dasharray:none] motion-reduce:[animation:none]"
      />
    </svg>
  );
}

interface ScopeListProps {
  items: string[];
  icon?: 'check' | 'shield';
}

function ScopeList({ items, icon = 'check' }: ScopeListProps) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-xs text-[var(--mecf-ink)] leading-relaxed">
          {icon === 'check' ? (
            <Check className="h-3.5 w-3.5 text-[var(--mecf-cyan)] shrink-0 mt-0.5" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--mecf-amber)] shrink-0 mt-0.5" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function CapabilityPills({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mecf-amber)]/40 bg-[var(--mecf-amber)]/10 px-2.5 py-1 text-[11px] text-[var(--mecf-amber)]"
        >
          <ShieldCheck className="h-3 w-3 shrink-0" />
          {item}
        </span>
      ))}
    </div>
  );
}

export function OperatingPartnersPage({ onEnquireWithNote }: OperatingPartnersPageProps) {
  const tuv = findPartner('tuv');
  const cyronics = findPartner('cyronics');
  const threeDEng = findPartner('3d-eng');
  const mccia = findPartner('mccia');
  const meityGom = findPartner('meity-gom');

  const technicalPartners = TECHNICAL_PARTNER_IDS.map(findPartner);
  const institutionalPartners = INSTITUTIONAL_PARTNER_IDS.map(findPartner);

  const scrollToProfile = (id: string) => {
    document.getElementById(`partner-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heroTextRef = useReveal<HTMLDivElement>({ y: 18 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 14, delay: 0.1 });
  const trustStripRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const frameworkGridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.08 });
  const diagramRef = useStaggerReveal<HTMLDivElement>('[data-node]', { y: 18, stagger: 0.06 });

  const tuvImageRef = useReveal<HTMLDivElement>({ y: 16 });
  const tuvInfoRef = useReveal<HTMLDivElement>({ y: 16, delay: 0.08 });
  const cyronicsInfoRef = useReveal<HTMLDivElement>({ y: 16 });
  const cyronicsImageRef = useReveal<HTMLDivElement>({ y: 16, delay: 0.08 });
  const threeDImageRef = useReveal<HTMLDivElement>({ y: 16 });
  const threeDInfoRef = useReveal<HTMLDivElement>({ y: 16, delay: 0.08 });
  const mcciaRef = useReveal<HTMLDivElement>({ y: 18 });
  const meityRef = useReveal<HTMLDivElement>({ y: 18 });

  const consultationButton = (partnerName: string) => (
    <button
      type="button"
      onClick={() => onEnquireWithNote(`Enquiry regarding services by ${partnerName}`)}
      className="mt-7 group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-cyan)] cursor-pointer"
    >
      <span>Request consultation</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </button>
  );

  return (
    <div className="pb-16">
      {/* Section 01 — Hero: Strategic Consortium */}
      <section className="relative overflow-hidden bg-[var(--mecf-obsidian)] pt-12 pb-10 border-b border-[var(--mecf-obsidian-line)]">
        <TelemetryGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div ref={heroTextRef} className="lg:col-span-7">
              <span className="font-mono text-xs text-[var(--mecf-amber)]">MECF / Strategic consortium</span>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--mecf-obsidian-line)] px-3 py-1">
                <span className="font-mono text-[11px] text-[var(--mecf-obsidian-muted)]">9 kHz – 40 GHz</span>
              </div>
              <h1 className="mt-4 font-display text-4xl sm:text-6xl font-bold text-white leading-[1.03] tracking-tight">
                Operating Partners
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[var(--mecf-obsidian-muted)] max-w-xl leading-relaxed">
                NABL-accredited partners delivering global certification standards to Indian industry.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-[var(--mecf-obsidian-muted)]">
                <span>{PARTNER_PROFILES.length} consortium partners</span>
                <span className="text-white/20">·</span>
                <span>{TECHNICAL_PARTNER_IDS.length} technical operating facilities</span>
                <span className="text-white/20">·</span>
                <span>{INSTITUTIONAL_PARTNER_IDS.length} institutional partners</span>
              </div>
            </div>
            <div ref={heroImageRef} className="lg:col-span-5">
              <div className="corner-cut border border-[var(--mecf-obsidian-line)] overflow-hidden">
                <ResilientImage
                  src="/assets/images/facility/emc-chamber-antenna-rf.jpg"
                  alt="MECF EMI/EMC laboratory testing infrastructure"
                  className="h-[280px] w-full object-cover"
                  fallbackTitle="MECF EMI/EMC Laboratory"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] text-[var(--mecf-obsidian-muted)]">
                MECF EMI/EMC Laboratory — MIDC Bhosari, Pune
              </p>
            </div>
          </div>

          <p className="mt-10 font-mono text-[11px] text-[var(--mecf-obsidian-muted)] mb-3">
            Official technical operating partners
          </p>
          <div ref={trustStripRef} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {([
              { id: 'tuv', alt: 'TÜV Rheinland India', logo: PARTNER_LOGOS.tuv, lead: 'TIC lead' },
              { id: 'cyronics', alt: 'Cyronics Instruments', logo: PARTNER_LOGOS.cyronics, lead: 'T&M lead' },
              { id: '3d-eng', alt: '3D Engineering Automation', logo: PARTNER_LOGOS['3d-eng'], lead: 'CAE lead' },
            ]).map((lead) => (
              <button
                key={lead.id}
                type="button"
                data-reveal-item
                onClick={() => scrollToProfile(lead.id)}
                className="group flex items-center justify-between gap-4 rounded-full border border-[var(--mecf-obsidian-line)] bg-transparent px-5 py-3 transition-[border-color,background-color,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/30 cursor-pointer"
              >
                <img src={lead.logo} alt={lead.alt} className="h-6 w-auto object-contain" />
                <span className="font-mono text-[11px] text-[var(--mecf-obsidian-muted)] group-hover:text-white">
                  {lead.lead}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02 — Operating Framework.
          Note: the claims below (international credibility, uniform rates, facility
          responsibility) are preserved verbatim from the source brief and are flagged
          here for human verification rather than silently strengthened or expanded. */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="text-xs text-[var(--mecf-muted)]">Official technical operating partners</span>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)] max-w-3xl">
            A unique operating framework
          </h2>
          <p className="mt-3 text-sm font-semibold text-[var(--mecf-muted)] max-w-3xl">
            Public infrastructure meets private technical excellence
          </p>
          <p className="mt-4 text-base text-[var(--mecf-muted)] leading-relaxed max-w-3xl">
            Rather than building a standard testing laboratory with generic equipment, MECF partnered
            with domain specialists. Each partner manages and operates the specific facility where
            they hold undisputed global or national leadership.
          </p>

          <div ref={frameworkGridRef} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div data-reveal-item className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] p-5">
              <span className="font-mono text-[11px] text-[var(--mecf-muted)]">01</span>
              <h4 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">Global TIC validity</h4>
              <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Chamber testing run by TÜV Rheinland carries immediate international credibility.
              </p>
            </div>

            <div data-reveal-item className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] p-5">
              <span className="font-mono text-[11px] text-[var(--mecf-muted)]">02</span>
              <h4 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">Not-for-profit rates</h4>
              <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Operated under Section 8 guidelines, open to all industry on a uniform pay-per-use basis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Consortium relationship diagram */}
      <section id="consortium-diagram" className="py-20 md:py-24 bg-[var(--mecf-blueprint-warm)] border-b border-[var(--mecf-blueprint-line)] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="text-xs text-[var(--mecf-muted)]">The MECF consortium</span>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
            Five partners, one unified facility
          </h2>
          <p className="mt-4 text-sm text-[var(--mecf-muted)] max-w-2xl leading-relaxed">
            Three technical operating specialists run MECF&rsquo;s bookable testing, instrumentation and
            simulation facilities. Two institutional partners provide the governance, funding and policy
            mandate behind the Section 8 SPV itself — they are not laboratory operators.
          </p>

          {/* Desktop hub-and-spoke diagram */}
          <div ref={diagramRef} className="mt-14 hidden lg:grid grid-cols-12 gap-6 items-center">
            <div className="col-span-4 flex flex-col gap-5">
              <p className="font-mono text-[10px] text-[var(--mecf-muted)] text-right mb-1">
                Technical operating partners
              </p>
              {technicalPartners.map((p) => (
                <div key={p.id} data-node className="flex items-center gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => scrollToProfile(p.id)}
                    className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] px-4 py-3 text-right hover:border-[var(--mecf-cyan)] transition-colors duration-200 cursor-pointer"
                  >
                    <p className="font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">
                      {p.name.split(' (')[0]}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[var(--mecf-muted)]">{p.badge}</p>
                  </button>
                  <span className="h-px w-8 bg-[var(--mecf-cyan)]/50 shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div data-node className="col-span-4 flex justify-center">
              <div className="corner-cut bg-[var(--mecf-ink)] text-white px-8 py-10 text-center w-full">
                <p className="font-mono text-[10px] text-white/50">Common facility centre</p>
                <p className="mt-2 font-display text-xl font-bold leading-snug">MECF</p>
                <p className="mt-1 text-xs text-white/70">Section 8 SPV · MIDC Bhosari, Pune</p>
              </div>
            </div>

            <div className="col-span-4 flex flex-col gap-5">
              <p className="font-mono text-[10px] text-[var(--mecf-muted)] mb-1">Institutional partners</p>
              {institutionalPartners.map((p) => (
                <div key={p.id} data-node className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[var(--mecf-amber)]/50 shrink-0" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => scrollToProfile(p.id)}
                    className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] px-4 py-3 hover:border-[var(--mecf-amber)] transition-colors duration-200 cursor-pointer"
                  >
                    <p className="font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">
                      {p.name.split(' (')[0]}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[var(--mecf-muted)]">{p.badge}</p>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/tablet vertical relationship layout */}
          <div className="mt-10 lg:hidden flex flex-col items-center gap-6">
            <div className="corner-cut bg-[var(--mecf-ink)] text-white px-6 py-6 text-center w-full max-w-sm">
              <p className="font-mono text-[10px] text-white/50">Common facility centre</p>
              <p className="mt-1 font-display text-lg font-bold">MECF</p>
              <p className="mt-1 text-xs text-white/70">Section 8 SPV · MIDC Bhosari, Pune</p>
            </div>

            <span className="h-6 w-px bg-[var(--mecf-blueprint-border)]" aria-hidden="true" />

            <div className="w-full max-w-sm">
              <p className="font-mono text-[10px] text-[var(--mecf-muted)] mb-3 text-center">
                Technical operating partners
              </p>
              <div className="flex flex-col gap-3">
                {technicalPartners.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => scrollToProfile(p.id)}
                    className="corner-cut flex items-center justify-between gap-3 bg-white border border-[var(--mecf-blueprint-border)] px-4 py-3 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm font-bold text-[var(--mecf-ink)]">
                      {p.name.split(' (')[0]}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--mecf-muted)] text-right">{p.badge}</span>
                  </button>
                ))}
              </div>
            </div>

            <span className="h-6 w-px bg-[var(--mecf-blueprint-border)]" aria-hidden="true" />

            <div className="w-full max-w-sm">
              <p className="font-mono text-[10px] text-[var(--mecf-muted)] mb-3 text-center">
                Institutional partners
              </p>
              <div className="flex flex-col gap-3">
                {institutionalPartners.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => scrollToProfile(p.id)}
                    className="corner-cut flex items-center justify-between gap-3 bg-white border border-[var(--mecf-blueprint-border)] px-4 py-3 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm font-bold text-[var(--mecf-ink)]">
                      {p.name.split(' (')[0]}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--mecf-muted)] text-right">{p.badge}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 — Partner profiles */}

      {/* Partner 01 — TÜV Rheinland: image left, information right, strongest prominence */}
      <section id="partner-tuv" className="scroll-mt-20 py-16 md:py-20 bg-white border-b border-[var(--mecf-blueprint-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div ref={tuvImageRef} className="lg:col-span-7 relative">
              <div className="corner-cut border border-[var(--mecf-blueprint-border)] overflow-hidden">
                <ResilientImage
                  src={tuv.image}
                  alt="TÜV Rheinland 10m semi-anechoic chamber at MECF"
                  className="h-[320px] md:h-[420px] w-full object-cover"
                  fallbackTitle="TÜV Rheinland Operating Partner"
                  loading="lazy"
                />
              </div>
              <div className="absolute bottom-4 left-4 bg-[var(--mecf-ink)] text-white px-3 py-1.5 font-mono text-[11px]">
                9 kHz – 40 GHz
              </div>
            </div>
            <div ref={tuvInfoRef} className="lg:col-span-5">
              <span className="font-mono text-[11px] text-[var(--mecf-muted)]">01 · {tuv.badge}</span>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)] leading-snug">
                {tuv.name}
              </h3>
              <p className="mt-4 text-sm text-[var(--mecf-muted)] leading-relaxed">{tuv.description}</p>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Facilities &amp; scope</h4>
                <ScopeList items={tuv.scope} icon="check" />
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Accreditations &amp; capabilities</h4>
                <CapabilityPills items={tuv.capabilities} />
              </div>

              {consultationButton(tuv.name)}
            </div>
          </div>
        </div>
      </section>

      {/* Partner 02 — Cyronics Instruments: information left, image right */}
      <section id="partner-cyronics" className="scroll-mt-20 py-16 md:py-20 bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div ref={cyronicsInfoRef} className="lg:col-span-5 order-2 lg:order-1">
              <span className="font-mono text-[11px] text-[var(--mecf-muted)]">02 · {cyronics.badge}</span>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)] leading-snug">
                {cyronics.name}
              </h3>
              <p className="mt-4 text-sm text-[var(--mecf-muted)] leading-relaxed">{cyronics.description}</p>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Facilities &amp; scope</h4>
                <ScopeList items={cyronics.scope} icon="check" />
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Accreditations &amp; capabilities</h4>
                <CapabilityPills items={cyronics.capabilities} />
              </div>

              {consultationButton(cyronics.name)}
            </div>
            <div ref={cyronicsImageRef} className="lg:col-span-7 order-1 lg:order-2">
              <div className="corner-cut border border-[var(--mecf-blueprint-border)] overflow-hidden">
                <ResilientImage
                  src={cyronics.image}
                  alt="Cyronics Instruments precision test and measurement bench"
                  className="h-[280px] md:h-[380px] w-full object-cover"
                  fallbackTitle="Cyronics Instruments Operating Partner"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner 03 — 3D Engineering Automation: image left, information right, digital-engineering accent */}
      <section id="partner-3d-eng" className="scroll-mt-20 py-16 md:py-20 bg-white border-b border-[var(--mecf-blueprint-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div ref={threeDImageRef} className="lg:col-span-6 relative">
              <div className="corner-cut border border-[var(--mecf-blueprint-border)] overflow-hidden relative">
                <ResilientImage
                  src={threeDEng.image}
                  alt="3D Engineering Automation design and simulation centre"
                  className="h-[300px] md:h-[380px] w-full object-cover"
                  fallbackTitle="3D Engineering Automation Operating Partner"
                  loading="lazy"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 160"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <polyline
                    points="0,120 40,120 60,70 90,140 120,40 160,120 200,120 230,80 260,120 300,120"
                    fill="none"
                    stroke="var(--mecf-cyan)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
            <div ref={threeDInfoRef} className="lg:col-span-6">
              <span className="font-mono text-[11px] text-[var(--mecf-muted)]">03 · {threeDEng.badge}</span>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)] leading-snug">
                {threeDEng.name}
              </h3>
              <p className="mt-4 text-sm text-[var(--mecf-muted)] leading-relaxed">{threeDEng.description}</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Facilities &amp; scope</h4>
                  <ScopeList items={threeDEng.scope} icon="check" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Accreditations &amp; capabilities</h4>
                  <ScopeList items={threeDEng.capabilities} icon="shield" />
                </div>
              </div>

              {consultationButton(threeDEng.name)}
            </div>
          </div>
        </div>
      </section>

      {/* Partner 04 — MCCIA: full-width institutional profile */}
      <section id="partner-mccia" className="scroll-mt-20 py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-b border-[var(--mecf-blueprint-line)]">
        <div ref={mcciaRef} className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] text-[var(--mecf-muted)]">04 · {mccia.badge}</span>
              <div className="mt-4 flex h-16 w-40 items-center justify-start border border-[var(--mecf-blueprint-border)] bg-white px-4">
                <img src={ASSETS.institutionalMccia} alt="MCCIA" className="h-8 w-auto object-contain" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[var(--mecf-ink)] leading-snug">
                {mccia.name}
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="text-sm text-[var(--mecf-muted)] leading-relaxed max-w-3xl">{mccia.description}</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Scope</h4>
                  <ScopeList items={mccia.scope} icon="check" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-[var(--mecf-muted)] mb-2">Capabilities</h4>
                  <ScopeList items={mccia.capabilities} icon="shield" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner 05 — MeitY & Government of Maharashtra: restrained institutional/policy composition.
          Uses only verified government emblems, never a facility photo, so the layout does not
          suggest either body operates a testing laboratory. */}
      <section id="partner-meity-gom" className="scroll-mt-20 py-16 md:py-20 bg-[var(--mecf-ink)]">
        <div ref={meityRef} className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] text-white/50">05 · {meityGom.badge}</span>
              <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white leading-snug">
                {meityGom.name}
              </h3>
              <p className="mt-4 text-sm text-white/70 leading-relaxed">{meityGom.description}</p>
            </div>
            <div className="lg:col-span-3 flex justify-center gap-4">
              <div className="flex h-24 w-full items-center justify-center border border-white/15 bg-white px-4">
                <img src={ASSETS.institutionalMeity} alt="Ministry of Electronics & IT, Government of India" className="h-12 w-auto object-contain" />
              </div>
              <div className="flex h-24 w-full items-center justify-center border border-white/15 bg-white px-4">
                <img src={ASSETS.institutionalMaharashtra} alt="Government of Maharashtra" className="h-12 w-auto object-contain" />
              </div>
            </div>
            <div className="lg:col-span-4 grid grid-cols-1 gap-6">
              <div>
                <h4 className="font-mono text-[10px] text-white/50 mb-2">Scope</h4>
                <ul className="space-y-1.5">
                  {meityGom.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-white/85 leading-relaxed">
                      <Check className="h-3.5 w-3.5 text-[var(--mecf-cyan)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[10px] text-white/50 mb-2">Capabilities</h4>
                <ul className="space-y-1.5">
                  {meityGom.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-white/85 leading-relaxed">
                      <ShieldCheck className="h-3.5 w-3.5 text-[var(--mecf-amber)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
