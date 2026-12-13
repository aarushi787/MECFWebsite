import { useId } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { PARTNER_PROFILES } from '../data/konkData';
import { useStaggerReveal } from '../engine/reveal';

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

export function OperatingPartnersPage({ onNavigate, onEnquireWithNote }: OperatingPartnersPageProps) {
  const technicalPartners = TECHNICAL_PARTNER_IDS.map((id) => PARTNER_PROFILES.find((p) => p.id === id)).filter(
    (p): p is (typeof PARTNER_PROFILES)[number] => Boolean(p)
  );
  const institutionalPartners = INSTITUTIONAL_PARTNER_IDS.map((id) => PARTNER_PROFILES.find((p) => p.id === id)).filter(
    (p): p is (typeof PARTNER_PROFILES)[number] => Boolean(p)
  );

  const scrollToGrid = () => {
    document.getElementById('consortium-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const trustBarRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const technicalGridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.08 });
  const institutionalGridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.08 });

  return (
    <div className="pb-16">
      {/* Editorial hero: asymmetric split, telemetry backdrop, kinetic lead pills */}
      <section className="relative overflow-hidden bg-[var(--mecf-obsidian)] pt-12 pb-16 border-b border-[var(--mecf-obsidian-line)]">
        <TelemetryGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs text-[var(--mecf-amber)]">
                Strategic consortium (9 kHz to 40 GHz)
              </span>
              <h1 className="mt-3 font-display text-4xl sm:text-6xl font-bold text-white leading-[1.03] tracking-tight">
                Operating Partners
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[var(--mecf-obsidian-muted)] max-w-2xl leading-relaxed">
                NABL-accredited partners delivering global certification standards to Indian industry.
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[var(--mecf-obsidian-muted)] mb-3">
                Official technical operating partners
              </p>
              <div ref={trustBarRef} className="flex flex-col gap-3">
                {([
                  { id: 'tuv', alt: 'TÜV Rheinland India', logo: PARTNER_LOGOS.tuv, lead: 'TIC lead' },
                  { id: 'cyronics', alt: 'Cyronics Instruments', logo: PARTNER_LOGOS.cyronics, lead: 'T&M lead' },
                  { id: '3d-eng', alt: '3D Engineering Automation', logo: PARTNER_LOGOS['3d-eng'], lead: 'CAE lead' },
                ]).map((lead) => (
                  <button
                    key={lead.id}
                    type="button"
                    data-reveal-item
                    onClick={scrollToGrid}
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
          </div>
        </div>
      </section>

      {/* Operating framework strip — light "Editorial Precision & Architectural Blueprint" */}
      <section className="blueprint-grid py-16 md:py-20 bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="text-xs text-[var(--mecf-muted)]">
            A unique operating framework
          </span>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)] max-w-3xl">
            Public infrastructure meets private technical excellence
          </h2>
          <p className="mt-4 text-base text-[var(--mecf-muted)] leading-relaxed max-w-3xl">
            Rather than building a standard testing laboratory with generic equipment, MECF partnered
            with domain specialists. Each partner manages and operates the specific facility where
            they hold undisputed global or national leadership.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] p-5">
              <h4 className="font-mono text-[11px] tracking-wide text-[var(--mecf-muted)]">
                01 // GLOBAL TIC VALIDITY
              </h4>
              <h4 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">Global TIC validity</h4>
              <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Chamber testing run by TÜV Rheinland carries immediate international credibility.
              </p>
            </div>

            <div className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] p-5">
              <h4 className="font-mono text-[11px] tracking-wide text-[var(--mecf-muted)]">
                02 // NOT-FOR-PROFIT RATES
              </h4>
              <h4 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">Not-for-profit rates</h4>
              <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Operated under Section 8 guidelines, open to all industry on a uniform pay-per-use basis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The MECF consortium — full-visibility architectural bento grid, all 5 partners at once */}
      <section id="consortium-grid" className="py-20 md:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="text-xs text-[var(--mecf-muted)]">The MECF consortium</span>
          <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
            Five partners, one unified facility
          </h2>

          {/* Row 1: technical operating partners */}
          <div ref={technicalGridRef} className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {technicalPartners.map((partner, idx) => {
              const logo = PARTNER_LOGOS[partner.id];
              return (
                <div
                  key={partner.id}
                  data-reveal-item
                  className="corner-cut flex flex-col bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors duration-200 hover:border-[var(--mecf-blueprint-active)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[var(--mecf-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {logo && (
                      <div className="h-7 w-20 bg-white p-1 rounded border border-[var(--mecf-blueprint-border)] flex items-center justify-center shrink-0">
                        <img src={logo} alt={partner.name} className="h-full w-auto object-contain" />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--mecf-ink)] leading-snug">
                    {partner.name}
                  </h3>
                  <p className="mt-1 font-mono text-[10px] tracking-wide uppercase text-[var(--mecf-muted)]">
                    {partner.badge}
                  </p>

                  <p className="mt-4 text-sm text-[var(--mecf-muted)] leading-relaxed">
                    {partner.description}
                  </p>

                  <div className="mt-5">
                    <h4 className="font-mono text-[10px] uppercase tracking-wide text-[var(--mecf-muted)] mb-2">
                      Facilities &amp; scope
                    </h4>
                    <ul className="space-y-1.5">
                      {partner.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[var(--mecf-ink)] leading-relaxed">
                          <Check className="h-3.5 w-3.5 text-[var(--mecf-cyan)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <h4 className="font-mono text-[10px] uppercase tracking-wide text-[var(--mecf-muted)] mb-2">
                      Accreditations &amp; capabilities
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {partner.capabilities.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mecf-amber)]/40 bg-[var(--mecf-amber)]/10 px-2.5 py-1 text-[11px] text-[var(--mecf-amber)]"
                        >
                          <ShieldCheck className="h-3 w-3 shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onEnquireWithNote(`Enquiry regarding services by ${partner.name}`)}
                      className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer"
                    >
                      <span>Request consultation</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Row 2: institutional and governance partners */}
          <div ref={institutionalGridRef} className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {institutionalPartners.map((partner, idx) => (
              <div
                key={partner.id}
                data-reveal-item
                className="corner-cut flex flex-col bg-white border border-[var(--mecf-blueprint-border)] p-6 transition-colors duration-200 hover:border-[var(--mecf-blueprint-active)]"
              >
                <span className="font-mono text-[11px] text-[var(--mecf-muted)]">
                  {String(idx + 4).padStart(2, '0')}
                </span>

                <h3 className="mt-3 font-display text-lg font-bold text-[var(--mecf-ink)] leading-snug">
                  {partner.name}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-wide uppercase text-[var(--mecf-muted)]">
                  {partner.badge}
                </p>

                <p className="mt-4 text-sm text-[var(--mecf-muted)] leading-relaxed">
                  {partner.description}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-wide text-[var(--mecf-muted)] mb-2">
                      Scope
                    </h4>
                    <ul className="space-y-1.5">
                      {partner.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[var(--mecf-ink)] leading-relaxed">
                          <Check className="h-3.5 w-3.5 text-[var(--mecf-cyan)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-wide text-[var(--mecf-muted)] mb-2">
                      Capabilities
                    </h4>
                    <ul className="space-y-1.5">
                      {partner.capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[var(--mecf-ink)] leading-relaxed">
                          <ShieldCheck className="h-3.5 w-3.5 text-[var(--mecf-amber)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
