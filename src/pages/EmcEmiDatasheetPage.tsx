import { useState } from 'react';
import { Activity, Shield, Wrench, Search, ArrowRight, CheckCircle2 } from 'lucide-react';

interface EmcEmiDatasheetPageProps {
  onEnquire: (facilityNote: string) => void;
}

interface StandardItem {
  code: string;
  family: 'CISPR' | 'IEC' | 'EN';
  description: string;
}

const STANDARDS: StandardItem[] = [
  { code: 'CISPR 11', family: 'CISPR', description: 'Industrial, scientific, and medical (ISM) RF equipment emissions' },
  { code: 'CISPR 14-1', family: 'CISPR', description: 'Household appliances, electric tools, and similar apparatus emissions' },
  { code: 'CISPR 15', family: 'CISPR', description: 'Electrical lighting and similar equipment radio disturbance limits' },
  { code: 'CISPR 32', family: 'CISPR', description: 'Multimedia equipment electromagnetic emission requirements' },
  { code: 'IEC 61000-4-2', family: 'IEC', description: 'Electrostatic discharge (ESD) immunity' },
  { code: 'IEC 61000-4-3', family: 'IEC', description: 'Radiated, radio-frequency, electromagnetic field immunity' },
  { code: 'IEC 61000-4-4', family: 'IEC', description: 'Electrical fast transient / burst (EFT) immunity' },
  { code: 'IEC 61000-4-5', family: 'IEC', description: 'Surge immunity for power and signal lines' },
  { code: 'IEC 61000-4-8', family: 'IEC', description: 'Power frequency magnetic field immunity' },
  { code: 'IEC 61000-4-11', family: 'IEC', description: 'Voltage dips, short interruptions, and voltage variations immunity' },
  { code: 'IEC 61000-3-2', family: 'IEC', description: 'Limits for harmonic current emissions (equipment ≤ 16 A per phase)' },
  { code: 'IEC 61000-3-3', family: 'IEC', description: 'Limitation of voltage changes, fluctuations, and flicker' },
  { code: 'EN 55016', family: 'EN', description: 'Specification for radio disturbance and immunity measuring apparatus' },
  { code: 'EN 61000-4-2', family: 'EN', description: 'European standard for electrostatic discharge (ESD) immunity' },
  { code: 'EN 61000-4-4', family: 'EN', description: 'European standard for electrical fast transient / burst immunity' },
  { code: 'EN 61000-4-5', family: 'EN', description: 'European standard for surge immunity' },
  { code: 'EN 61000-4-8', family: 'EN', description: 'European standard for power frequency magnetic field immunity' },
  { code: 'EN 61000-4-11', family: 'EN', description: 'European standard for voltage dips and interruptions immunity' },
  { code: 'EN 61000-3-2', family: 'EN', description: 'European limits for harmonic current emissions' },
  { code: 'EN 61000-3-3', family: 'EN', description: 'European limits for voltage fluctuations and flicker' },
];

const SPEC_ROWS = [
  { label: 'Accreditation', value: 'NABL' },
  { label: 'Testing levels', value: 'Pre-compliance, Full compliance' },
  { label: 'Anechoic chamber', value: '10 m (semi-anechoic chamber)' },
  { label: 'Applications', value: 'Automotive components, Medical equipment, ISM' },
  { label: 'Industries served', value: 'Automotive, Medical' },
];

const PROCESS_STEPS = [
  'Product received',
  'Pre-compliance scan',
  'Emissions tests',
  'Immunity tests',
  'Test report',
];

const CAPABILITY_GROUPS = [
  { title: 'Emissions', Icon: Activity, items: ['Radiated Emission', 'Conducted Emission', 'Harmonics', 'Flicker'] },
  {
    title: 'Immunity',
    Icon: Shield,
    items: [
      'Radiated Immunity',
      'Conducted Immunity',
      'Electrostatic Discharge (ESD)',
      'Surge Immunity',
      'Voltage Dips',
      'Voltage Interruptions',
      'Magnetic Field Immunity',
    ],
  },
  { title: 'Other services', Icon: Wrench, items: ['Shielding Effectiveness Testing', 'Calibration'] },
] as const;

export function EmcEmiDatasheetPage({ onEnquire }: EmcEmiDatasheetPageProps) {
  const [familyFilter, setFamilyFilter] = useState<'ALL' | 'CISPR' | 'IEC' | 'EN'>('ALL');
  const [query, setQuery] = useState('');
  const [hoveredStandard, setHoveredStandard] = useState<StandardItem | null>(null);

  const filteredStandards = STANDARDS.filter((s) => {
    const matchesFamily = familyFilter === 'ALL' || s.family === familyFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || s.code.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
    return matchesFamily && matchesQuery;
  });

  return (
    <div className="pb-16 bg-white text-[var(--ink-primary)]">
      {/* Light architectural header / datasheet title */}
      <section className="bg-[var(--canvas-inset)] border-b border-[var(--border-hairline)] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h1
            className="mt-3 font-display text-[length:var(--text-display-s)] font-bold leading-[1.05] tracking-tight text-[var(--ink-primary)] text-balance max-w-3xl"
          >
            EMC / EMI laboratory
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)]">
            MECF&rsquo;s EMC/EMI laboratory evaluates how products emit electromagnetic energy and how
            well they withstand it, so they can be verified against recognised industry standards
            before reaching the market. The lab measures conducted and radiated emissions and runs
            immunity tests in controlled conditions using semi-anechoic chambers and calibrated
            generators.
          </p>

          {/* Badges row */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {['NABL accredited', 'Pre-compliance testing', 'Full compliance testing'].map(
              (badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ink-primary)]" />
                  {badge}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* What you can do here */}
      <section className="py-16 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
            What you can do here
          </h2>
          <div className="mt-8 flex flex-col border-b border-[var(--border-hairline)]">
            {CAPABILITY_GROUPS.map(({ title, Icon, items }) => (
              <div
                key={title}
                className="flex flex-col gap-4 border-t border-[var(--border-hairline)] py-8 md:flex-row md:gap-12"
              >
                <div className="flex items-center gap-2.5 text-[var(--ink-primary)] md:w-1/3 md:self-start">
                  <Icon className="h-5 w-5 text-[var(--ink-primary)]" />
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                </div>
                <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm text-[var(--ink-muted)] md:flex-1">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spec table (datasheet style) */}
      <section className="py-16 border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
            Facility specifications
          </h2>
          <div className="mt-6 overflow-x-auto border border-[var(--border-hairline)] bg-white">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {SPEC_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="w-1/3 bg-[var(--canvas-inset)] px-4 py-3.5 font-semibold text-[var(--ink-muted)]">
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-[var(--ink-primary)]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Standards supported */}
      <section className="py-16 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                Standards supported
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Filter by family or search by standard code. Hover any chip for a plain-English summary.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search standards (e.g. CISPR 32)"
                aria-label="Search standards"
                className="w-full border border-[var(--border-hairline)] bg-[var(--canvas-inset)] py-2 pl-9 pr-3 text-xs text-[var(--ink-primary)] outline-none focus-visible:border-[var(--ink-primary)]"
              />
            </div>
          </div>

          {/* Family filter pills */}
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter standards by family">
            {(['ALL', 'CISPR', 'IEC', 'EN'] as const).map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => setFamilyFilter(fam)}
                aria-pressed={familyFilter === fam}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  familyFilter === fam
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-white font-semibold'
                    : 'border-[var(--border-hairline)] bg-white text-[var(--ink-muted)] hover:border-[var(--ink-primary)]'
                }`}
              >
                {fam === 'ALL' ? 'All families' : fam}
              </button>
            ))}
          </div>

          {/* Chips */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {filteredStandards.map((std) => (
              <button
                key={std.code}
                type="button"
                onMouseEnter={() => setHoveredStandard(std)}
                onFocus={() => setHoveredStandard(std)}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--canvas-inset)] px-3 py-1.5 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)] hover:bg-white cursor-default"
              >
                {std.code}
              </button>
            ))}
            {filteredStandards.length === 0 && (
              <p className="text-sm text-[var(--ink-muted)]">No matching standards found.</p>
            )}
          </div>

          {/* Hover detail bar */}
          <div className="mt-5 min-h-[40px] rounded-md border border-[var(--border-hairline)] bg-[var(--canvas-inset)] px-4 py-2.5 text-xs text-[var(--ink-muted)] flex items-center">
            {hoveredStandard ? (
              <span>
                <strong className="font-mono text-[var(--ink-primary)] mr-2">{hoveredStandard.code}:</strong>
                {hoveredStandard.description}
              </span>
            ) : (
              <span>Hover or focus any standard chip above to view its scope.</span>
            )}
          </div>
        </div>
      </section>

      {/* Process-flow figure + CTA */}
      <section className="py-16 bg-[var(--canvas-inset)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">Testing process</h2>

          <ol className="mt-6 flex flex-wrap items-center gap-3">
            {PROCESS_STEPS.map((step, idx) => (
              <li key={step} className="flex items-center gap-3">
                <div className="flex items-center gap-2.5 border border-[var(--border-hairline)] bg-white px-4 py-3">
                  <span className="font-mono text-xs font-semibold text-[var(--ink-primary)]">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[var(--ink-primary)]">{step}</span>
                </div>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-[var(--ink-muted)] shrink-0" />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => onEnquire('EMC / EMI Laboratory')}
              className="btn-primary"
            >
              <span>Book a test slot</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
