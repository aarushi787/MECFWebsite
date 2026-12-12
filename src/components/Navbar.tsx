import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { prefersReducedMotion, isTouch } from '../engine/env';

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
  | 'operating-partners'
  | 'compliance'
  | 'contact'
  | 'emc-emi-environment';

export const NAV_PAGES: { id: PageId; label: string }[] = [
  { id: 'services', label: 'Services' },
  { id: 'compliance', label: 'Standards' },
  { id: 'about', label: 'About' },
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

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: PageId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        stuck
          ? 'border-b border-[#D9DFDA]/80 bg-white/95 backdrop-blur-md shadow-xs'
          : 'border-b border-[#D9DFDA]/50 bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between py-2.5">
        {/* Brand Logo Only - Clean & Uncluttered */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-3 shrink-0 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B5539]"
        >
          <img
            src="/assets/images/icons/MECFLOGO.png"
            alt="MECF Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform hover:scale-[1.02]"
          />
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
                  isActive
                    ? 'text-[#9B5539] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#9B5539]'
                    : 'text-[#2D3748] hover:text-[#9B5539]'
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
            className="hidden xl:inline-flex items-center gap-2 border-r border-[#D9DFDA] pr-3 font-mono text-[11px] text-[#667085] hover:text-[#263241] transition-colors"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9B5539]" aria-hidden="true" />
              PUNE &middot; 18.6298&deg;N, 73.7997&deg;E &middot; 10M CHAMBER ONLINE
            </span>
            <span className="font-medium text-[#263241]">+91 99756 06686</span>
          </a>

          <button
            ref={quoteBtnRef}
            type="button"
            onClick={() => handleLinkClick('contact')}
            style={{ transition: 'transform 0.15s ease-out' }}
            className="hidden sm:inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#9B5539] hover:bg-[#263241] px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs will-change-transform"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Request a Quote</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D9DFDA] bg-white text-[#263241] transition-colors hover:border-[#9B5539] lg:hidden cursor-pointer rounded-lg"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D9DFDA] bg-white px-4 sm:px-8 py-6 lg:hidden max-h-[85vh] overflow-y-auto">
          <div className="flex items-center gap-3 pb-4 mb-3 border-b border-[#D9DFDA]">
            <img
              src="/assets/images/icons/MECFLOGO.png"
              alt="MECF Logo"
              className="h-10 w-auto object-contain"
            />
            <div>
              <p className="font-display font-bold text-sm tracking-wide text-[#263241]">
                MECF PUNE
              </p>
              <p className="text-[11px] font-mono text-[#9B5539]">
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
                  className={`flex min-h-[46px] items-center gap-4 border-b border-[#D9DFDA]/60 text-base font-medium ${
                    isActive ? 'text-[#9B5539] font-bold' : 'text-[#263241] hover:text-[#9B5539]'
                  }`}
                >
                  <span className="font-mono text-xs text-[#9B5539]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#9B5539] px-4 py-3 text-sm font-semibold text-white"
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
