import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { prefersReducedMotion, isTouch } from '../engine/env';
import { MecfMonogram } from './MecfMonogram';
import { PAGE_PATH, type PageId } from '../router';

/** Nudges a button toward the pointer within its own box; GPU transform only, pointer-only. */
function useMagneticHover<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isTouch()) return;

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      el.style.transform = `translate(${(relX * 0.25).toFixed(1)}px, ${(relY * 0.4).toFixed(1)}px)`;
    };
    const handleLeave = () => {
      el.style.transform = 'translate(0, 0)';
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleLeave);
    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return ref;
}

export type { PageId };

export const NAV_PAGES: { id: PageId; label: string }[] = [
  { id: 'services', label: 'Services' },
  { id: 'compliance', label: 'Standards' },
  { id: 'operating-partners', label: 'Partners' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (pageId: PageId) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const quoteBtnRef = useMagneticHover<HTMLButtonElement>();

  // Only the home hero is a dark, full-bleed photograph — everywhere else the navbar stays solid.

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scroll while the mobile drawer is open, and let Escape close it.
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-2.5 px-6 md:px-12">
        {/* Brand Logo Only - Clean & Uncluttered */}
        <a
          href={PAGE_PATH.home}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-3 shrink-0 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-copper-ink)]"
        >
          <MecfMonogram
            variant="ink"
            className="h-10 sm:h-12 w-auto transition-transform hover:scale-[1.02]"
          />
          <span className="hidden sm:flex flex-col leading-none">
            <span
              className="font-display font-bold text-sm tracking-wide text-[var(--ink-primary)]"
            >
              MECF
            </span>
            <span className="text-[10px] font-mono text-[var(--ink-muted)]">
              Pune
            </span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 xl:gap-6 ml-auto">
          {NAV_PAGES.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={PAGE_PATH[item.id]}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`text-xs xl:text-sm font-semibold tracking-wide transition-colors relative py-1 whitespace-nowrap focus-visible:outline-none ${
                  isActive
                    ? 'text-[var(--ink-primary)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[var(--accent-copper)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0 ml-4">
          <button
            ref={quoteBtnRef}
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="btn-primary hidden min-h-[38px] px-4 py-2 text-xs will-change-transform sm:inline-flex"
          >
            <span>Book a test slot</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden cursor-pointer rounded-md ${
              'border-[var(--border-hairline)] bg-white text-[var(--ink-primary)] hover:border-[var(--line-strong)]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-white px-4 sm:px-6 lg:px-10 py-6 lg:hidden max-h-[85vh] overflow-y-auto">
          <div className="flex items-center gap-3 pb-4 mb-3 border-b border-[var(--border-hairline)]">
            <MecfMonogram variant="ink" className="h-10 w-auto" />
            <div>
              <p className="font-display font-bold text-sm tracking-wide text-[var(--ink-primary)]">
                MECF PUNE
              </p>
              <p className="text-[11px] font-mono text-[var(--accent-copper-ink)]">
                MeitY-Approved Testing CFC
              </p>
            </div>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_PAGES.map((item, idx) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={PAGE_PATH[item.id]}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex min-h-[46px] items-center gap-4 border-b border-[var(--border-hairline)]/60 text-base font-medium ${
                    isActive ? 'font-bold text-[var(--ink-primary)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="font-mono text-xs text-[var(--accent-copper-ink)]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="btn-primary mt-4 w-full"
            >
              <span>Book a test slot</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
