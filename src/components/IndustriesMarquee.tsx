import { useState } from 'react';
import { ArrowRight, Pause, Play, Car, Factory, FlaskConical, Gauge, GraduationCap, HeartPulse, Plane, Refrigerator, Rocket, Tv, type LucideIcon } from 'lucide-react';
import { INDUSTRY_SECTORS } from '../data/konkData';
import type { SectorItem } from '../data/konkData';
import { SECTOR_STANDARDS, standardSlug } from '../data/complianceContent';
import { SectionEyebrow } from './SectionEyebrow';
import { SpaLink } from './SpaLink';

const ICONS: Readonly<Record<string, LucideIcon>> = {
  'electronic-manufacturers': Factory,
  'rd-teams': FlaskConical,
  'automotive-ev': Car,
  'medical-healthcare': HeartPulse,
  'military-aerospace': Plane,
  'startups-incubators': Rocket,
  'academic-research': GraduationCap,
  'it-audio-video': Tv,
  'household-appliances': Refrigerator,
  'lab-test-measurement': Gauge,
};

const FALLBACK_ICON: LucideIcon = Factory;
const HALF = Math.ceil(INDUSTRY_SECTORS.length / 2);
const ROW_ONE = INDUSTRY_SECTORS.slice(0, HALF);
const ROW_TWO = INDUSTRY_SECTORS.slice(HALF);
/** One loop set repeats its sectors so a single set is always wider than a large viewport. */
const REPEATS_PER_SET = 2;

/** Standards page for a sector: its first mapped standard. Sectors with no mapping in the compliance data return undefined. */
function standardsPathFor(sectorId: string): string | undefined {
  const first = SECTOR_STANDARDS[sectorId]?.[0];
  return first ? `/standards/${standardSlug(first)}` : undefined;
}

interface SectorCardProps {
  sector: SectorItem;
  /** Cards in the aria-hidden loop copy must stay out of the tab order. */
  isCopy: boolean;
}

function SectorCard({ sector, isCopy }: SectorCardProps) {
  const Icon = ICONS[sector.id] ?? FALLBACK_ICON;
  const path = standardsPathFor(sector.id);
  const to = path ?? '/contact';
  const body = (
    <>
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
        <Icon aria-hidden="true" strokeWidth={1.5} className="h-5 w-5 text-[var(--brand-green)]" />
      </span>
      <span className="mt-4 block text-[15px] font-semibold text-[var(--ink-primary)]">{sector.title}</span>
      <span className="mt-2 block text-[13px] leading-relaxed text-[var(--ink-muted)]">{sector.summary}</span>
      <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-copper-ink)]">
        {path ? sector.standards : 'Discuss your scope'}
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </>
  );
  const shell =
    'w-[260px] flex-none rounded-xl border border-[var(--border-hairline)] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:w-[300px]';
  return (
    <li aria-hidden={isCopy || undefined} className={`${shell} transition-colors hover:border-[var(--accent-copper)]`}>
      <SpaLink to={to} tabIndex={isCopy ? -1 : undefined} className="group block h-full px-5 py-6 text-center">
        {body}
      </SpaLink>
    </li>
  );
}

interface MarqueeRowProps {
  label: string;
  sectors: readonly SectorItem[];
  isReverse?: boolean;
}

/** One scrolling row. The second copy is hidden from assistive tech and exists only for the seamless loop. */
function MarqueeRow({ label, sectors, isReverse = false }: MarqueeRowProps) {
  const set = Array.from({ length: REPEATS_PER_SET }, () => sectors).flat();
  const renderSet = (isCopy: boolean) => (
    <ul aria-hidden={isCopy || undefined} aria-label={isCopy ? undefined : label} className="m-0 flex list-none gap-6 p-0 pr-6">
      {set.map((sector, i) => (
        <SectorCard key={`${sector.id}-${i}`} sector={sector} isCopy={isCopy || i >= sectors.length} />
      ))}
    </ul>
  );
  return (
    <div className="mecf-marquee">
      <div className={`mecf-marquee-track ${isReverse ? 'mecf-marquee-reverse' : ''}`}>
        {renderSet(false)}
        {renderSet(true)}
      </div>
    </div>
  );
}

/** "Who we serve": the ten industry sectors as two counter-scrolling rows. Informational only. */
export function IndustriesMarquee() {
  const [isPaused, setIsPaused] = useState(false);
  return (
    <section
      aria-labelledby="industries-heading"
      className={`relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-16 lg:py-24 ${isPaused ? 'mecf-marquee-paused' : ''}`}
    >
      <div className="page-container">
        <header className="mx-auto max-w-[640px] text-center">
          <SectionEyebrow isCentered>Industries</SectionEyebrow>
          <h2
            id="industries-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] md:text-4xl"
          >
            Who we serve across India
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            Supporting critical hardware development across {INDUSTRY_SECTORS.length} vital industry segments.
          </p>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-white px-4 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-green)] motion-reduce:hidden"
          >
            {isPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            {isPaused ? 'Play scrolling' : 'Pause scrolling'}
          </button>
        </header>
      </div>

      <div className="mt-12 flex flex-col gap-6 lg:mt-14">
        <MarqueeRow label="Industries, first group" sectors={ROW_ONE} />
        <MarqueeRow label="Industries, second group" sectors={ROW_TWO} isReverse />
      </div>
    </section>
  );
}
