
interface Fact {
  readonly value: string;
  readonly label: string;
  readonly isPass?: boolean;
}

/** Every figure below is read from the project data: complianceContent LAB_STAGES (chamber, turntable),
 *  konkData funding table (2,500 sq. m. plot) and konkData accreditation list (ISO/IEC 17025:2017). */
const FACTS: readonly Fact[] = [
  { value: '10\u00A0m', label: 'Semi-anechoic chamber, 9\u00A0kHz – 40\u00A0GHz' },
  { value: '3,000\u00A0kg', label: 'Turntable load capacity, 3\u00A0m turntable' },
  { value: '2,500\u00A0sq.\u00A0m.', label: 'Industrial plot, MIDC Bhosari' },
  { value: 'ISO/IEC\u00A017025', label: 'NABL accreditation', isPass: true },
];

const CONTACT_ROWS: readonly { label: string; lines: readonly { text: string; href?: string }[] }[] = [
  { label: 'Address', lines: [{ text: 'J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026' }] },
  { label: 'Hours', lines: [{ text: 'Monday – Friday, 09:00\u00A0AM – 05:00\u00A0PM IST' }] },
  {
    label: 'Lab desk',
    lines: [
      { text: '+91 99756 06686', href: 'tel:+919975606686' },
      { text: 'gm@mecf.in', href: 'mailto:gm@mecf.in' },
    ],
  },
];

/** Restrained single-row summary of verified facts, with the facility's contact details beneath. */
export function ProofBand() {
  return (
    <section
      aria-label="MECF facility at a glance"
      className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        <dl className="m-0 flex flex-col border-y border-[var(--border-hairline)] lg:flex-row">
          {FACTS.map((fact, i) => (
            <div
              key={fact.label}
              className={`py-6 lg:flex-1 lg:px-6 ${i > 0 ? 'border-t border-[var(--border-hairline)] lg:border-l lg:border-t-0' : 'lg:pl-0'}`}
            >
              <dd className="m-0 flex items-center gap-2.5 text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-3xl">
                {fact.isPass && (
                  <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-[var(--status-pass)]" />
                )}
                {fact.value}
              </dd>
              <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">{fact.label}</dt>
            </div>
          ))}
        </dl>

        <dl className="m-0 mt-10 flex flex-col gap-8 md:flex-row md:gap-12">
          {CONTACT_ROWS.map((row) => (
            <div key={row.label} className="md:flex-1">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">{row.label}</dt>
              {row.lines.map((line) => (
                <dd key={line.text} className="m-0 mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {line.href ? (
                    <a href={line.href} className="font-mono text-[var(--ink-primary)] hover:text-[var(--accent-copper-ink)]">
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
      </div>
    </section>
  );
}
