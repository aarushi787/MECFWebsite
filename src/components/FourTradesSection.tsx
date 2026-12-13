import { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Box,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Droplets,
  Layers,
  Radio,
  Search,
  ShieldCheck,
  Sliders,
  Thermometer,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { ASSETS, CHAMBER_SPECS, TESTING_VERTICALS, TestingVertical } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { EmcSpectrumSimulator } from './EmcSpectrumSimulator';

interface FourTradesSectionProps {
  onEnquireTrade: (tradeTitle: string) => void;
}

type VerticalId = TestingVertical['id'];

const NAV_META: Record<VerticalId, { partnerName: string; focus: string; logo: string }> = {
  safety: { partnerName: 'TÜV Rheinland', focus: 'Safety / Climatic / Shaker', logo: ASSETS.partnerTuv },
  emc: { partnerName: 'TÜV Rheinland', focus: '10m Chamber', logo: ASSETS.partnerTuv },
  measurement: { partnerName: 'Cyronics Instruments', focus: 'Test & Measurement', logo: ASSETS.partnerCyronics },
  simulation: { partnerName: '3D Engineering Automation', focus: 'Design & Simulation', logo: ASSETS.partner3D },
};

const SPEC_HIGHLIGHTS: Record<VerticalId, { icon: LucideIcon; label: string }[]> = {
  safety: [
    { icon: Thermometer, label: 'Environmental Testing' },
    { icon: Droplets, label: 'Temperature & Climatic Testing' },
    { icon: Activity, label: '3.5 Ton Shaker' },
  ],
  emc: [
    { icon: Radio, label: '9 kHz – 40 GHz' },
    { icon: Activity, label: 'Radiated Emissions' },
    { icon: Zap, label: 'EMC Testing' },
  ],
  measurement: [
    { icon: Search, label: 'Pre-Compliance Testing' },
    { icon: Cpu, label: 'BGA / SMT Rework' },
    { icon: Zap, label: 'Rapid Support' },
  ],
  simulation: [
    { icon: Box, label: 'Ansys 3D EM' },
    { icon: Thermometer, label: 'Thermal Simulation' },
    { icon: Cpu, label: 'PCB / FPGA Design' },
  ],
};

const FILTERS: { label: string; icon: LucideIcon; vertical: VerticalId }[] = [
  { label: 'Radiated Emissions (40 GHz)', icon: Radio, vertical: 'emc' },
  { label: 'Thermal Shock (-70°C)', icon: Thermometer, vertical: 'safety' },
  { label: 'IP68 Dust & Water', icon: Droplets, vertical: 'safety' },
  { label: '3.5T Vibration', icon: Activity, vertical: 'safety' },
  { label: 'PCB Rework & Near-Field', icon: Cpu, vertical: 'measurement' },
  { label: 'Ansys 3D Simulation', icon: Box, vertical: 'simulation' },
];

const BENTO_IDS: VerticalId[] = ['emc', 'measurement', 'simulation'];

const BENTO_PILLS: Record<VerticalId, string> = {
  safety: 'Safety & Climatic',
  emc: '9 kHz – 40 GHz',
  measurement: 'Same-Day Support',
  simulation: 'Ansys Solutions',
};

function PcbTraceDivider() {
  return (
    <svg
      viewBox="0 0 400 20"
      className="mt-5 h-4 w-40"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path d="M0 10 H140 L155 2 H245 L260 10 H400" fill="none" stroke="var(--color-rule)" strokeWidth="1.5" />
      <path d="M0 10 H140" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
      <path d="M260 10 H400" fill="none" stroke="var(--color-success)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="140" cy="10" r="3" fill="var(--color-accent)" />
      <circle cx="260" cy="10" r="3" fill="var(--color-success)" />
    </svg>
  );
}

export function FourTradesSection({ onEnquireTrade }: FourTradesSectionProps) {
  const [activeId, setActiveId] = useState<VerticalId>('safety');
  const [selectedChamberId, setSelectedChamberId] = useState(CHAMBER_SPECS[0].id);

  const activeIndex = TESTING_VERTICALS.findIndex((v) => v.id === activeId);
  const activeVertical = TESTING_VERTICALS[activeIndex] ?? TESTING_VERTICALS[0];
  const activeMeta = NAV_META[activeVertical.id];
  const activeChamber =
    CHAMBER_SPECS.find((c) => c.id === selectedChamberId) ?? CHAMBER_SPECS[0];

  const stepVertical = (direction: 1 | -1) => {
    const nextIndex = (activeIndex + direction + TESTING_VERTICALS.length) % TESTING_VERTICALS.length;
    setActiveId(TESTING_VERTICALS[nextIndex].id);
  };

  return (
    <section
      id="services"
      aria-labelledby="svc-h"
      className="bg-white py-24 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div>
          <h2
            id="svc-h"
            className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl"
            style={{ lineHeight: 0.98 }}
          >
            Integrated product testing
            <br />
            with our operating partners
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            From rapid prototyping to global compliance, powered by our three operating partners&rsquo;
            labs and expertise.
          </p>
          <PcbTraceDivider />
        </div>

        {/* Interactive Testing Requirement Filters */}
        <div className="mt-10 flex gap-2.5 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible">
          {FILTERS.map((filter) => {
            const isActive = filter.vertical === activeId;
            const Icon = filter.icon;
            return (
              <button
                key={filter.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(filter.vertical)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-ink bg-ink text-white'
                    : 'border-rule bg-paper text-ink hover:border-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Main Partner Showcase */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Partner Navigation */}
          <ol className="flex gap-4 overflow-x-auto pb-2 lg:col-span-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-r lg:border-rule lg:pb-0 lg:pr-5">
            {TESTING_VERTICALS.map((vertical) => {
              const isSelected = vertical.id === activeId;
              const meta = NAV_META[vertical.id];
              return (
                <li key={vertical.id} className="shrink-0 lg:shrink lg:border-b lg:border-rule lg:last:border-b-0">
                  <button
                    type="button"
                    aria-current={isSelected}
                    onClick={() => setActiveId(vertical.id)}
                    className={`group flex w-56 items-start gap-3 text-left lg:w-full lg:py-5 ${
                      isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span
                      className={`font-mono text-sm font-bold tabular-nums transition-colors ${
                        isSelected ? 'text-accent-ink' : 'text-muted'
                      }`}
                    >
                      {vertical.index}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold leading-snug">
                        {meta.partnerName}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">{meta.focus}</span>
                    </span>
                    <span
                      className={`mt-0.5 hidden h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors lg:flex ${
                        isSelected ? 'border-accent bg-accent text-white' : 'border-rule text-muted'
                      }`}
                    >
                      <ChevronRight className="h-3 w-3" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Centre: Large Laboratory Image */}
          <div className="relative lg:col-span-5">
            <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-ink">
              <ResilientImage
                src={activeVertical.image}
                alt={activeVertical.imageAlt}
                className="h-full w-full object-cover"
                fallbackTitle={activeVertical.title}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <span className="text-xs font-medium text-white/90">
                  {activeMeta.partnerName}, {activeVertical.title}
                </span>
              </div>
            </figure>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted">
                Viewing {activeIndex + 1} of {TESTING_VERTICALS.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous partner"
                  onClick={() => stepVertical(-1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-rule text-ink transition-colors hover:border-ink"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next partner"
                  onClick={() => stepVertical(1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-rule text-ink transition-colors hover:border-ink"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Partner Information */}
          <div className="flex flex-col justify-between rounded-xl border border-rule bg-paper p-6 lg:col-span-4">
            <div>
              <img src={activeMeta.logo} alt={activeMeta.partnerName} className="h-7 w-auto object-contain" />
              <h3 className="mt-4 font-display text-xl font-bold text-ink">{activeVertical.title}</h3>
              <p className="mt-1 text-xs font-medium text-muted">
                {activeVertical.partner}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{activeVertical.blurb}</p>

              <dl className="mt-5 space-y-3 border-t border-rule pt-4">
                {SPEC_HIGHLIGHTS[activeVertical.id].map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div key={spec.label} className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-ink-2">
                        <Icon className="h-4 w-4" />
                      </span>
                      <dd className="text-sm font-medium text-ink">{spec.label}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <button
              type="button"
              onClick={() => onEnquireTrade(activeVertical.title)}
              className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:opacity-90"
            >
              Book facility
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Supporting Partner Bento Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENTO_IDS.map((id) => {
            const vertical = TESTING_VERTICALS.find((v) => v.id === id);
            if (!vertical) return null;
            const meta = NAV_META[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveId(id)}
                className="group flex flex-col overflow-hidden rounded-xl border border-rule bg-paper text-left transition-shadow hover:shadow-card"
              >
                <figure className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={vertical.image}
                    alt={vertical.imageAlt}
                    className="h-full w-full object-cover"
                    fallbackTitle={vertical.title}
                  />
                </figure>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-sm font-semibold text-ink">{meta.partnerName}</span>
                  <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{vertical.blurb}</span>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="rounded-pill bg-paper-2 px-2.5 py-1 text-[11px] font-semibold text-ink-2">
                      {BENTO_PILLS[id]}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-ink" />
                  </div>
                </div>
              </button>
            );
          })}

          <div className="flex flex-col justify-center rounded-xl border border-rule bg-paper-2 p-5">
            <svg viewBox="0 0 64 32" className="h-8 w-16" aria-hidden="true">
              <path d="M4 20 L18 20 L24 14" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M60 20 L46 20 L40 14" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M24 14 L28 18 L32 14 L36 18 L40 14" fill="none" stroke="var(--color-ink-2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h4 className="mt-3 font-display text-base font-bold text-ink">
              Your one-stop testing partner
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Collaborating with global partners to bring your ideas to market with confidence.
            </p>
          </div>
        </div>

        {/* Interactive Technical Specifications Preview */}
        <div className="mt-16 border-t border-rule pt-10">
          <div className="flex flex-col justify-between gap-4 pb-5 lg:flex-row lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Sliders className="h-3.5 w-3.5" />
                <span>Technical specifications</span>
              </div>
              <p className="mt-1.5 font-display text-xl font-semibold text-ink">
                Chamber capability at one view
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CHAMBER_SPECS.map((chamber) => {
                const active = chamber.id === selectedChamberId;
                return (
                  <button
                    key={chamber.id}
                    type="button"
                    onClick={() => setSelectedChamberId(chamber.id)}
                    className={`relative min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-white font-semibold'
                        : 'border-rule bg-paper text-ink hover:border-ink'
                    }`}
                  >
                    {chamber.name}
                    {active && (
                      <span className="absolute inset-x-3 -bottom-[7px] h-0.5 rounded-full bg-accent" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-card border border-rule bg-paper p-4">
              <div className="flex items-center gap-2 text-ink-2">
                <Radio className="h-4 w-4" />
                <p className="text-xs font-semibold">{activeChamber.rangeLabel}</p>
              </div>
              <p className="mt-2 font-mono text-xl font-medium tabular-nums text-accent-ink">
                {activeChamber.rangeValue}
              </p>
              <p className="mt-1 text-xs text-muted">NABL accredited</p>
            </div>

            <div className="rounded-card border border-rule bg-paper p-4">
              <div className="flex items-center gap-2 text-ink-2">
                <Layers className="h-4 w-4" />
                <p className="text-xs font-semibold">Standards</p>
              </div>
              <p className="mt-2 font-mono text-sm font-medium text-ink">{activeChamber.standards}</p>
              <ul className="mt-1 flex items-center text-xs text-muted">
                {['BIS', 'CE', 'FCC'].map((cert, idx) => (
                  <li key={cert} className={idx > 0 ? 'ml-2 border-l border-rule pl-2' : ''}>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card border border-rule bg-paper p-4">
              <div className="flex items-center gap-2 text-ink-2">
                <Calendar className="h-4 w-4" />
                <p className="text-xs font-semibold">Scheduling</p>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-ink">{activeChamber.turnaround}</p>
              <p className="mt-1 text-xs text-muted">Pay-per-use</p>
            </div>

            <div className="rounded-card border border-rule bg-paper p-4">
              <div className="flex items-center gap-2 text-ink-2">
                <ShieldCheck className="h-4 w-4" />
                <p className="text-xs font-semibold">Chamber scope</p>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">{activeChamber.description}</p>
            </div>
          </div>

          <div className="mt-6">
            <EmcSpectrumSimulator
              chamberName={activeChamber.name}
              onBookBenchTime={(note) => onEnquireTrade(note)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
