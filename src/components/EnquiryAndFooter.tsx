import { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (pageId: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E7E2D9] bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Charter */}
          <div className="md:col-span-4">
            <p className="font-display text-2xl font-extrabold tracking-[0.14em] uppercase text-[#111215]">
              MECF
            </p>
            <p className="mt-2 text-sm text-[#575652]">
              MCCIA Electronic Cluster Foundation
            </p>
            <p className="mt-1 text-xs text-[#575652]">
              Common Facility Centre · MIDC Bhosari, Pune
            </p>
            <p className="mt-3 text-xs text-[#575652]/90">
              Monday – Friday, 09:00 AM – 05:00 PM IST
            </p>
            <div className="mt-4">
              <span className="inline-block px-2.5 py-1 text-[11px] font-mono text-[#B2693F] bg-[#B2693F]/10">
                Section 8 Non-Profit SPV · MeitY EMC Scheme
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Pages */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <h2 className="text-xs uppercase tracking-[0.16em] text-[#575652] font-bold">
                Pages &amp; Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#575652]">
                {[
                  { label: 'Home', page: 'home' as PageId },
                  { label: 'About Us', page: 'about' as PageId },
                  { label: 'Origin', page: 'origin' as PageId },
                  { label: 'Services', page: 'services' as PageId },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      className="text-left hover:text-[#111215] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.16em] text-[#575652] font-bold">
                Ecosystem
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#575652]">
                {[
                  { label: 'Operating Partners', page: 'operating-partners' as PageId },
                  { label: 'Membership & Pricing', page: 'membership' as PageId },
                  { label: 'Compliance Standards', page: 'compliance' as PageId },
                  { label: 'Contact & Booking', page: 'contact' as PageId },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      className="text-left hover:text-[#111215] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-xs uppercase tracking-[0.16em] text-[#575652] font-bold">
                Pune Facility
              </h2>
              <ul className="mt-4 space-y-2 text-xs text-[#575652]">
                <li>
                  <a
                    href="tel:+919975606686"
                    className="font-mono text-[#111215] hover:text-[#B2693F] font-bold"
                  >
                    +91 99756 06686
                  </a>
                </li>
                <li>
                  <a href="tel:02029970416" className="font-mono hover:text-[#B2693F]">
                    020 29970416
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:ceo@mecf.in"
                    className="hover:text-[#111215] break-all"
                  >
                    ceo@mecf.in
                  </a>
                  <span className="mx-1.5">·</span>
                  <a
                    href="mailto:gm@mecf.in"
                    className="hover:text-[#111215] break-all"
                  >
                    gm@mecf.in
                  </a>
                </li>
                <li className="pt-1 text-[11px] leading-relaxed text-[#575652]">
                  Plot J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune - 411026
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-10 border-[#E4E2DC]" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#575652]">
          <p>Copyright &copy; 2026 MCCIA Electronic Cluster Foundation. All Rights Reserved.</p>
          <p className="font-mono">Section 8 SPV · MeitY EMC &amp; GoM · NABL ISO/IEC 17025 Accredited</p>
        </div>
      </div>
    </footer>
  );
}

// Backwards compatibility export
export { Footer as EnquiryAndFooter };
