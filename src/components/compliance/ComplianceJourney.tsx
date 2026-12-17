import { useRef, useState, type KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { JOURNEY, SHORT_CODE } from '../../data/complianceContent';
import { ResilientImage } from '../ResilientImage';
import { FOCUS_RING, PAGE_GUTTER, SectionHead, SECTION_PAD } from './ui';

const DEFAULT_STAGE = 2;

interface ComplianceJourneyProps {
  onViewStandard: (code: string) => void;
}

export function ComplianceJourney({ onViewStandard }: ComplianceJourneyProps) {
  const [active, setActive] = useState(DEFAULT_STAGE);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stage = JOURNEY[active];
  const progress = (active / (JOURNEY.length - 1)) * 100;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = JOURNEY.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: Math.min(active + 1, last),
      ArrowDown: Math.min(active + 1, last),
      ArrowLeft: Math.max(active - 1, 0),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="journey" className={`bg-[var(--mecf-ink)] ${SECTION_PAD} scroll-mt-[90px]`}>
      <div className={PAGE_GUTTER}>
        <SectionHead
          isDark
          label="Compliance journey"
          title="From early engineering to formal testing."
          lead="Four stages connect engineering and testing activity. Not every product needs every stage, and testing does not by itself confer certification."
        />

        <div className="relative mt-12 lg:mt-14">
          <span
            aria-hidden="true"
            className="absolute left-[18px] right-[18px] top-[17px] hidden h-0.5 bg-white/15 lg:block"
          >
            <span
              className="block h-0.5 bg-[var(--mecf-amber)] transition-[width] duration-500 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </span>
          <div
            role="tablist"
            aria-label="Compliance journey stages"
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
            className="relative grid gap-2 lg:grid-cols-4 lg:gap-0"
          >
            {JOURNEY.map((s, i) => {
              const isActive = i === active;
              return (
                <button
                  key={s.num}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`journey-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="journey-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`relative flex items-center gap-3.5 border p-3 text-left cursor-pointer lg:block lg:border-0 lg:p-0 lg:pt-[34px] ${FOCUS_RING} ${
                    isActive ? 'border-[var(--mecf-amber)]' : 'border-white/15'
                  }`}
                >
                  <span
                    className={`z-[1] flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-mono text-xs lg:absolute lg:left-0 lg:top-0 ${
                      isActive
                        ? 'border-[var(--mecf-amber)] bg-[var(--mecf-amber)] text-[var(--mecf-ink)]'
                        : 'border-white/30 bg-[var(--mecf-navy-2)] text-[#E8EDF7]'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span
                    className={`font-display text-base font-bold leading-tight lg:mt-3.5 lg:block lg:pr-4 lg:text-lg ${
                      isActive ? 'text-white' : 'text-white/75'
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
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${active}`}
          tabIndex={0}
          className={`mt-10 grid gap-8 border-t border-white/15 pt-9 lg:mt-12 lg:grid-cols-2 lg:gap-12 lg:pt-12 ${FOCUS_RING}`}
        >
          <div>
            <p className="font-mono text-xs text-[var(--mecf-amber)]">Stage {stage.num} selected</p>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-white lg:text-4xl">
              {stage.title}
            </h3>
            <p className="mt-4 max-w-[560px] text-[17px] leading-relaxed text-white/75">{stage.description}</p>
          </div>
          <div>
            <p className="mb-3.5 font-mono text-xs text-[var(--mecf-amber)]">Relevant capabilities</p>
            <ul className="flex flex-col gap-2.5">
              {stage.capabilities.map((c) => (
                <li key={c} className="flex gap-2.5 text-[15px] text-[#E8EDF7]">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--mecf-amber)]" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <p className="mb-3 mt-6 font-mono text-xs text-[var(--mecf-amber)]">Verified partner connection</p>
            <span className="inline-flex items-center gap-2.5 border border-white/30 px-3 py-2">
              <span className="flex h-10 w-14 items-center justify-center bg-white">
                <ResilientImage
                  src={stage.partnerLogo}
                  alt=""
                  fallbackTitle={stage.partnerName}
                  className="max-h-8 max-w-[48px] object-contain"
                />
              </span>
              <span className="text-sm text-white">{stage.partnerName}</span>
            </span>

            <p className="mb-3 mt-6 font-mono text-xs text-[var(--mecf-amber)]">Related standards</p>
            <div className="flex flex-wrap gap-2">
              {stage.codes.length > 0 ? (
                stage.codes.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => onViewStandard(c)}
                    className={`min-h-[36px] border border-white/40 px-2.5 font-mono text-xs text-[#E8EDF7] transition-colors hover:border-white cursor-pointer ${FOCUS_RING}`}
                  >
                    {SHORT_CODE[c] ?? c}
                  </button>
                ))
              ) : (
                <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2 py-1 font-mono text-[11px] text-[#8A4F16]">
                  No standard mapping in project data
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
