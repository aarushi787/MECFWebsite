import { ArrowRight } from 'lucide-react';

interface ProofBandProps {
  onNavigate: (pageId: string) => void;
}

interface Fact {
  readonly value: string;
  readonly label: string;
  readonly isPass?: boolean;
}

interface ContactLine {
  readonly text: string;
  readonly href?: string;
}

/** Every figure is read from project data: complianceContent LAB_STAGES (chamber, turntable), konkData
 *  (walk-in climatic range, 3.5-ton shaker, four floors, 2,500 sq. m. plot) and the ISO/IEC 17025 accreditation list. */
const FACTS: readonly Fact[] = [
  { value: '10\u00A0m', label: 'Semi-anechoic chamber, 9\u00A0kHz – 40\u00A0GHz' },
  { value: '3,000\u00A0kg', label: 'Turntable load capacity, 3\u00A0m turntable' },
  { value: '\u221270 to +180\u00A0\u00B0C', label: 'Walk-in climatic chambers' },
  { value: '3.5\u00A0t', label: 'Electrodynamic vibration shaker' },
  { value: '4 floors', label: 'Testing under one roof, MIDC Bhosari' },
  { value: 'ISO/IEC\u00A017025', label: 'NABL accreditation', isPass: true },
];

const CONTACT_ROWS: readonly { label: string; lines: readonly ContactLine[] }[] = [
  {
    label: 'Address',
    lines: [
      { text: 'J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026' },
      { text: 'Industrial plot of 2,500\u00A0sq.\u00A0m.' },
    ],
  },
  { label: 'Hours', lines: [{ text: 'Monday – Friday, 09:00\u00A0AM – 05:00\u00A0PM IST' }] },
  {
    label: 'Lab desk',
    lines: [
      { text: '+91 99756 06686', href: 'tel:+919975606686' },
      { text: 'gm@mecf.in', href: 'mailto:gm@mecf.in' },
    ],
  },
];

const LINK_FOCUS =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]';

/** Facility at a glance: six verified figures on the left, a contact card with one clear action on the right. */
export function ProofBand({ onNavigate }: ProofBandProps) {
  return (
    <section
      aria-labelledby="proof-heading"
      className="border-t border-[var(--border-hairline)] bg-[var(--canvas-hero)] py-20 lg:py-28"
    >
      <div className="page-container">
        <header className="mb-12 max-w-2xl lg:mb-16">
          <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--brand-green)]">
            <span aria-hidden="true" className="h-px w-10 bg-[var(--brand-green)]" />
            MECF at a glance
          </p>
          <h2
            id="proof-heading"
            className="mt-4 text-balance text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-[var(--ink-primary)] md:text-5xl"
          >
            Built to test electronics, end to end.
          </h2>
        </header>

        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-8">
          <dl className="col-span-12 m-0 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--border-hairline)] sm:grid-cols-2 lg:col-span-8">
            {FACTS.map((fact) => (
              <div key={fact.label} className="bg-[var(--canvas)] p-6 md:p-8">
                <dd className="m-0 flex items-center gap-2.5 text-3xl font-extrabold tracking-[-0.03em] text-[var(--brand-green)] md:text-4xl">
                  {fact.isPass && (
                    <span aria-hidden="true" className="h-2.5 w-2.5 flex-none rounded-full bg-[var(--status-pass)]" />
                  )}
                  {fact.value}
                </dd>
                <dt className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  {fact.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="col-span-12 flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] p-6 md:p-8 lg:col-span-4">
            <dl className="m-0 flex flex-col gap-6">
              {CONTACT_ROWS.map((row) => (
                <div key={row.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand-green)]">
                    {row.label}
                  </dt>
                  {row.lines.map((line) => (
                    <dd key={line.text} className="m-0 mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {line.href ? (
                        <a
                          href={line.href}
                          className={`font-mono text-[var(--ink-primary)] underline-offset-4 hover:underline ${LINK_FOCUS}`}
                        >
                          {line.text}
                        </a>
                      ) : (
                        line.text
                      )}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-8 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--brand-green)] px-7 text-[15px] font-semibold text-white transition-[filter] duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)]"
            >
              Book a test slot <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
