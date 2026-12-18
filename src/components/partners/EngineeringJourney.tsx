import { useRef, useState, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { JOURNEY_STAGES, PARTNER_BY_ID } from '../../data/partnersContent';
import { PartnerLogo } from './PartnerLogo';

const DEFAULT_STAGE = 2;
const STAGE_COUNT = JOURNEY_STAGES.length;

interface EngineeringJourneyProps {
  onNavigate: (pageId: string) => void;
}

/** Four-stage connected journey. Tabs follow the WAI-ARIA tabs pattern (arrow keys, Home, End). */
export function EngineeringJourney({ onNavigate }: EngineeringJourneyProps) {
  const [active, setActive] = useState(DEFAULT_STAGE);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = JOURNEY_STAGES[active];
  const fillPct = Math.round((active / (STAGE_COUNT - 1)) * 100);

  const focusTab = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyToIndex: Record<string, number> = {
      ArrowRight: (active + 1) % STAGE_COUNT,
      ArrowDown: (active + 1) % STAGE_COUNT,
      ArrowLeft: (active + STAGE_COUNT - 1) % STAGE_COUNT,
      ArrowUp: (active + STAGE_COUNT - 1) % STAGE_COUNT,
      Home: 0,
      End: STAGE_COUNT - 1,
    };
    const next = keyToIndex[event.key];
    if (next === undefined) return;
    event.preventDefault();
    focusTab(next);
  };

  return (
    <section id="journey" aria-labelledby="journey-heading" className="lab-canvas">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 md:py-[88px] lg:px-10 lg:py-28">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--lab-amber-text)]">Connected engineering journey</p>
        <h2
          id="journey-heading"
          className="max-w-[900px] font-display text-3xl font-extrabold leading-[1.08] tracking-tighter text-[var(--lab-ink)] md:text-4xl lg:text-5xl"
        >
          Different expertise. One connected facility.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--lab-body)] md:text-lg">
          Four service stages take a product from design to validation. Select a stage to see its capabilities and the
          partner behind it.
        </p>

        <div className="relative mt-8 md:mt-12 lg:mt-14">
          <span
            aria-hidden="true"
            className="absolute left-[18px] right-[18px] top-[17px] hidden h-0.5 bg-[var(--lab-border)] md:block"
          >
            <span
              className="block h-full bg-[var(--mecf-amber)] motion-safe:transition-[width] motion-safe:duration-500"
              style={{ width: `${fillPct}%` }}
            />
          </span>
          <div role="tablist" aria-label="Engineering stages" className="grid gap-2 md:grid-cols-4 md:gap-0">
            {JOURNEY_STAGES.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.n}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`journey-tab-${s.n}`}
                  aria-selected={isActive}
                  aria-controls="journey-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onKeyDown}
                  className={`relative flex cursor-pointer items-center gap-3.5 border p-3 text-left md:block md:border-0 md:p-0 md:pt-[34px] ${
                    isActive ? 'border-[var(--mecf-amber)]' : 'border-[var(--lab-border)]'
                  }`}
                >
                  <span
                    className={`z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 font-mono text-xs md:absolute md:left-0 md:top-0 ${
                      isActive
                        ? 'border-[var(--mecf-amber)] bg-[var(--mecf-amber)] text-[var(--mecf-ink)]'
                        : 'border-[#CBD5E1] bg-white text-[var(--lab-ink)]'
                    }`}
                  >
                    {s.n}
                  </span>
                  <span
                    className={`block font-display text-base font-bold leading-tight md:mt-3.5 md:pr-4 lg:text-lg ${
                      isActive ? 'text-[var(--lab-ink)]' : 'text-[var(--lab-body)]'
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id="journey-panel"
          aria-labelledby={`journey-tab-${stage.n}`}
          className="mt-8 grid gap-7 border-t border-[var(--lab-border)] pt-7 md:mt-12 md:grid-cols-2 md:gap-10 md:pt-10 lg:mt-14 lg:gap-16 lg:pt-12"
        >
          <div>
            <p className="font-mono text-xs text-[var(--lab-amber-text)]">
              Stage {stage.n} selected · {stage.where}
            </p>
            <h3 className="mt-3 font-display text-[26px] font-extrabold leading-tight tracking-tight text-[var(--lab-ink)] md:text-3xl lg:text-4xl">
              {stage.title}
            </h3>
            <p className="mt-4 max-w-[560px] text-[17px] leading-relaxed text-[var(--lab-body)]">
              {stage.description}
            </p>
          </div>
          <div>
            <p className="mb-3.5 font-mono text-xs text-[var(--lab-amber-text)]">MECF capabilities</p>
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {stage.capabilities.map((item) => (
                <li key={item} className="flex gap-2.5 text-[15px] leading-normal text-[var(--lab-ink)]">
                  <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 flex-none text-[var(--lab-amber-text)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mb-3 mt-6 font-mono text-xs text-[var(--lab-amber-text)]">Verified partner connection</p>
            <div className="flex flex-wrap gap-2.5">
              {stage.partnerIds.map((id) => {
                const partner = PARTNER_BY_ID[id];
                return (
                  <span key={id} className="inline-flex items-center gap-2.5 border border-[#CBD5E1] px-3 py-2">
                    <PartnerLogo partner={partner} className="h-10 w-14" />
                    <span className="text-sm text-[var(--lab-ink)]">{partner.name}</span>
                  </span>
                );
              })}
            </div>
            <p className="mt-3.5 text-[13px] leading-normal text-[var(--lab-body)]">
              Institutional partners are not tied to a service stage in the project data.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex min-h-[50px] cursor-pointer items-center rounded-[2px] border border-[#CBD5E1] bg-white px-6 text-[15px] font-semibold text-[var(--lab-ink)] transition-colors hover:bg-[var(--lab-muted-surface)]"
          >
            View the Services page
          </button>
        </div>
      </div>
    </section>
  );
}
