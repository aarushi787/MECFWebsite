import type { MouseEvent } from 'react';
import { PageId } from './Navbar';
import { MecfMonogram } from './MecfMonogram';

interface FooterProps {
  onNavigate: (pageId: PageId) => void;
}

interface FooterLink {
  label: string;
  page: PageId;
}

const FOOTER_COLUMNS: ReadonlyArray<{ heading: string; links: ReadonlyArray<FooterLink> }> = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', page: 'home' },
      { label: 'Services', page: 'services' },
      { label: 'Compliance Standards', page: 'compliance' },
      { label: 'About Us', page: 'about' },
      { label: 'Origin', page: 'origin' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Operating Partners', page: 'operating-partners' },
      { label: 'Contact & Booking', page: 'contact' },
    ],
  },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    // Let modified clicks (new tab, middle-click) use the real href.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="border-t border-[var(--mecf-ink)] bg-[var(--mecf-ink)] pb-24 pt-14 text-white sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Charter */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <MecfMonogram variant="light" className="h-10 w-auto" />
              <span className="font-display text-lg font-extrabold leading-none tracking-tight text-white">
                MECF <span className="font-mono text-xs font-medium text-white/60">Pune</span>
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-white">
              MCCIA Electronic Cluster Foundation
            </p>
            <p className="mt-1 text-xs text-white/65">
              Common Facility Centre · Plot J/P-8, MIDC Bhosari, Pune
            </p>
            <p className="mt-2 text-xs text-white/65">
              Monday – Friday, 09:00 AM – 05:00 PM IST
            </p>
            <div className="mt-4">
              <span className="inline-block rounded-md px-2.5 py-1 text-[11px] font-medium text-[var(--mecf-amber)] bg-white/5 border border-white/15">
                Section 8 Non-Profit SPV · MeitY EMC Scheme
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Pages */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="text-xs font-semibold text-white">{column.heading}</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={`#${item.page}`}
                        onClick={(event) => handleLinkClick(event, item.page)}
                        className="transition-colors hover:text-[var(--mecf-amber)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs font-semibold text-white">
                Talk to the lab desk
              </h2>
              <ul className="mt-4 space-y-2 text-xs text-white/65">
                <li>
                  <a
                    href="tel:+919975606686"
                    className="font-mono text-white hover:text-[var(--mecf-amber)] font-bold"
                  >
                    +91 99756 06686
                  </a>
                </li>
                <li>
                  <a href="tel:+912029970416" className="font-mono hover:text-[var(--mecf-amber)]">
                    +91 20 2997 0416
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:ceo@mecf.in"
                    className="hover:text-[var(--mecf-amber)] break-all"
                  >
                    ceo@mecf.in
                  </a>
                  <span className="mx-1.5">·</span>
                  <a
                    href="mailto:gm@mecf.in"
                    className="hover:text-[var(--mecf-amber)] break-all"
                  >
                    gm@mecf.in
                  </a>
                </li>
                <li className="pt-1 text-[11px] leading-relaxed text-white/65">
                  MECF, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026, Maharashtra, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-10 border-white/15" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
          <p className="text-white/55">Copyright &copy; 2026 MCCIA Electronic Cluster Foundation. All Rights Reserved.</p>
          <ul className="flex flex-wrap items-center gap-y-1">
            {['Section 8 SPV', 'MeitY EMC Scheme & Govt. of Maharashtra', 'NABL ISO/IEC 17025 Accredited'].map((item, idx) => (
              <li key={item} className={idx > 0 ? 'ml-2 border-l border-white/20 pl-2' : ''}>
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
