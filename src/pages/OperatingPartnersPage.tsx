import { useId, useState } from 'react';
import { ArrowRight, Check, ShieldCheck, ChevronRight } from 'lucide-react';
import { PARTNER_PROFILES, DetailedPartner } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { PartnerDrawer } from '../components/PartnerDrawer';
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

// The lifecycle order the bento grid traces: virtual simulation, through
// pre-compliance debugging, to global TIC certification, to governance —
// the real sequence a client's product moves through at MECF.
const LIFECYCLE_ORDER = ['3d-eng', 'cyronics', 'tuv', 'mccia', 'meity-gom'];
const LIFECYCLE_STAGE: Record<string, string> = {
  '3d-eng': 'Virtual CAE simulation',
  cyronics: 'Pre-compliance & debugging',
  tuv: 'Global TIC certification',
  mccia: 'Industry governance',
  'meity-gom': 'National governance',
};

function bentoSpanFor(partnerId: string): string {
  if (partnerId === 'tuv') return 'md:col-span-4 md:row-span-2';
  if (partnerId === '3d-eng' || partnerId === 'cyronics') return 'md:col-span-3';
  return 'md:col-span-2';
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

export function OperatingPartnersPage({ onNavigate, onEnquireWithNote }: OperatingPartnersPageProps) {
  const [selectedPartnerId, setSelectedPartnerId] = useState(PARTNER_PROFILES[0].id);
  const [drawerPartner, setDrawerPartner] = useState<DetailedPartner | null>(null);

  const activePartner =
    PARTNER_PROFILES.find((p) => p.id === selectedPartnerId) ?? PARTNER_PROFILES[0];

  const bentoPartners = LIFECYCLE_ORDER.map((id) => PARTNER_PROFILES.find((p) => p.id === id)).filter(
    (p): p is DetailedPartner => Boolean(p)
  );

  const selectPartner = (id: string) => {
    setSelectedPartnerId(id);
    document.getElementById('consortium-spotlight')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const trustBarRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const spotlightRef = useReveal<HTMLDivElement>({ y: 20 });
  const cardsGridRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.08 });

  return (
    <div className="pb-16">
      {/* Editorial hero: asymmetric split, telemetry backdrop, kinetic lead pills */}
      <section className="relative overflow-hidden bg-[var(--mecf-obsidian)] pt-12 pb-16 border-b border-[var(--mecf-obsidian-line)]">
        <TelemetryGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-[var(--mecf-obsidian-muted)] mb-8">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[var(--mecf-obsidian-muted)]" />
            <span className="text-[var(--mecf-amber)]">Operating Partners</span>
          </nav>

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
                    onClick={() => selectPartner(lead.id)}
                    aria-current={selectedPartnerId === lead.id}
                    className={`group flex items-center justify-between gap-4 rounded-full border px-5 py-3 transition-[border-color,background-color,transform] duration-200 ease-out hover:-translate-y-0.5 cursor-pointer ${
                      selectedPartnerId === lead.id
                        ? 'border-[var(--mecf-amber)] bg-white/5'
                        : 'border-[var(--mecf-obsidian-line)] bg-transparent hover:border-white/30'
                    }`}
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

      {/* Operating Consortium Intro */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs text-[var(--mecf-muted)]">
                A unique operating framework
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
                Public infrastructure meets private technical excellence
              </h2>
              <p className="mt-6 text-base text-[var(--mecf-muted)] leading-relaxed">
                Rather than building a standard testing laboratory with generic equipment, MECF partnered
                with domain specialists. Each partner manages and operates the specific facility where
                they hold undisputed global or national leadership.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white shadow-sm p-4">
                  <h4 className="font-display text-sm font-bold text-[var(--mecf-ink)]">Global TIC validity</h4>
                  <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                    Chamber testing run by TÜV Rheinland carries immediate international credibility.
                  </p>
                </div>
                <div className="bg-white shadow-sm p-4">
                  <h4 className="font-display text-sm font-bold text-[var(--mecf-ink)]">Not-for-profit rates</h4>
                  <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                    Operated under Section 8 guidelines, open to all industry on a uniform pay-per-use basis.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white shadow-sm p-8">
                <h3 className="font-display text-xl font-bold text-[var(--mecf-ink)] mb-4">
                  The MECF consortium
                </h3>
                <div className="flex flex-col gap-2.5">
                  {PARTNER_PROFILES.map((partner) => (
                    <button
                      key={partner.id}
                      type="button"
                      onClick={() => setSelectedPartnerId(partner.id)}
                      aria-pressed={partner.id === selectedPartnerId}
                      className={`w-full rounded-full border px-4 py-2.5 text-left transition-[border-color,background-color,color,transform] duration-200 ease-out hover:-translate-y-0.5 cursor-pointer ${
                        partner.id === selectedPartnerId
                          ? 'border-[var(--mecf-emerald)] bg-[var(--mecf-emerald)] text-white'
                          : 'border-[var(--mecf-border)] bg-white text-[var(--mecf-muted)] hover:border-[var(--mecf-emerald)] hover:text-[var(--mecf-ink)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium">{partner.name}</span>
                        <span
                          className={`font-mono text-[10px] shrink-0 ${
                            partner.id === selectedPartnerId ? 'text-white/70' : 'text-[var(--mecf-muted)]'
                          }`}
                        >
                          {partner.badge}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight on selected partner — obsidian technical blueprint panel */}
      <section id="consortium-spotlight" className="py-20 md:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div
            ref={spotlightRef}
            key={activePartner.id}
            className="rounded-2xl border border-[var(--mecf-obsidian-line)] bg-[var(--mecf-obsidian)] p-8 md:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--mecf-obsidian-muted)]">
                    <span
                      aria-hidden="true"
                      className="status-glow h-1.5 w-1.5 rounded-full bg-[var(--mecf-cyan)]"
                    />
                    {activePartner.badge}
                  </span>
                  {PARTNER_LOGOS[activePartner.id] && (
                    <img
                      src={PARTNER_LOGOS[activePartner.id]}
                      alt={activePartner.name}
                      className="h-8 w-auto object-contain brightness-0 invert opacity-90"
                    />
                  )}
                </div>
                <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-white">
                  {activePartner.name}
                </h2>
                <p className="mt-1 text-xs font-mono text-[var(--mecf-obsidian-muted)]">{activePartner.role}</p>

                <p className="mt-6 text-base text-[var(--mecf-obsidian-muted)] leading-relaxed">
                  {activePartner.description}
                </p>

                <div className="mt-8">
                  <h4 className="text-xs font-mono text-white font-semibold mb-3">
                    Facilities &amp; testing scope operated at MECF
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activePartner.scope.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mecf-obsidian-line)] bg-white/5 px-3 py-1.5 text-xs text-white"
                      >
                        <Check className="h-3.5 w-3.5 text-[var(--mecf-cyan)] shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-xs font-mono text-white font-semibold mb-3">
                    Key accreditations &amp; capabilities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activePartner.capabilities.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--mecf-amber)]/40 bg-[var(--mecf-amber)]/10 px-3 py-1.5 text-xs text-[var(--mecf-amber)]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[var(--mecf-obsidian-line)]">
                  <button
                    type="button"
                    onClick={() => onEnquireWithNote(`Enquiry regarding services by ${activePartner.name}`)}
                    className="rounded-lg border border-[var(--mecf-amber)] bg-[var(--mecf-amber)] px-6 py-3 text-xs font-semibold text-[var(--mecf-obsidian)] hover:brightness-110 transition-[filter] cursor-pointer"
                  >
                    Request consultation with {activePartner.name}
                  </button>
                </div>
              </div>

              <div className="group lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[var(--mecf-obsidian-line)]">
                  <ResilientImage
                    src={activePartner.image}
                    alt={activePartner.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="mt-6 rounded-xl border border-[var(--mecf-obsidian-line)] bg-white/5 p-5">
                  <h4 className="font-display text-sm font-bold text-white">Facility location</h4>
                  <p className="mt-1 text-xs text-[var(--mecf-obsidian-muted)] leading-relaxed">
                    MECF Common Facility Centre, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune - 411026
                  </p>
                  <p className="mt-2 text-xs font-mono text-[var(--mecf-obsidian-muted)]">
                    Direct coordination via MECF Helpdesk
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product lifecycle flow — asymmetric bento grid, PCB trace order */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs text-[var(--mecf-muted)]">All ecosystem partners</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
              Unified expertise across the product lifecycle
            </h2>
          </div>

          <div className="relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            >
              <path
                d="M 25 10 L 25 16 L 75 16 L 75 22 M 33 22 L 33 58 M 83 36 L 83 46 L 83 46 L 83 70"
                fill="none"
                stroke="var(--mecf-amber)"
                strokeOpacity="0.35"
                strokeWidth="0.4"
                style={{ ['--trace-length' as string]: 520 }}
                className="bento-trace-draw"
              />
            </svg>

            <div ref={cardsGridRef} className="relative grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-fr">
              {bentoPartners.map((partner) => {
                const logo = PARTNER_LOGOS[partner.id];
                const isLarge = partner.id === 'tuv';

                return (
                  <div
                    key={partner.id}
                    data-reveal-item
                    className={`group border border-transparent bg-white shadow-sm hover:shadow-md hover:border-[var(--mecf-border)] hover:-translate-y-1 rounded-xl p-7 flex flex-col justify-between transition-[border-color,box-shadow,transform] ${bentoSpanFor(
                      partner.id
                    )}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="font-mono text-[11px] text-[var(--mecf-cyan)]">
                          {LIFECYCLE_STAGE[partner.id]}
                        </span>
                        {logo && (
                          <div className="h-8 w-24 bg-white p-1 rounded border border-[var(--mecf-border)] flex items-center justify-center shrink-0">
                            <img src={logo} alt={partner.name} className="h-full w-auto object-contain" />
                          </div>
                        )}
                      </div>
                      <h3 className={`font-display font-bold text-[var(--mecf-ink)] mt-1 ${isLarge ? 'text-2xl' : 'text-xl'}`}>
                        {partner.name}
                      </h3>
                      <p className="text-xs font-mono text-[var(--mecf-muted)] mt-0.5">{partner.role}</p>
                      <p className="text-sm text-[var(--mecf-muted)] mt-4 leading-relaxed">
                        {partner.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[var(--mecf-border)]">
                      <button
                        type="button"
                        onClick={() => setDrawerPartner(partner)}
                        className="text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-emerald)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Inspect details &amp; scope</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PartnerDrawer
        partner={drawerPartner}
        onClose={() => setDrawerPartner(null)}
        onEnquire={(note) => {
          setDrawerPartner(null);
          onEnquireWithNote(note);
        }}
      />
    </div>
  );
}
