import { useState, type MouseEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';
import { PARTNERS, SHOW_REVIEW_PLACEHOLDERS, stageLabel, type ConsortiumPartner } from '../../data/partnersContent';
import { prefersReducedMotion } from '../../engine/env';
import { ResilientImage } from '../ResilientImage';
import { PartnerLogo } from './PartnerLogo';
import { openPartnerProfile } from './PartnerProfiles';

const DEFAULT_ACTIVE = 0;
const LAST = PARTNERS.length - 1;
/** Active door takes this share relative to 1 for each neighbour, so neighbours visibly narrow. */
const ACTIVE_GROW = 5;
/** Matches the accordion panel transition, so the header is scrolled into view once it settles. */
const ACCORDION_SETTLE_MS = 520;
const HEADER_CLEARANCE_PX = 96;
const HEADER_TOLERANCE_PX = 8;

function PhotoRequiredTag() {
  return (
    <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2.5 py-1.5 font-mono text-[11px] leading-snug text-[#8A4F16]">
      [PHOTO REQUIRED]
    </span>
  );
}

/** Verified service-stage connections for a partner, or the explicit institutional-role state. */
function StageChips({ partner, isDark }: { partner: ConsortiumPartner; isDark: boolean }) {
  const chip = isDark ? 'border-white/40 text-white' : 'border-[var(--mecf-blueprint-border)] text-[var(--mecf-ink)]';
  if (partner.stages.length === 0) {
    return (
      <span className={`inline-block border border-dashed px-2 py-1 font-mono text-[11px] ${chip}`}>
        Institutional role · not tied to a service stage
      </span>
    );
  }
  return (
    <span className="flex flex-wrap gap-1.5">
      {partner.stages.map((s) => (
        <span key={s} className={`border px-2 py-1 font-mono text-[11px] ${chip}`}>
          {stageLabel(s)}
        </span>
      ))}
    </span>
  );
}

interface DoorProps {
  partner: ConsortiumPartner;
  isActive: boolean;
  onActivate: () => void;
}

/**
 * One vertical door. The active door opens wide with a lit amber lintel and full colour; neighbours contract,
 * desaturate and fall back to a vertical nameplate. Role and service connections appear only on the open door.
 */
function Door({ partner, isActive, onActivate }: DoorProps) {
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={() => openPartnerProfile(partner.id)}
      aria-label={`${partner.name}: open profile`}
      style={{ flexGrow: isActive ? ACTIVE_GROW : 1 }}
      className={`group relative min-w-0 basis-0 cursor-pointer overflow-hidden border-t-4 bg-[var(--mecf-ink)] text-left motion-safe:transition-[flex-grow,border-color] motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] ${
        isActive ? 'border-[var(--mecf-amber)]' : 'border-white/20'
      }`}
    >
      <ResilientImage
        src={partner.photo}
        alt={partner.photoCaption}
        fallbackTitle={partner.name}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-[filter,transform] motion-safe:duration-700 ${
          isActive ? 'scale-100' : 'scale-110 brightness-75 grayscale'
        }`}
      />
      {/* Two stacked scrims. The gradient fades only after the copy has gone, so white text is never left over bright photo. */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 motion-safe:transition-colors motion-safe:duration-700 ${
          isActive ? 'bg-[rgba(11,22,44,0.35)]' : 'bg-[rgba(11,22,44,0.55)] motion-safe:delay-[400ms]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(11,22,44,0.92))] motion-safe:transition-opacity motion-safe:duration-500 ${
          isActive ? 'opacity-100' : 'opacity-0 motion-safe:delay-[400ms]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 border border-white/25 motion-safe:transition-opacity motion-safe:duration-500 ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <span className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="bg-[var(--mecf-ink)]/80 px-1.5 py-0.5 font-mono text-[13px] text-[var(--mecf-amber)]">{partner.number}</span>
        <ArrowRight
          aria-hidden="true"
          className={`h-4 w-4 text-white motion-safe:transition-opacity motion-safe:duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}
        />
      </span>
      {SHOW_REVIEW_PLACEHOLDERS && partner.photoNeedsReplacement && (
        <span className="absolute left-3 top-12">
          <PhotoRequiredTag />
        </span>
      )}

      {/* Vertical nameplate, shown only while the door is closed */}
      <span
        aria-hidden="true"
        className={`absolute bottom-[104px] left-1/2 -translate-x-1/2 font-display text-lg font-extrabold tracking-tight text-white [writing-mode:vertical-rl] rotate-180 motion-safe:transition-opacity motion-safe:duration-300 ${
          isActive ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {partner.name}
      </span>

      <span className="absolute inset-x-0 bottom-0 block p-5 xl:p-7">
        <PartnerLogo
          partner={partner}
          className={`mb-4 motion-safe:transition-[width,height] motion-safe:duration-500 ${
            isActive ? 'h-24 w-44 xl:h-[100px] xl:w-[200px]' : 'h-[52px] w-full max-w-[96px]'
          }`}
        />
        <span
          className={`block overflow-hidden motion-safe:transition-[opacity,max-height] motion-safe:duration-500 ${
            isActive ? 'max-h-[360px] opacity-100 motion-safe:delay-150' : 'max-h-0 opacity-0'
          }`}
        >
          <span className="block font-display text-xl font-extrabold leading-tight tracking-tight text-white xl:text-[26px]">
            {partner.name}
          </span>
          <span className="mt-2 block font-mono text-xs leading-snug text-[var(--mecf-amber)]">{partner.role}</span>
          <span className="mt-3 block max-w-[420px] text-sm leading-relaxed text-[rgba(232,237,247,0.82)]">
            {partner.description}
          </span>
          <span className="mt-4 block font-mono text-[11px] uppercase tracking-wide text-white/60">
            Service connections
          </span>
          <span className="mt-2 block">
            <StageChips partner={partner} isDark />
          </span>
          <span className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[var(--mecf-amber)]">
            Learn more <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </span>
      </span>
    </button>
  );
}

function ArrowButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous partner' : 'Next partner'}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[var(--mecf-ink)]/85 text-white transition-colors hover:bg-[var(--mecf-ink)] ${direction === 'prev' ? 'left-0' : 'right-0'}`}
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

function DoorsRow() {
  const [active, setActive] = useState(DEFAULT_ACTIVE);
  const step = (delta: number) => setActive((i) => (i + delta + PARTNERS.length) % PARTNERS.length);

  return (
    <div className="relative hidden lg:block lg:px-14">
      <div role="group" aria-label="Consortium partners" className="flex h-[640px] gap-1 bg-white/10 xl:h-[680px]">
        {PARTNERS.map((partner, i) => (
          <Door key={partner.id} partner={partner} isActive={i === active} onActivate={() => setActive(i)} />
        ))}
      </div>
      <ArrowButton direction="prev" onClick={() => step(-1)} />
      <ArrowButton direction="next" onClick={() => step(1)} />
      <p className="sr-only" aria-live="polite">
        {PARTNERS[Math.min(active, LAST)].name} selected
      </p>
    </div>
  );
}

/** Mobile and tablet: one panel open at a time, animated, no hover dependency. */
function DoorsAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    const header = event.currentTarget;
    const isOpening = open !== index;
    setOpen(isOpening ? index : null);
    if (!isOpening) return;
    // The previously open panel collapses above this one; once it settles, bring the new header to the top.
    window.setTimeout(
      () => {
        if (Math.abs(header.getBoundingClientRect().top - HEADER_CLEARANCE_PX) > HEADER_TOLERANCE_PX) {
          window.scrollTo({
            top: window.scrollY + header.getBoundingClientRect().top - HEADER_CLEARANCE_PX,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          });
        }
      },
      prefersReducedMotion() ? 0 : ACCORDION_SETTLE_MS,
    );
  };

  return (
    <ul className="m-0 list-none border-t border-white/15 p-0 lg:hidden">
      {PARTNERS.map((partner, i) => {
        const isOpen = open === i;
        const panelId = `door-panel-${partner.id}`;
        return (
          <li key={partner.id} className="border-b border-white/15">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={(e) => toggle(i, e)}
              className={`flex min-h-[72px] w-full cursor-pointer items-center gap-3.5 border-l-[3px] py-2.5 pr-1 text-left motion-safe:transition-[background-color,padding] motion-safe:duration-300 ${
                isOpen ? 'border-[var(--mecf-amber)] bg-white/[0.06] pl-3.5' : 'border-transparent pl-0'
              }`}
            >
              <span className="w-[22px] font-mono text-xs text-[var(--mecf-amber)]">{partner.number}</span>
              <PartnerLogo partner={partner} className="h-11 w-16" />
              <span className="min-w-0 flex-1 font-display text-[17px] font-bold leading-tight text-white">
                {partner.name}
              </span>
              {isOpen ? (
                <Minus aria-hidden="true" className="h-5 w-5 flex-none text-[var(--mecf-amber)]" />
              ) : (
                <Plus aria-hidden="true" className="h-5 w-5 flex-none text-[var(--mecf-amber)]" />
              )}
            </button>
            <div
              id={panelId}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <div inert={!isOpen} className="pb-6 pt-1">
                  <div className="relative">
                    <ResilientImage
                      src={partner.photo}
                      alt={partner.photoCaption}
                      fallbackTitle={partner.name}
                      loading="lazy"
                      className="block h-[200px] w-full object-cover md:h-[300px]"
                    />
                    <span className="absolute inset-x-0 bottom-0 border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)]/90 px-3 py-2 font-mono text-[11px] text-[#E8EDF7]">
                      {partner.photoCaption}
                    </span>
                  </div>
                  {SHOW_REVIEW_PLACEHOLDERS && partner.photoNeedsReplacement && (
                    <p className="mt-2.5">
                      <PhotoRequiredTag />
                    </p>
                  )}
                  <p className="mt-4 text-[15px] leading-relaxed text-[rgba(232,237,247,0.82)]">
                    {partner.description}
                  </p>
                  <p className="mt-3.5 font-mono text-xs text-[var(--mecf-amber)]">{partner.role}</p>
                  <p className="mb-2 mt-4 font-mono text-[11px] uppercase tracking-wide text-white/60">
                    Service connections
                  </p>
                  <StageChips partner={partner} isDark />
                  <button
                    type="button"
                    onClick={() => openPartnerProfile(partner.id)}
                    className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-white"
                  >
                    Learn more <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function IdentityDoors() {
  return (
    <section id="doors" aria-labelledby="doors-heading" className="lab-canvas">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 md:py-[88px] lg:px-10 lg:py-28">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--lab-amber-text)]">The consortium</p>
        <h2
          id="doors-heading"
          className="max-w-[900px] font-display text-3xl font-extrabold leading-[1.08] tracking-tighter text-[var(--lab-ink)] md:text-4xl lg:text-5xl"
        >
          Five organisations. One consortium.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--lab-body)] md:text-lg">
          <span className="hidden lg:inline">
            Hover or focus a door to open it; its neighbours close. Use the arrows to step through, then select it for
            the full profile.
          </span>
          <span className="lg:hidden">Select a partner to open its summary. One stays open at a time.</span>
        </p>
        <div className="mt-8 md:mt-11 lg:mt-12">
          <DoorsRow />
          <DoorsAccordion />
        </div>
      </div>
    </section>
  );
}
