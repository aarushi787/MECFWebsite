import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { prefersReducedMotion, isTouch } from '../engine/env';
import { MecfMonogram } from './MecfMonogram';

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

export type PageId =
  | 'home'
  | 'about'
  | 'origin'
  | 'services'
  | 'test-planner'
  | 'operating-partners'
  | 'compliance'
  | 'contact'
  | 'emc-emi-environment';

export const NAV_PAGES: { id: PageId; label: string }[] = [
  { id: 'services', label: 'Services' },
  { id: 'test-planner', label: 'Test planner' },
  { id: 'compliance', label: 'Standards' },
  { id: 'about', label: 'About' },
  { id: 'origin', label: 'Origin' },
  { id: 'operating-partners', label: 'Partners' },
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
  const transparent = currentPage === 'home' && !stuck && !mobileOpen;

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
    <header
      className={`inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        transparent
          ? 'absolute border-b border-transparent bg-transparent'
          : stuck
            ? 'sticky border-b border-[var(--mecf-border)]/80 bg-[var(--mecf-chamber)]/95 backdrop-blur-md shadow-xs'
            : 'sticky border-b border-[var(--mecf-border)]/50 bg-[var(--mecf-chamber)]/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between py-2.5">
        {/* Brand Logo Only - Clean & Uncluttered */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-3 shrink-0 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mecf-emerald)]"
        >
          <MecfMonogram
            variant={transparent ? 'light' : 'ink'}
            className="h-10 sm:h-12 w-auto transition-transform hover:scale-[1.02]"
          />
          <span className="hidden sm:flex flex-col leading-none">
            <span
              className={`font-display font-bold text-sm tracking-wide transition-colors ${
                transparent ? 'text-white' : 'text-[var(--mecf-ink)]'
              }`}
            >
              MECF
            </span>
            <span className={`text-[10px] font-mono transition-colors ${transparent ? 'text-white/70' : 'text-[var(--mecf-emerald)]'}`}>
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
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`text-xs xl:text-sm font-semibold tracking-wide transition-colors relative py-1 whitespace-nowrap focus-visible:outline-none ${
                  transparent
                    ? isActive
                      ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[var(--mecf-amber)]'
                      : 'text-white/75 hover:text-white'
                    : isActive
                      ? 'text-[var(--mecf-emerald)] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[var(--mecf-emerald)]'
                      : 'text-[var(--mecf-chamber-muted)] hover:text-[var(--mecf-emerald)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Lab Desk Readout, Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0 ml-4">
          <a
            href="tel:+919975606686"
            className={`hidden xl:inline-flex items-center gap-2 border-r pr-3 font-mono text-[11px] transition-colors ${
              transparent
                ? 'border-white/20 text-white/70 hover:text-white'
                : 'border-[var(--mecf-border)] text-[var(--mecf-muted)] hover:text-[var(--mecf-ink)]'
            }`}
          >
            <span className={`font-medium transition-colors ${transparent ? 'text-white' : 'text-[var(--mecf-ink)]'}`}>
              +91 99756 06686
            </span>
          </a>

          <button
            ref={quoteBtnRef}
            type="button"
            onClick={() => handleLinkClick('contact')}
            style={{ transition: 'transform 0.15s ease-out, background-color 0.3s ease' }}
            className={`hidden sm:inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer shadow-xs will-change-transform ${
              transparent
                ? 'bg-[var(--mecf-amber)] text-[var(--mecf-ink)] hover:brightness-110'
                : 'bg-[var(--mecf-emerald)] text-[var(--mecf-chamber)] hover:bg-[var(--mecf-ink)]'
            }`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Enquire Us</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden cursor-pointer rounded-lg ${
              transparent
                ? 'border-white/25 bg-white/5 text-white hover:border-white/60'
                : 'border-[var(--mecf-border)] bg-[var(--mecf-chamber)] text-[var(--mecf-ink)] hover:border-[var(--mecf-emerald)]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--mecf-border)] bg-[var(--mecf-chamber)] px-4 sm:px-6 lg:px-10 py-6 lg:hidden max-h-[85vh] overflow-y-auto">
          <div className="flex items-center gap-3 pb-4 mb-3 border-b border-[var(--mecf-border)]">
            <MecfMonogram variant="ink" className="h-10 w-auto" />
            <div>
              <p className="font-display font-bold text-sm tracking-wide text-[var(--mecf-ink)]">
                MECF PUNE
              </p>
              <p className="text-[11px] font-mono text-[var(--mecf-emerald)]">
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
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex min-h-[46px] items-center gap-4 border-b border-[var(--mecf-border)]/60 text-base font-medium ${
                    isActive ? 'text-[var(--mecf-emerald)] font-bold' : 'text-[var(--mecf-ink)] hover:text-[var(--mecf-emerald)]'
                  }`}
                >
                  <span className="font-mono text-xs text-[var(--mecf-emerald)]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--mecf-emerald)] px-4 py-3 text-sm font-semibold text-[var(--mecf-chamber)]"
            >
              <Phone className="h-4 w-4" />
              <span>Enquire Us</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
