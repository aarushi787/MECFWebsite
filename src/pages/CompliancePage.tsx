import { useCallback, useState } from 'react';
import { ASSETS } from '../data/konkData';
import { REGULATORY_DISCLAIMER, standardAnchor } from '../data/complianceContent';
import { ResilientImage } from '../components/ResilientImage';
import { ComplianceHero } from '../components/compliance/ComplianceHero';
import { ProductPassport } from '../components/compliance/ProductPassport';
import { StandardsLibrary } from '../components/compliance/StandardsLibrary';
import { IndustryMapping } from '../components/compliance/IndustryMapping';
import { LabMapping } from '../components/compliance/LabMapping';
import { Disclosures } from '../components/compliance/Disclosures';
import { ComplianceJourney } from '../components/compliance/ComplianceJourney';
import {
  BTN_OUTLINE_DARK,
  BTN_PRIMARY,
  EnquireButton,
  PAGE_GUTTER,
  scrollToAndFocus,
} from '../components/compliance/ui';

interface CompliancePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

/** Delay lets the library clear any filter hiding the target row before we scroll to it. */
const LIBRARY_SCROLL_DELAY_MS = 60;

function FacilityBand() {
  return (
    <section className="relative h-[220px] overflow-hidden bg-[var(--mecf-ink)] sm:h-[280px] lg:h-[340px]">
      <ResilientImage
        src={ASSETS.vibrationShaker}
        alt="Shock and Vibration Lab at MECF Pune"
        className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
        loading="lazy"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[rgba(11,22,44,0.9)] to-[rgba(11,22,44,0.2)]"
      />
      <div className={`${PAGE_GUTTER} relative flex h-full items-end pb-6 sm:pb-8 lg:pb-12`}>
        <p className="max-w-[640px] font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          One facility. Many requirements.
        </p>
      </div>
      <p className="absolute right-5 top-0 bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7] border-t-2 border-[var(--mecf-amber)] sm:right-8 lg:right-16">
        Shock and Vibration Lab · Lower Ground
      </p>
    </section>
  );
}

function RegulatoryClarity() {
  return (
    <section id="clarity" className="bg-[var(--mecf-blueprint-warm)] py-14 sm:py-16 lg:py-20">
      <div className={PAGE_GUTTER}>
        <div className="grid gap-4 border border-[var(--mecf-ink)] border-l-[6px] border-l-[var(--mecf-amber)] bg-white p-6 sm:p-9 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:p-12">
          <div>
            <p className="mb-2 font-mono text-xs text-[var(--mecf-emerald-dark)]">Regulatory clarity</p>
            <p className="font-display text-[22px] font-extrabold leading-tight tracking-tight text-[var(--mecf-ink)] lg:text-[26px]">
              Read this before you rely on any listing.
            </p>
          </div>
          <p className="max-w-[820px] text-base leading-[1.7] text-[var(--mecf-ink)] lg:text-lg">
            {REGULATORY_DISCLAIMER}
          </p>
        </div>
      </div>
    </section>
  );
}

export function CompliancePage({ onNavigate, onEnquireWithNote }: CompliancePageProps) {
  const [openCode, setOpenCode] = useState<string | null>(null);

  const viewInLibrary = useCallback((code: string) => {
    setOpenCode(code);
    window.setTimeout(() => scrollToAndFocus(standardAnchor(code)), LIBRARY_SCROLL_DELAY_MS);
  }, []);

  return (
    <div>
      <ComplianceHero onEnquire={onEnquireWithNote} />
      <ProductPassport onEnquire={onEnquireWithNote} onViewInLibrary={viewInLibrary} />
      <StandardsLibrary openCode={openCode} onOpenChange={setOpenCode} onEnquire={onEnquireWithNote} />
      <FacilityBand />
      <IndustryMapping onViewStandard={viewInLibrary} />
      <LabMapping />
      <Disclosures />
      <ComplianceJourney onViewStandard={viewInLibrary} />
      <RegulatoryClarity />

      <section id="contact" className="bg-[var(--mecf-navy-2)] py-16 sm:py-20 lg:py-28">
        <div className={`${PAGE_GUTTER} grid items-end gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20`}>
          <div>
            <h2 className="font-display text-[2rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-white text-balance sm:text-5xl lg:text-6xl">
              Confirm which standard applies to your product.
            </h2>
            <p className="mt-6 max-w-[560px] text-base leading-relaxed text-white/75 sm:text-lg">
              Discuss your product, target market and testing requirements with the MECF team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <EnquireButton
                label="Enquire About Testing"
                note="General compliance standards enquiry"
                onEnquire={onEnquireWithNote}
                className={BTN_PRIMARY}
              />
              <button type="button" onClick={() => onNavigate('contact')} className={BTN_OUTLINE_DARK}>
                Contact MECF
              </button>
            </div>
          </div>
          <ul>
            {[
              ['Lab desk', '+91 99756 06686', 'tel:+919975606686'],
              ['Office', '+91-20-29970416', 'tel:+912029970416'],
              ['General manager', 'gm@mecf.in', 'mailto:gm@mecf.in'],
              ['CEO', 'ceo@mecf.in', 'mailto:ceo@mecf.in'],
            ].map(([label, value, href]) => (
              <li key={label} className="border-t border-white/15">
                <a href={href} className="block py-4 transition-opacity hover:opacity-85">
                  <span className="block font-mono text-xs text-[var(--mecf-amber)]">{label}</span>
                  <span className="mt-1.5 block break-words font-display text-xl font-bold text-white sm:text-[22px]">
                    {value}
                  </span>
                </a>
              </li>
            ))}
            <li className="border-t border-white/15 pt-4 text-[13px] text-white/75">
              Monday – Friday, 09:00 AM – 05:00 PM IST
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
