import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { LAB_DOSSIERS } from '../data/labDossiers';
import { MecfMonogram } from './MecfMonogram';
import { PAGE_PATH, isPlainClick, labPath, type PageId } from '../router';

export type { PageId };

export const NAV_PAGES: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Capabilities' },
  { id: 'operating-partners', label: 'Partners' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'contact', label: 'Contact' },
];

interface MenuItem {
  readonly label: string;
  readonly path: string;
}

interface HeaderNavItem {
  readonly id: PageId;
  readonly label: string;
  readonly menu?: readonly MenuItem[];
}

/** Header order and wording. Same routes as NAV_PAGES (which the footer still uses). */
const HEADER_NAV: readonly HeaderNavItem[] = [
  {
    id: 'about',
    label: 'About',
  },
  {
    id: 'services',
    label: 'Capabilities',
    menu: [
      ...LAB_DOSSIERS.map((d) => ({ label: d.lab, path: labPath(d.slug) })),
    ],
  },
  { id: 'operating-partners', label: 'Partners' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'contact', label: 'Contact' },
];

const NAV_LINK_BASE =
  'relative flex items-center gap-1 whitespace-nowrap rounded-sm py-3 text-sm font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-primary)] focus-visible:ring-offset-4 after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[var(--brand-green)] after:transition-transform after:duration-200 hover:after:scale-x-100 motion-reduce:after:transition-none';

interface DesktopNavItemProps {
  readonly item: HeaderNavItem;
  readonly isActive: boolean;
  readonly onGo: (target: string) => void;
}

/** One header link. A menu has its own chevron button (tap, click or keyboard); a mouse can also hover to open it. */
function DesktopNavItem({ item, isActive, onGo }: DesktopNavItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pointer = useRef('');
  const menuId = `nav-menu-${item.id}`;
  const linkClass = `${NAV_LINK_BASE} ${isActive ? 'text-[var(--ink-primary)] after:scale-x-100' : 'text-[var(--ink-primary)]'}`;

  return (
    <div
      className="relative flex items-center gap-1"
      onPointerEnter={(e) => e.pointerType === 'mouse' && item.menu && setIsOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setIsOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setIsOpen(false);
      }}
    >
      <a
        href={PAGE_PATH[item.id]}
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(false);
          onGo(item.id);
        }}
        className={linkClass}
      >
        {item.label}
      </a>
      {item.menu && (
        <button
          type="button"
          aria-label={`${item.label} menu`}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onPointerDown={(e) => {
            pointer.current = e.pointerType;
          }}
          onClick={() => {
            // A mouse has already opened the menu by hovering, so its click must not close it again.
            setIsOpen((open) => (pointer.current === 'mouse' ? true : !open));
            pointer.current = '';
          }}
          className="flex h-11 w-8 cursor-pointer items-center justify-center rounded-sm text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-primary)]"
        >
          <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      )}

      {item.menu && isOpen && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <ul
            id={menuId}
            aria-label={item.label}
            className="materialize m-0 min-w-[230px] origin-top-left list-none rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-1.5 [box-shadow:var(--shadow-layered)]"
          >
            {item.menu.map((entry) => (
              <li key={entry.label}>
                <a
                  href={entry.path}
                  onClick={(e) => {
                    if (!isPlainClick(e)) return;
                    e.preventDefault();
                    setIsOpen(false);
                    onGo(entry.path);
                  }}
                  className="pressable block rounded-md px-3 py-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:bg-[var(--canvas-inset)] hover:text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-primary)]"
                >
                  {entry.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (target: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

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

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  // Over the home hero the header is transparent (it shares the hero canvas); it turns solid once scrolled.
  const isTransparent = currentPage === 'home' && !stuck;

  return (
    <header
      className={`site-header sticky inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        isTransparent
          ? 'border-[color-mix(in_srgb,var(--border-hairline)_70%,transparent)] bg-[var(--canvas-hero)]'
          : 'border-[var(--border-hairline)] bg-[color-mix(in_srgb,var(--canvas)_92%,transparent)] backdrop-blur-md'
      }`}
    >
      <div className="page-container flex items-center justify-between py-2">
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
            className="h-11 w-auto transition-transform hover:scale-[1.02] sm:h-12"
          />
          <span aria-hidden="true" className="mx-1 hidden h-11 w-px bg-[var(--line-strong)]/60 sm:block" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl font-extrabold leading-none tracking-tight text-[var(--ink-primary)] sm:text-[28px]">
              MECF
            </span>
            <span className="mt-1.5 hidden text-xs font-semibold uppercase leading-[1.3] tracking-[0.12em] text-[var(--ink-muted)] sm:block">
              MCCIA Electronic
              <br />
              Cluster Foundation
            </span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-9 ml-auto">
          {HEADER_NAV.map((item) => (
            <DesktopNavItem key={item.id} item={item} isActive={currentPage === item.id} onGo={handleLinkClick} />
          ))}
        </nav>

        {/* Action Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0 ml-4">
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
        <div className="materialize origin-top border-t border-[var(--border-hairline)] bg-white px-4 sm:px-6 lg:px-10 py-6 lg:hidden max-h-[85vh] overflow-y-auto">
          <div className="flex items-center gap-3 pb-4 mb-3 border-b border-[var(--border-hairline)]">
            <MecfMonogram variant="ink" className="h-10 w-auto" />
            <div>
              <p className="font-display font-bold text-sm tracking-wide text-[var(--ink-primary)]">
                MECF PUNE
              </p>
              <p className="text-xs font-mono text-[var(--accent-copper-ink)]">
                MeitY-Approved Testing CFC
              </p>
            </div>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {HEADER_NAV.map((item, idx) => {
              const isActive = currentPage === item.id;
              return (
                <div key={item.id} className="flex flex-col">
                <a
                  href={PAGE_PATH[item.id]}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative flex min-h-[48px] items-center gap-4 border-b border-[var(--border-hairline)]/60 text-base font-medium ${
                    isActive ? 'pl-3 font-bold text-[var(--ink-primary)] before:absolute before:left-0 before:h-5 before:w-0.5 before:bg-[var(--brand-green)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="font-mono text-xs text-[var(--accent-copper-ink)]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
                {item.menu?.map((entry) => (
                  <a
                    key={entry.path}
                    href={entry.path}
                    onClick={(e) => {
                      if (!isPlainClick(e)) return;
                      e.preventDefault();
                      handleLinkClick(entry.path);
                    }}
                    className="pressable flex min-h-[44px] items-center border-b border-[var(--border-hairline)]/60 pl-9 text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  >
                    {entry.label}
                  </a>
                ))}
                </div>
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
