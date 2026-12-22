import type { MouseEvent } from 'react';
import { NAV_PAGES } from './Navbar';
import { PAGE_PATH, type PageId } from '../router';
import { MecfMonogram } from './MecfMonogram';

interface FooterProps {
  onNavigate: (pageId: PageId) => void;
}

interface FooterLink {
  label: string;
  page: PageId;
}

const FOOTER_LABELS: Record<string, string> = { compliance: 'Standards', 'operating-partners': 'Partners' };

// Same order as the header: Home, then NAV_PAGES.
const FOOTER_LINKS: ReadonlyArray<FooterLink> = [
  { label: 'Home', page: 'home' },
  ...NAV_PAGES.map(({ id, label }) => ({ label: FOOTER_LABELS[id] ?? label, page: id })),
];

const FOOTER_COLUMNS: ReadonlyArray<{ heading: string; links: ReadonlyArray<FooterLink> }> = [
  { heading: 'Explore', links: FOOTER_LINKS.slice(0, 4) },
  { heading: 'Company', links: FOOTER_LINKS.slice(4) },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    // Let modified clicks (new tab, middle-click) use the real href.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="border-t border-[var(--line-strong)] bg-[#eef2f7] pb-24 pt-12 text-[var(--ink-primary)] sm:pb-6">
      <div className="page-container">
        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
          {/* Column 1: Brand & Charter */}
          <div className="md:w-1/3 md:shrink-0">
            <div className="flex items-center gap-3">
              <MecfMonogram variant="ink" className="h-10 w-auto" />
              <span className="font-display text-lg font-extrabold leading-none tracking-tight text-[var(--ink-primary)]">
                MECF <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">Pune</span>
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-[var(--ink-primary)]">
              MCCIA Electronic Cluster Foundation
            </p>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Common Facility Centre · Plot J/P-8, MIDC Bhosari, Pune
            </p>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              Monday – Friday, 09:00 AM – 05:00 PM IST
            </p>
            <p className="mt-3 text-[11px] font-medium text-[var(--ink-muted)]">
              Section&nbsp;8 Non-Profit SPV · MeitY EMC Scheme
            </p>
            <p className="mt-2 inline-flex min-h-8 items-center border-l-2 border-[var(--brand-green)] pl-3 text-[11px] font-semibold text-[var(--ink-primary)]">
              NABL ISO/IEC 17025 accredited scope
            </p>
          </div>

          {/* Column 2: Navigation Pages */}
          <div className="flex flex-wrap gap-x-8 gap-y-8 md:flex-1">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="min-w-[8rem] flex-1">
                <h2 className="text-xs font-semibold text-[var(--ink-primary)]">{column.heading}</h2>
                <ul className="mt-3 space-y-1.5 text-sm text-[var(--ink-muted)]">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={PAGE_PATH[item.page]}
                        onClick={(event) => handleLinkClick(event, item.page)}
                        className="link-underline transition-colors hover:text-[var(--accent-copper-ink)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="basis-full sm:min-w-[10rem] sm:flex-1 sm:basis-0">
              <h2 className="text-xs font-semibold text-[var(--ink-primary)]">
                Talk to the lab desk
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-muted)]">
                <li>
                  <a
                    href="tel:+919975606686"
                    className="link-underline font-mono text-[var(--ink-primary)] hover:text-[var(--accent-copper-ink)] font-bold"
                  >
                    +91 99756 06686
                  </a>
                </li>
                <li>
                  <a href="tel:+912029970416" className="link-underline font-mono hover:text-[var(--accent-copper-ink)]">
                    +91 20 2997 0416
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:ceo@mecf.in"
                    className="hover:text-[var(--accent-copper-ink)] break-all"
                  >
                    ceo@mecf.in
                  </a>
                  <span className="mx-1.5">·</span>
                  <a
                    href="mailto:gm@mecf.in"
                    className="hover:text-[var(--accent-copper-ink)] break-all"
                  >
                    gm@mecf.in
                  </a>
                </li>
                <li className="pt-1 text-[11px] leading-relaxed text-[var(--ink-muted)]">
                  MECF, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026, Maharashtra, India. Industrial plot of 2,500&nbsp;sq.&nbsp;m.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-6 border-[var(--border-hairline)]" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
          <p className="text-[var(--ink-muted)]">Copyright &copy; 2026 MCCIA Electronic Cluster Foundation. All Rights Reserved.</p>
          <ul className="flex flex-wrap items-center gap-y-1">
            {['Section 8 SPV', 'MeitY EMC Scheme & Govt. of Maharashtra', 'NABL ISO/IEC 17025 Accredited'].map((item, idx) => (
              <li key={item} className={idx > 0 ? 'ml-2 border-l border-[var(--border-hairline)] pl-2' : ''}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

// Backwards compatibility export
export { Footer as EnquiryAndFooter };
