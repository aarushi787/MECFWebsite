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
    <section id="journey" aria-labelledby="journey-heading" className="border-t border-[#E5E5E0] bg-[#FAFAF9]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Connected engineering journey</p>
        <h2
          id="journey-heading"
          className="mt-4 max-w-[900px] font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl lg:text-5xl"
        >
          Different expertise. One connected facility.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[#52525B] md:text-lg">
          Four service stages take a product from design to validation. Select a stage to see its capabilities and the
          partner behind it.
        </p>

        <div className="relative mt-8 md:mt-12 lg:mt-14">
          <span
            aria-hidden="true"
            className="absolute left-[18px] right-[calc(25%-18px)] top-[17px] hidden h-0.5 bg-[#E5E5E0] md:block"
          >
            <span
              className="block h-full bg-[#D88A45] motion-safe:transition-[width] motion-safe:duration-500"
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
                  className={`relative flex cursor-pointer items-center gap-3.5 rounded-md border bg-white p-3 text-left md:block md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pt-[34px] ${
                    isActive ? 'border-[#D88A45]' : 'border-[#E5E5E0]'
                  }`}
                >
                  <span
                    className={`z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 font-mono text-xs md:absolute md:left-0 md:top-0 ${
                      isActive
                        ? 'border-[#D88A45] bg-[#D88A45] text-[#0B162C]'
                        : 'border-[#E5E5E0] bg-white text-[#0B162C]'
                    }`}
                  >
                    {s.n}
                  </span>
                  <span
                    className={`block font-sans text-base font-semibold leading-tight tracking-[-0.025em] md:mt-3.5 md:pr-4 lg:text-lg ${
                      isActive ? 'text-[#0B162C]' : 'text-[#52525B]'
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
          className="mt-8 grid gap-7 border-t border-[#E5E5E0] pt-7 md:mt-12 md:grid-cols-2 md:gap-10 md:pt-10 lg:mt-14 lg:gap-16 lg:pt-12"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">
              Stage {stage.n} · {stage.where}
            </p>
            <h3 className="mt-3 font-sans text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[#0B162C] md:text-3xl lg:text-4xl">
              {stage.title}
            </h3>
            <p className="mt-4 max-w-[560px] text-[17px] leading-relaxed text-[#52525B]">
              {stage.description}
            </p>
          </div>
          <div>
            <p className="mb-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">MECF capabilities</p>
            <ul className="m-0 flex list-none flex-col p-0">
              {stage.capabilities.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-[#E5E5E0] py-3 text-[15px] leading-normal text-[#0B162C] last:border-b"
                >
                  <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 flex-none text-[#2F6F52]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mb-3 mt-7 font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Partner connection</p>
            <div className="flex flex-wrap gap-2.5">
              {stage.partnerIds.map((id) => {
                const partner = PARTNER_BY_ID[id];
                return (
                  <span key={id} className="inline-flex items-center gap-3">
                    <PartnerLogo partner={partner} className="h-12 w-20" />
                    <span className="text-sm font-medium text-[#0B162C]">{partner.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex min-h-[48px] cursor-pointer items-center rounded-md border border-[#E5E5E0] bg-white px-6 text-[15px] font-medium text-[#0B162C] transition-colors hover:bg-[#FAFAF9]"
          >
            View the Services page
          </button>
        </div>
      </div>
    </section>
  );
}
