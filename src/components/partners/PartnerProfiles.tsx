import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  JOURNEY_STAGES,
  PARTNERS,
  SHOW_REVIEW_PLACEHOLDERS,
  type ConsortiumPartner,
  type PartnerId,
} from '../../data/partnersContent';
import { prefersReducedMotion } from '../../engine/env';
import { ResilientImage } from '../ResilientImage';
import { PartnerLogo } from './PartnerLogo';

const SLIDER_SELECTOR = '[data-profile-slider]';
const COUNT = PARTNERS.length;

function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

function focusProfile(index: number): void {
  document.getElementById(`profile-${PARTNERS[index].id}`)?.focus({ preventScroll: true });
}

/** Slides the track to a partner and moves focus into that slide so keyboard users follow it. */
function slideTo(index: number): void {
  const slider = document.querySelector<HTMLElement>(SLIDER_SELECTOR);
  if (!slider) return;
  slider.scrollTo({
    left: index * slider.clientWidth,
    behavior: scrollBehavior(),
  });
  focusProfile(index);
}

/** Slides the profile track horizontally to a partner and brings the track into view. */
export function openPartnerProfile(id: PartnerId): void {
  const index = PARTNERS.findIndex((p) => p.id === id);
  const slider = document.querySelector<HTMLElement>(SLIDER_SELECTOR);
  if (index < 0 || !slider) return;
  const rect = slider.getBoundingClientRect();
  const isOnScreen = rect.top < window.innerHeight * 0.6 && rect.bottom > 0;
  if (isOnScreen) {
    slideTo(index);
    return;
  }
  // Off screen: jump the track instantly, then let one smooth page scroll bring it into view.
  slider.scrollTo({ left: index * slider.clientWidth, behavior: 'auto' });
  slider.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  focusProfile(index);
}

function Placeholder({ children }: { children: string }) {
  return (
    <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2.5 py-1.5 font-mono text-[11px] leading-snug text-[#8A4F16]">
      {children}
    </span>
  );
}

function ProgressIndicator({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-2.5" role="img" aria-label={`Partner ${index + 1} of ${COUNT}`}>
      {PARTNERS.map((p, i) => (
        <span
          key={p.id}
          className={`h-[3px] ${i === index ? 'w-9 bg-[var(--mecf-amber)]' : 'w-3.5 bg-[var(--mecf-blueprint-border)]'}`}
        />
      ))}
      <span className="ml-1.5 font-mono text-xs text-[var(--mecf-muted)]">
        {index + 1} / {COUNT}
      </span>
    </div>
  );
}

function NavButton({ direction, label, onClick }: { direction: 'prev' | 'next'; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? `Previous partner: ${label}` : `Next partner: ${label}`}
      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-[var(--mecf-ink)] px-4 text-sm font-semibold text-[var(--mecf-ink)] transition-colors hover:bg-[var(--mecf-ink)]/5"
    >
      {direction === 'prev' && <ArrowLeft aria-hidden="true" className="h-4 w-4" />}
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{direction === 'prev' ? 'Prev' : 'Next'}</span>
      {direction === 'next' && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
    </button>
  );
}

function stageLabel(stageNumber: string): string {
  const stage = JOURNEY_STAGES.find((s) => s.n === stageNumber);
  return stage ? `${stage.n} ${stage.title}` : stageNumber;
}

interface ProfileSlideProps {
  partner: ConsortiumPartner;
  index: number;
}

function ProfileSlide({ partner, index }: ProfileSlideProps) {
  const prev = PARTNERS[(index + COUNT - 1) % COUNT];
  const next = PARTNERS[(index + 1) % COUNT];
  const isFlipped = index % 2 === 1;
  const hasStages = partner.stages.length > 0;

  return (
    <section
      id={`profile-${partner.id}`}
      aria-label={`${partner.number} ${partner.name}`}
      tabIndex={-1}
      className={`w-full outline-none flex-none snap-start border-t border-[var(--mecf-blueprint-border)] ${index % 2 ? 'bg-[var(--mecf-blueprint-bg)]' : 'bg-white'}`}
    >
      <div className="mx-auto grid max-w-7xl items-start gap-9 px-5 py-14 sm:px-10 md:py-[72px] lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
        <div className={isFlipped ? 'lg:order-2' : ''}>
          <div className="relative">
            <ResilientImage
              src={partner.photo}
              alt={partner.photoCaption}
              fallbackTitle={partner.name}
              loading="lazy"
              className="block h-[260px] w-full object-cover md:h-[420px] lg:h-[600px]"
            />
            <span className="absolute bottom-0 left-0 max-w-[92%] border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7]">
              {partner.photoCaption}
            </span>
            <span className="absolute right-0 top-0 border-b-2 border-[var(--mecf-amber)] bg-white px-3.5 py-2.5 font-mono text-xs text-[var(--mecf-ink)]">
              {partner.number} / 05
            </span>
          </div>
          {SHOW_REVIEW_PLACEHOLDERS && partner.photoNeedsReplacement && (
            <p className="mt-2.5">
              <Placeholder>[AUTHENTIC FACILITY PHOTOGRAPH REQUIRED] current bench image appears rendered</Placeholder>
            </p>
          )}
        </div>

        <div className={isFlipped ? 'lg:order-1' : ''}>
          <div className="flex items-center gap-5">
            <PartnerLogo partner={partner} className="h-[68px] w-24 md:h-20 md:w-[116px] lg:h-[88px] lg:w-[132px]" />
            <span className="font-mono text-[13px] text-[var(--mecf-emerald-dark)]">Partner {partner.number}</span>
          </div>
          <h3 className="mt-7 font-display text-[28px] font-extrabold leading-[1.08] tracking-tighter text-[var(--mecf-ink)] md:text-4xl lg:text-[44px]">
            {partner.fullName}
          </h3>
          <p className="mt-2.5 text-base text-[var(--mecf-muted)]">{partner.role}</p>
          <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-[var(--mecf-muted)]">
            {partner.description}
          </p>

          <p className="mb-3.5 mt-8 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">
            Contribution to MECF
          </p>
          <ul className="m-0 flex max-w-[620px] list-none flex-col gap-2.5 p-0">
            {partner.contributions.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-normal text-[var(--mecf-ink)]">
                <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 flex-none text-[var(--mecf-emerald)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mb-3 mt-7 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">
            Service connections
          </p>
          <div className="flex flex-wrap gap-2">
            {hasStages ? (
              partner.stages.map((s) => (
                <span
                  key={s}
                  className="border border-[var(--mecf-emerald)] bg-white px-2.5 py-1.5 font-mono text-xs text-[var(--mecf-emerald-dark)]"
                >
                  {stageLabel(s)}
                </span>
              ))
            ) : (
              <span className="border border-[var(--mecf-blueprint-border)] bg-white px-2.5 py-1.5 font-mono text-xs text-[var(--mecf-muted)]">
                Institutional role · not tied to a service stage
              </span>
            )}
          </div>
          {SHOW_REVIEW_PLACEHOLDERS && (
            <p className="mt-5">
              <Placeholder>Verified external website link: not in project data</Placeholder>
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--mecf-blueprint-border)] pt-6">
            <ProgressIndicator index={index} />
            <div className="flex gap-2.5">
              <NavButton
                direction="prev"
                label={prev.name.split(' ')[0]}
                onClick={() => slideTo((index + COUNT - 1) % COUNT)}
              />
              <NavButton
                direction="next"
                label={next.name.split(' ')[0]}
                onClick={() => slideTo((index + 1) % COUNT)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnerProfiles() {
  return (
    <section aria-labelledby="profiles-heading" className="border-t border-[var(--mecf-blueprint-border)] bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-2 pt-14 sm:px-10 md:pt-[72px] lg:px-10 lg:pt-24">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">Partner profiles</p>
        <h2
          id="profiles-heading"
          className="max-w-[900px] font-display text-3xl font-extrabold leading-[1.08] tracking-tighter text-[var(--mecf-ink)] md:text-4xl lg:text-5xl"
        >
          Five profiles, one consistent record
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[var(--mecf-muted)] md:text-lg">
          Each profile follows the same structure so partners can be compared fairly. Only verified project data is
          shown.
        </p>
        <p className="mt-4 font-mono text-xs text-[var(--mecf-muted)]">
          Prev and Next slide horizontally between partners. On touch screens, swipe.
        </p>
      </div>
      <div
        data-profile-slider
        role="region"
        aria-label="Partner profiles, scroll horizontally"
        tabIndex={0}
        className="mt-6 flex scroll-mt-24 snap-x snap-mandatory items-stretch overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {PARTNERS.map((partner, i) => (
          <ProfileSlide key={partner.id} partner={partner} index={i} />
        ))}
      </div>
    </section>
  );
}
