import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PARTNERS,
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

/** Fired on window with the new slide index (event.detail) whenever the profile slider settles on a different partner. */
export const PROFILE_CHANGE_EVENT = 'mecf:partner-profile-change';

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

/** Moves the profile track to a partner without scrolling the page or moving focus, to keep it in step with the directory above. */
export function syncPartnerProfile(id: PartnerId): void {
  const index = PARTNERS.findIndex((p) => p.id === id);
  const slider = document.querySelector<HTMLElement>(SLIDER_SELECTOR);
  if (index < 0 || !slider) return;
  // 'instant' overrides the track's CSS smooth scrolling, so the directory never sees intermediate slides.
  slider.scrollTo({ left: index * slider.clientWidth, behavior: 'instant' });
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
  slider.scrollTo({ left: index * slider.clientWidth, behavior: 'instant' });
  slider.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  focusProfile(index);
}

function ProgressIndicator({ index }: { index: number }) {
  return (
    <div className="flex items-center gap-2.5" role="img" aria-label={`Partner ${index + 1} of ${COUNT}`}>
      {PARTNERS.map((p, i) => (
        <span key={p.id} className={`h-[3px] ${i === index ? 'w-9 bg-[#D88A45]' : 'w-3.5 bg-[#E5E5E0]'}`} />
      ))}
      <span className="ml-1.5 font-mono text-xs text-[#52525B]">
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
      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-[#E5E5E0] bg-white px-4 text-sm font-medium text-[#0B162C] transition-colors hover:bg-[#FAFAF9]"
    >
      {direction === 'prev' && <ArrowLeft aria-hidden="true" className="h-4 w-4" />}
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{direction === 'prev' ? 'Previous' : 'Next'}</span>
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

  return (
    <section
      id={`profile-${partner.id}`}
      aria-label={`${partner.number} ${partner.name}`}
      tabIndex={-1}
      className={`w-full flex-none snap-start border-t border-[#E5E5E0] outline-none ${index % 2 ? 'bg-[#FAFAF9]' : 'bg-white'}`}
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 py-14 sm:px-10 md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <figure className={`m-0 ${isFlipped ? 'lg:order-2' : ''}`}>
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-[#FAFAF9]">
            <ResilientImage
              src={partner.photo}
              alt={partner.photoCaption}
              fallbackTitle={partner.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
            {partner.photoCaption}
          </figcaption>
        </figure>

        <div className={isFlipped ? 'lg:order-1' : ''}>
          <div className="flex items-center gap-5">
            <PartnerLogo partner={partner} className="h-[68px] w-28 md:h-20 md:w-36" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Partner {partner.number}</span>
          </div>
          <h3 className="mt-7 font-sans text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl">
            {partner.fullName}
          </h3>
          <p className="mt-2.5 text-base text-[#52525B]">{partner.role}</p>
          <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-[#52525B]">{partner.description}</p>

          <p className="mb-3.5 mt-9 font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">
            Contribution to MECF
          </p>
          <ul className="m-0 flex max-w-[620px] list-none flex-col p-0">
            {partner.contributions.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-t border-[#E5E5E0] py-3 text-[15px] leading-normal text-[#0B162C] last:border-b"
              >
                <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 flex-none text-[#2F6F52]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Service connections</p>
          {partner.stages.length > 0 ? (
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {partner.stages.map((s) => (
                <li key={s} className="text-sm text-[#0B162C]">
                  {stageLabel(s)}
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 text-sm text-[#52525B]">Institutional partner</p>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E0] pt-6">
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
      className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-md border border-[#E5E5E0] bg-white text-[#0B162C] transition-colors hover:bg-[#FAFAF9]"
    >
      <Icon aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

/** Always-visible slider control: previous, one tab per partner, next. Stays pinned while the slides are on screen. */
function ProfileBar({ index }: { index: number }) {
  const goTo = (target: number) => slideTo((target + COUNT) % COUNT);
  return (
    <div className="sticky top-[72px] z-30 mt-6 border-y border-[#E5E5E0] bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3 sm:px-10">
        <StepButton direction="prev" onClick={() => goTo(index - 1)} />
        <nav aria-label="Partner profiles" className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto [scrollbar-width:none]">
          {PARTNERS.map((p, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-current={isCurrent ? 'true' : undefined}
                className={`relative flex min-h-[44px] flex-none cursor-pointer items-center gap-2 px-3 text-left transition-colors ${
                  isCurrent ? 'text-[#0B162C]' : 'text-[#52525B] hover:text-[#0B162C]'
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="partner-tab-indicator"
                    transition={LAYOUT}
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D88A45]"
                  />
                )}
                <span className="font-mono text-xs">{p.number}</span>
                <span className="hidden whitespace-nowrap text-sm font-semibold md:inline">{p.name}</span>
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
  const lastIndex = useRef(0);
  const [index, setIndex] = useState(0);
  const handleIndex = useCallback((next: number) => {
    const clamped = Math.min(COUNT - 1, Math.max(0, next));
    setIndex(clamped);
    if (clamped === lastIndex.current) return;
    lastIndex.current = clamped;
    window.dispatchEvent(new CustomEvent(PROFILE_CHANGE_EVENT, { detail: clamped }));
  }, []);
  useSliderIndex(sliderRef, handleIndex);
  useMouseDrag(sliderRef);

  return (
    <section aria-labelledby="profiles-heading" className="border-t border-[#E5E5E0] bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-2 pt-20 sm:px-10 lg:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]">Partner profiles</p>
        <h2
          id="profiles-heading"
          className="mt-4 max-w-[900px] font-sans text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#0B162C] md:text-4xl lg:text-5xl"
        >
          Five profiles, one consistent record
        </h2>
        <p className="mt-5 max-w-[640px] text-base leading-relaxed text-[#52525B] md:text-lg">
          Each profile follows the same structure so partners can be compared fairly.
        </p>
        <p className="mt-4 font-mono text-xs text-[#52525B]">
          Use the arrows or tabs to move between partners. Swipe on touch screens, or drag with the mouse.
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
