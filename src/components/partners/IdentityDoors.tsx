import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PARTNERS, stageLabel, type ConsortiumPartner } from '../../data/partnersContent';
import { FADE, LAYOUT } from '../../motion/tokens';
import { PartnerLogo } from './PartnerLogo';
import { PROFILE_CHANGE_EVENT, openPartnerProfile, syncPartnerProfile } from './PartnerProfiles';

const DEFAULT_ACTIVE = 0;
const COUNT = PARTNERS.length;
const DESKTOP_QUERY = '(min-width: 1024px)';

/** Verified service-stage connections for a partner, or the explicit institutional-role state. */
function StageList({ partner }: { partner: ConsortiumPartner }) {
  if (partner.stages.length === 0) {
    return <p className="m-0 text-sm text-[#52525B]">Institutional partner</p>;
  }
  return (
    <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
      {partner.stages.map((s) => (
        <li key={s} className="text-sm text-[#0B162C]">
          {stageLabel(s)}
        </li>
      ))}
    </ul>
  );
}

function PreviewContent({ partner }: { partner: ConsortiumPartner }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-6">
        <PartnerLogo partner={partner} isStartAligned className="h-20 w-40 sm:h-24 sm:w-48" />
        <span className="font-mono text-xs tracking-[0.14em] text-[#52525B]">{partner.number} / 05</span>
      </div>
      <div>
        <h3 className="m-0 font-sans text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#0B162C]">
          {partner.fullName}
        </h3>
        <p className="mt-2 text-sm text-[#52525B]">{partner.role}</p>
      </div>
      <p className="m-0 max-w-[560px] text-[15px] leading-relaxed text-[#52525B]">{partner.description}</p>
      <div className="border-t border-[#E5E5E0] pt-5">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Service connections</p>
        <StageList partner={partner} />
      </div>
      <div>
        <button
          type="button"
          onClick={() => openPartnerProfile(partner.id)}
          className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-[#8A4F16] underline-offset-4 hover:underline"
        >
          View full profile <span aria-hidden="true">&nbsp;→</span>
        </button>
      </div>
    </div>
  );
}

interface RowProps {
  partner: ConsortiumPartner;
  isActive: boolean;
  onSelect: (index: number, source: 'hover' | 'other') => void;
  index: number;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}

function DirectoryRow({ partner, isActive, onSelect, index, onKeyDown, buttonRef }: RowProps) {
  return (
    <li className="relative border-b border-[#E5E5E0] first:border-t">
      {isActive && (
        <motion.span
          layoutId="directory-active-bar"
          transition={LAYOUT}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3px] bg-[#D88A45]"
        />
      )}
      <button
        ref={buttonRef}
        type="button"
        id={`directory-row-${partner.id}`}
        aria-expanded={isActive}
        aria-controls={`directory-preview-${partner.id}`}
        aria-current={isActive ? 'true' : undefined}
        onMouseEnter={() => onSelect(index, 'hover')}
        onFocus={() => onSelect(index, 'other')}
        onClick={() => onSelect(index, 'other')}
        onKeyDown={onKeyDown}
        className="flex min-h-[72px] w-full cursor-pointer items-center gap-5 py-4 pl-5 pr-2 text-left"
      >
        <span className="w-7 flex-none font-mono text-xs tracking-[0.14em] text-[#52525B]">{partner.number}</span>
        <span className="min-w-0 flex-1">
          <span
            className={`block font-sans text-lg font-semibold leading-snug tracking-[-0.025em] ${
              isActive ? 'text-[#0B162C]' : 'text-[#3F3F46]'
            }`}
          >
            {partner.name}
          </span>
          <span className="mt-0.5 block text-[13px] leading-snug text-[#52525B]">{partner.role}</span>
        </span>
        <span
          aria-hidden="true"
          className={`flex-none text-lg text-[#8A4F16] motion-safe:transition-opacity motion-safe:duration-150 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        >
          →
        </span>
      </button>
      {/* Mobile and tablet: the preview opens beneath the active row. */}
      <div id={`directory-preview-${partner.id}`} className="lg:hidden">
        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              key="m-preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0 } }}
              transition={FADE}
              className="px-5 pb-7 pt-2"
            >
              <PreviewContent partner={partner} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

function DesktopPreview({ partner }: { partner: ConsortiumPartner }) {
  return (
    <div
      aria-live="polite"
      className="hidden rounded-lg border border-[#E5E5E0] bg-white p-8 lg:block xl:p-10"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={partner.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={FADE}
        >
          <PreviewContent partner={partner} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * Editorial split index: a numbered directory on the left, one framed preview on the right. Hover, focus, click
 * and arrow keys select a row; the selection also moves the profile slider below. Below 1024px the preview
 * opens under the active row instead, so nothing depends on hover.
 */
export function IdentityDoors() {
  const [active, setActive] = useState(DEFAULT_ACTIVE);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, source: 'hover' | 'other') => {
    if (source === 'hover' && !window.matchMedia(DESKTOP_QUERY).matches) return;
    setActive(index);
    syncPartnerProfile(PARTNERS[index].id);
  };

  // Follow the profile slider when it is moved with its own arrows, tabs, swipe or scroll.
  useEffect(() => {
    const handleChange = (event: Event) => {
      const index = (event as CustomEvent<number>).detail;
      if (Number.isInteger(index) && index >= 0 && index < COUNT) setActive(index);
    };
    window.addEventListener(PROFILE_CHANGE_EVENT, handleChange);
    return () => window.removeEventListener(PROFILE_CHANGE_EVENT, handleChange);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyToIndex: Record<string, number> = {
      ArrowDown: (active + 1) % COUNT,
      ArrowUp: (active + COUNT - 1) % COUNT,
      Home: 0,
      End: COUNT - 1,
    };
    const next = keyToIndex[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next, 'other');
    rowRefs.current[next]?.focus();
  };

  return (
    <section id="directory" aria-labelledby="directory-heading" className="bg-[#FAFAF9]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">The consortium</p>
        <h2
          id="directory-heading"
          className="mt-4 max-w-[900px] font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl lg:text-5xl"
        >
          Five organisations. One consortium.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[#52525B] md:text-lg">
          <span className="hidden lg:inline">
            Hover, focus or use the arrow keys to move through the directory. Each selection opens its summary and
            moves the profiles below.
          </span>
          <span className="lg:hidden">Select a partner to open its summary. One stays open at a time.</span>
        </p>
        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <ul aria-label="Consortium partners" className="m-0 list-none p-0">
            {PARTNERS.map((partner, i) => (
              <DirectoryRow
                key={partner.id}
                partner={partner}
                index={i}
                isActive={i === active}
                onSelect={select}
                onKeyDown={onKeyDown}
                buttonRef={(el) => {
                  rowRefs.current[i] = el;
                }}
              />
            ))}
          </ul>
          <DesktopPreview partner={PARTNERS[active]} />
        </div>
      </div>
    </section>
  );
}
