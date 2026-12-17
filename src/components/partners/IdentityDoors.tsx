import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react';
import { PARTNERS, SHOW_REVIEW_PLACEHOLDERS, type ConsortiumPartner } from '../../data/partnersContent';
import { ResilientImage } from '../ResilientImage';
import { PartnerLogo } from './PartnerLogo';
import { openPartnerProfile } from './PartnerProfiles';

const DEFAULT_ACTIVE = 0;
const LAST = PARTNERS.length - 1;

function PhotoRequiredTag() {
  return (
    <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2.5 py-1.5 font-mono text-[11px] leading-snug text-[#8A4F16]">
      [PHOTO REQUIRED]
    </span>
  );
}

interface DoorProps {
  partner: ConsortiumPartner;
  isActive: boolean;
  onActivate: () => void;
}

/** One vertical panel. The active door widens, enlarges its logo and reveals its description. */
function Door({ partner, isActive, onActivate }: DoorProps) {
  return (
    <button
      type="button"
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={() => openPartnerProfile(partner.id)}
      aria-label={`${partner.name}: open profile`}
      style={{ flexGrow: isActive ? 3.4 : 1 }}
      className="group relative min-w-0 basis-0 cursor-pointer overflow-hidden bg-[var(--mecf-ink)] text-left motion-safe:transition-[flex-grow] motion-safe:duration-[650ms] motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]"
    >
      <ResilientImage
        src={partner.photo}
        alt=""
        fallbackTitle={partner.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,44,0.55),rgba(11,22,44,0.9))]"
      />
      <span className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="font-mono text-[13px] text-[var(--mecf-amber)]">{partner.number}</span>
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
      <span className="absolute inset-x-0 bottom-0 block p-5 xl:p-6">
        <PartnerLogo
          partner={partner}
          className={`mb-4 motion-safe:transition-[width,height] motion-safe:duration-500 ${isActive ? 'h-24 w-44 xl:h-[100px] xl:w-[200px]' : 'h-[60px] w-24 xl:h-[72px] xl:w-[120px]'}`}
        />
        <span className="block font-display text-lg font-extrabold leading-tight tracking-tight text-white xl:text-[22px]">
          {partner.name}
        </span>
        <span
          className={`block overflow-hidden motion-safe:transition-[opacity,max-height] motion-safe:duration-500 ${isActive ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <span className="mt-3 block max-w-[340px] text-sm leading-relaxed text-[rgba(232,237,247,0.78)]">
            {partner.description}
          </span>
          <span className="mt-3.5 inline-flex items-center gap-2 font-mono text-xs text-[var(--mecf-amber)]">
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
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[var(--mecf-ink)]/85 text-white transition-colors hover:bg-[var(--mecf-ink)] ${direction === 'prev' ? '-left-5' : '-right-5'}`}
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

function DoorsRow() {
  const [active, setActive] = useState(DEFAULT_ACTIVE);
  const step = (delta: number) => setActive((i) => (i + delta + PARTNERS.length) % PARTNERS.length);

  return (
    <div className="relative hidden lg:block">
      <div role="group" aria-label="Consortium partners" className="flex h-[620px] gap-0.5 bg-white/15 xl:h-[660px]">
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

/** Mobile and tablet: one panel open at a time, no hover dependency. */
function DoorsAccordion() {
  const [open, setOpen] = useState<number | null>(0);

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
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex min-h-[72px] w-full cursor-pointer items-center gap-3.5 py-2.5 text-left"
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
            <div id={panelId} hidden={!isOpen} className="pb-6">
              {isOpen && (
                <>
                  <ResilientImage
                    src={partner.photo}
                    alt={partner.photoCaption}
                    fallbackTitle={partner.name}
                    className="block h-[200px] w-full object-cover md:h-[300px]"
                  />
                  {SHOW_REVIEW_PLACEHOLDERS && partner.photoNeedsReplacement && (
                    <p className="mt-2.5">
                      <PhotoRequiredTag />
                    </p>
                  )}
                  <p className="mt-4 text-[15px] leading-relaxed text-[rgba(232,237,247,0.78)]">
                    {partner.description}
                  </p>
                  <p className="mt-3.5 font-mono text-xs text-[var(--mecf-amber)]">{partner.role}</p>
                  <button
                    type="button"
                    onClick={() => openPartnerProfile(partner.id)}
                    className="mt-1.5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-white"
                  >
                    Learn more <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function IdentityDoors() {
  return (
    <section id="doors" aria-labelledby="doors-heading" className="bg-[var(--mecf-navy-2)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 md:py-[88px] lg:px-10 lg:py-28">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-amber)]">Five identity doors</p>
        <h2
          id="doors-heading"
          className="max-w-[900px] font-display text-3xl font-extrabold leading-[1.08] tracking-tighter text-white md:text-4xl lg:text-5xl"
        >
          Five organisations. One consortium.
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[rgba(232,237,247,0.78)] md:text-lg">
          <span className="hidden lg:inline">
            Hover or focus a partner to open it, use the arrows to step through, then select it for the full profile.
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
