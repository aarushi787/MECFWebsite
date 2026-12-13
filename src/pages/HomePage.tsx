import { ArrowRight, Phone } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  ASSETS,
  CHAMBER_SPECS,
  PARTNER_PROFILES,
  TESTING_VERTICALS,
} from '../data/konkData';
import { useReveal, useStaggerReveal } from '../engine/reveal';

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

export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  const heroTextRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.8 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 20, duration: 0.8, delay: 0.15, start: 'top 95%' });
  const pillarsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.06 });
  const lifecycleRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 24, stagger: 0.08 });
  const matrixRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const consortiumRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.06 });

  const lifecycleVerticals = LIFECYCLE_ORDER.map((id) => TESTING_VERTICALS.find((v) => v.id === id)).filter(
    (v): v is (typeof TESTING_VERTICALS)[number] => Boolean(v)
  );

  return (
    <div className="pb-16">
      {/* Telemetry eyebrow strip */}
      <div className="border-b border-[var(--mecf-blueprint-line)] bg-[var(--mecf-blueprint-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--mecf-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--mecf-cyan)]" aria-hidden="true" />
            Common Facility Centre · MIDC Bhosari, Pune
          </span>
          <span className="font-mono text-[11px] text-[var(--mecf-muted)]">
            MeitY &amp; Govt. of Maharashtra EMC cluster · NABL ISO/IEC 17025
          </span>
        </div>
      </div>

      {/* Monumental architectural hero */}
      <section className="blueprint-grid bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={heroTextRef}>
            <h1
              className="font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-4xl"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)', lineHeight: 1.04 }}
            >
              Compliance testing without the overseas queue.
            </h1>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <p className="lg:col-span-7 text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
                India&rsquo;s MeitY-approved Common Facility Centre, operated with global technical
                partners, booked by the hour or day with zero individual capex.
              </p>
              <div className="lg:col-span-5 flex flex-wrap items-center gap-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => onEnquireWithNote('Book a lab or chamber slot')}
                  className="rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Book lab or chamber slot &rarr;
                </button>
                <a
                  href="tel:+919975606686"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:border-[var(--mecf-blueprint-active)] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  Call +91 99756 06686
                </a>
              </div>
            </div>
          </div>

          {/* Widescreen chamber showcase frame */}
          <div ref={heroImageRef} className="mt-12 corner-cut border border-[var(--mecf-blueprint-border)] bg-white p-2">
            <div className="relative aspect-[21/9] w-full overflow-hidden rounded-[2px] bg-[var(--mecf-ink)]">
              <ResilientImage
                src={ASSETS.anechoicChamber}
                alt="10m semi-anechoic EMI/EMC chamber at the MECF facility, MIDC Bhosari"
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 left-3 rounded bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white">
                FACILITY_01 // 10M SEMI-ANECHOIC CHAMBER (9 kHz – 40 GHz)
              </div>
              <div className="absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white">
                OPERATED WITH TÜV RHEINLAND INDIA
              </div>
            </div>
          </div>

          {/* 4-column numbered pillar bar */}
          <div
            ref={pillarsRef}
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[var(--mecf-blueprint-line)] border-t border-[var(--mecf-blueprint-line)] pt-8"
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
      </section>

      {/* End-to-end engineering lifecycle overview */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <span className="text-xs text-[var(--mecf-muted)]">From first design to final validation</span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
                Four engineering stages, one facility
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer shrink-0"
            >
              <span>Explore full facility catalogue</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </button>
          </div>

          <div ref={lifecycleRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifecycleVerticals.map((vertical, idx) => (
              <button
                key={vertical.id}
                type="button"
                data-reveal-item
                onClick={() => onNavigate('services')}
                className="group text-left corner-cut border border-[var(--mecf-blueprint-border)] bg-white p-6 flex flex-col transition-colors duration-200 hover:border-[var(--mecf-blueprint-active)] cursor-pointer"
              >
                <span className="font-mono text-[11px] text-[var(--mecf-muted)]">
                  {String(idx + 1).padStart(2, '0')} //
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[var(--mecf-ink)] leading-snug">
                  {vertical.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-[var(--mecf-muted)]">
                  {vertical.partner}
                </p>
                <p className="mt-3 text-xs text-[var(--mecf-muted)] leading-relaxed">{vertical.blurb}</p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--mecf-blueprint-active)]">
                  View capabilities
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </span>
              </button>
            ))}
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
                className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] p-5 flex flex-col"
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
          <div className="mt-10 corner-cut bg-white border border-[var(--mecf-blueprint-border)]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[var(--mecf-blueprint-line)]">
              <h3 className="font-display text-sm font-bold text-[var(--mecf-ink)]">
                Standards &amp; verticals quick-lookup
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('compliance')}
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-blueprint-active)] cursor-pointer"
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
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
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
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] cursor-pointer shrink-0"
            >
              <span>View operating partners &amp; scope</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </button>
          </div>

          <div ref={consortiumRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PARTNER_PROFILES.map((partner) => {
              const logo = PARTNER_LOGOS[partner.id];
              return (
                <div
                  key={partner.id}
                  data-reveal-item
                  className="corner-cut bg-white border border-[var(--mecf-blueprint-border)] p-5 flex flex-col transition-colors duration-200 hover:border-[var(--mecf-blueprint-active)]"
                >
                  {logo && (
                    <div className="h-7 w-20 bg-white p-1 rounded border border-[var(--mecf-blueprint-border)] flex items-center justify-center shrink-0 mb-3">
                      <img src={logo} alt={partner.name} className="h-full w-auto object-contain" />
                    </div>
                  )}
                  <h3 className="font-display text-sm font-bold text-[var(--mecf-ink)] leading-snug">
                    {partner.name}
                  </h3>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wide text-[var(--mecf-muted)]">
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
                  {' '}&middot; <a href="tel:+919975606686" className="font-mono text-white hover:underline">+91 99756 06686</a>
                </p>
                <p className="text-sm text-white/80">
                  Email: <a href="mailto:ceo@mecf.in" className="text-white hover:underline">ceo@mecf.in</a>
                  {' '}&middot; <a href="mailto:gm@mecf.in" className="text-white hover:underline">gm@mecf.in</a>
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
