import { useEffect, useRef, useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PARTNERS,
  SHOW_REVIEW_PLACEHOLDERS,
  stageLabel,
  type ConsortiumPartner,
  type PartnerId,
} from '../../data/partnersContent';
import { prefersReducedMotion } from '../../engine/env';
import { LAYOUT } from '../../motion/tokens';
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

/** Keeps `index` in step with the slider's scroll position, however the scroll was caused. */
function useSliderIndex(ref: RefObject<HTMLDivElement | null>, onIndex: (index: number) => void): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => onIndex(Math.round(el.scrollLeft / el.clientWidth)));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref, onIndex]);
}

const DRAG_THRESHOLD_PX = 6;

/** Mouse drag-to-swipe. Touch already swipes natively; buttons and links keep their normal click. */
function useMouseDrag(ref: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let isDown = false;
    let isDragging = false;
    let startX = 0;
    let startLeft = 0;

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if ((e.target as HTMLElement).closest('button, a, input')) return;
      isDown = true;
      isDragging = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
    };
    const handleMove = (e: PointerEvent) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (!isDragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
        isDragging = true;
        el.style.scrollSnapType = 'none';
        el.style.scrollBehavior = 'auto';
        el.style.cursor = 'grabbing';
        el.style.userSelect = 'none';
      }
      el.scrollLeft = startLeft - dx;
    };
    const handleUp = () => {
      if (!isDown) return;
      isDown = false;
      if (!isDragging) return;
      isDragging = false;
      el.style.cursor = '';
      el.style.userSelect = '';
      el.style.scrollBehavior = '';
      el.style.scrollSnapType = '';
      slideTo(Math.min(COUNT - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
    };

    el.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    return () => {
      el.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [ref]);
}

function StepButton({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous partner profile' : 'Next partner profile'}
      className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center border border-[var(--mecf-ink)] bg-white text-[var(--mecf-ink)] transition-colors hover:bg-[var(--mecf-ink)] hover:text-white"
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

/** Always-visible slider control: previous, one tab per partner, next. Stays pinned while the slides are on screen. */
function ProfileBar({ index }: { index: number }) {
  const goTo = (target: number) => slideTo((target + COUNT) % COUNT);
  return (
    <div className="sticky top-[72px] z-30 mt-6 border-y border-[var(--mecf-blueprint-border)] bg-white shadow-[0_1px_0_rgba(11,22,44,0.06)]">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3 sm:px-10">
        <StepButton direction="prev" onClick={() => goTo(index - 1)} />
        <nav
          aria-label="Partner profiles"
          className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none]"
        >
          {PARTNERS.map((p, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-current={isCurrent ? 'true' : undefined}
                className={`relative flex min-h-[44px] flex-none cursor-pointer items-center gap-2 px-3 text-left transition-colors ${
                  isCurrent
                    ? 'text-[var(--mecf-ink)]'
                    : 'text-[var(--mecf-muted)] hover:text-[var(--mecf-ink)]'
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="partner-tab-indicator"
                    transition={LAYOUT}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--mecf-amber)]"
                  />
                )}
                <span className="font-mono text-xs text-[var(--mecf-emerald-dark)]">{p.number}</span>
                <span className="hidden whitespace-nowrap font-display text-sm font-bold md:inline">{p.name}</span>
              </button>
            );
          })}
        </nav>
        <StepButton direction="next" onClick={() => goTo(index + 1)} />
      </div>
    </div>
  );
}

export function PartnerProfiles() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  useSliderIndex(sliderRef, setIndex);
  useMouseDrag(sliderRef);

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
          Each profile follows the same structure so partners can be compared fairly.
        </p>
        <p className="mt-4 font-mono text-xs text-[var(--mecf-muted)]">
          Use the arrows or tabs to slide horizontally between partners. Swipe on touch screens, or drag with the mouse.
        </p>
      </div>
      <ProfileBar index={index} />
      <div
        ref={sliderRef}
        data-profile-slider
        role="region"
        aria-label="Partner profiles, scroll horizontally"
        tabIndex={0}
        className="flex cursor-grab scroll-mt-40 snap-x snap-mandatory items-stretch overflow-x-auto [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {PARTNERS.map((partner, i) => (
          <ProfileSlide key={partner.id} partner={partner} index={i} />
        ))}
      </div>
    </section>
  );
}
