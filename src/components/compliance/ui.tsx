import { useState, type ReactNode } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SHOW_REVIEW_MARKERS } from '../../data/complianceContent';

export const BTN_PRIMARY =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-[var(--mecf-amber)] px-6 text-sm font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110 cursor-pointer';
export const BTN_OUTLINE_DARK =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer';
export const BTN_OUTLINE_LIGHT =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] border border-[var(--mecf-ink)] px-6 text-sm font-semibold text-[var(--mecf-ink)] transition-colors hover:bg-[var(--mecf-ink)]/5 cursor-pointer';
export const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--mecf-amber)]';

export const PAGE_GUTTER = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16';
/** Vertical rhythm shared by every section; tighter on phones so the page is shorter. */
export const SECTION_PAD = 'py-12 sm:py-20 lg:py-28';

interface CollapsibleOnMobileProps {
  label: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

/** Always open from the md breakpoint up; on phones the body folds behind a toggle to shorten the page. */
export function CollapsibleOnMobile({ label, children, defaultOpen = false }: CollapsibleOnMobileProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={`mt-7 flex min-h-[52px] w-full items-center justify-between border border-[var(--mecf-ink)] bg-white px-4 text-left text-sm font-semibold text-[var(--mecf-ink)] cursor-pointer md:hidden ${FOCUS_RING}`}
      >
        <span>
          {isOpen ? 'Hide' : 'Show'} {label}
        </span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`${isOpen ? 'block' : 'hidden'} md:block`}>{children}</div>
    </>
  );
}

interface EnquireButtonProps {
  label: string;
  note: string;
  onEnquire: (note: string) => void;
  className?: string;
}

export function EnquireButton({ label, note, onEnquire, className = BTN_PRIMARY }: EnquireButtonProps) {
  return (
    <button type="button" onClick={() => onEnquire(note)} className={`${className} ${FOCUS_RING}`}>
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

/** Review-only marker. Hidden once SHOW_REVIEW_MARKERS is switched off before release. */
export function ReviewMarker({ children }: { children: ReactNode }) {
  if (!SHOW_REVIEW_MARKERS) return null;
  return (
    <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2 py-1 font-mono text-[11px] leading-snug text-[#8A4F16]">
      {children}
    </span>
  );
}

/** Data-state chip: always shown, because it describes the data, not the review process. */
export function NoMappingChip() {
  return (
    <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2 py-1 font-mono text-[11px] leading-snug text-[#8A4F16]">
      No verified facility mapping in project data
    </span>
  );
}

interface SectionHeadProps {
  label: string;
  title: string;
  lead?: string;
  isDark?: boolean;
}

export function SectionHead({ label, title, lead, isDark = false }: SectionHeadProps) {
  return (
    <div>
      <p className={`font-mono text-xs ${isDark ? 'text-[var(--mecf-amber)]' : 'text-[var(--mecf-emerald-dark)]'}`}>
        {label}
      </p>
      <h2
        className={`mt-4 max-w-4xl font-display text-[1.9rem] font-extrabold leading-[1.08] tracking-tight text-balance sm:text-4xl lg:text-5xl ${
          isDark ? 'text-white' : 'text-[var(--mecf-ink)]'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-5 max-w-[660px] text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-white/75' : 'text-[var(--mecf-muted)]'
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/** Scroll to an in-page target, then move keyboard focus to it. */
export function scrollToAndFocus(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.focus({ preventScroll: true });
}
