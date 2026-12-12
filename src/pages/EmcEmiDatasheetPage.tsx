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
    <div className="bg-white text-[#263241]">
      {/* Header / Datasheet Title */}
      <section className="bg-[#F4F6F3] border-b border-[#D9DFDA] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <p className="font-mono text-xs text-[#9B5539] font-semibold">
            MECF-CFC / DS-04 · EMC / EMI LABORATORY
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#263241]">
            EMC / EMI Laboratory
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#667085]">
            MECF&rsquo;s EMC/EMI laboratory evaluates how products emit electromagnetic energy and how
            well they withstand it, so they can be verified against recognised industry standards
            before reaching the market. The lab measures conducted and radiated emissions and runs
            immunity tests in controlled conditions using semi-anechoic chambers and calibrated
            generators.
          </p>

          {/* Badges row */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {['NABL Accredited', 'Pre-compliance Testing', 'Full Compliance Testing'].map(
              (badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D9DFDA] bg-white px-3 py-1.5 text-xs font-medium text-[#263241]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#9B5539]" />
                  {badge}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* What you can do here */}
      <section className="py-16 border-b border-[#D9DFDA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#263241]">
            What you can do here
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-[#D9DFDA] bg-[#F4F6F3] p-6">
              <div className="flex items-center gap-2.5 text-[#263241]">
                <Activity className="h-5 w-5 text-[#9B5539]" />
                <h3 className="font-display text-lg font-bold">Emissions</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#667085]">
                <li>Radiated Emission</li>
                <li>Conducted Emission</li>
                <li>Harmonics</li>
                <li>Flicker</li>
              </ul>
            </div>

            <div className="border border-[#D9DFDA] bg-[#F4F6F3] p-6">
              <div className="flex items-center gap-2.5 text-[#263241]">
                <Shield className="h-5 w-5 text-[#9B5539]" />
                <h3 className="font-display text-lg font-bold">Immunity</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#667085]">
                <li>Radiated Immunity</li>
                <li>Conducted Immunity</li>
                <li>Electrostatic Discharge (ESD)</li>
                <li>Surge Immunity</li>
                <li>Voltage Dips</li>
                <li>Voltage Interruptions</li>
                <li>Magnetic Field Immunity</li>
              </ul>
            </div>

            <div className="border border-[#D9DFDA] bg-[#F4F6F3] p-6">
              <div className="flex items-center gap-2.5 text-[#263241]">
                <Wrench className="h-5 w-5 text-[#9B5539]" />
                <h3 className="font-display text-lg font-bold">Other services</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#667085]">
                <li>Shielding Effectiveness Testing</li>
                <li>Calibration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Spec Table (JetBrains Mono, datasheet style) */}
      <section className="py-16 border-b border-[#D9DFDA] bg-[#F4F6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#263241]">
            Facility Specifications
          </h2>
          <div className="mt-6 overflow-x-auto border border-[#D9DFDA] bg-white">
            <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
              <tbody className="divide-y divide-[#D9DFDA]">
                {SPEC_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="w-1/3 bg-[#F4F6F3] px-4 py-3.5 font-semibold text-[#667085]">
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-[#263241]">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Standards Supported */}
      <section className="py-16 border-b border-[#D9DFDA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#263241]">
                Standards Supported
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                Filter by family or search by standard code. Hover any chip for a plain-English summary.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search standards (e.g. CISPR 32)"
                className="w-full rounded-lg border border-[#D9DFDA] bg-[#F4F6F3] py-2 pl-9 pr-3 text-xs text-[#263241] focus:border-[#9B5539] focus:outline-none"
              />
            </div>
          </div>

          {/* Family filter pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(['ALL', 'CISPR', 'IEC', 'EN'] as const).map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => setFamilyFilter(fam)}
                className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  familyFilter === fam
                    ? 'border-[#9B5539] bg-[#9B5539] text-white font-semibold'
                    : 'border-[#D9DFDA] bg-white text-[#667085] hover:border-[#9B5539]'
                }`}
              >
                {fam === 'ALL' ? 'All Families' : fam}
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
                className="rounded-md border border-[#D9DFDA] bg-[#F4F6F3] px-3 py-1.5 font-mono text-xs text-[#263241] transition-colors hover:border-[#9B5539] hover:bg-white cursor-default"
              >
                {std.code}
              </button>
            ))}
            {filteredStandards.length === 0 && (
              <p className="text-sm text-[#667085]">No matching standards found.</p>
            )}
          </div>

          {/* Hover detail bar */}
          <div className="mt-5 min-h-[40px] rounded-md border border-[#D9DFDA] bg-[#F4F6F3] px-4 py-2.5 text-xs text-[#667085] flex items-center">
            {hoveredStandard ? (
              <span>
                <strong className="font-mono text-[#263241] mr-2">{hoveredStandard.code}:</strong>
                {hoveredStandard.description}
              </span>
            ) : (
              <span>Hover or focus any standard chip above to view its scope.</span>
            )}
          </div>
        </div>
      </section>

      {/* Process-flow figure + CTA */}
      <section className="py-16 bg-[#F4F6F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <h2 className="font-display text-2xl font-bold text-[#263241]">Testing Process</h2>

          <ol className="mt-6 flex flex-wrap items-center gap-3">
            {PROCESS_STEPS.map((step, idx) => (
              <li key={step} className="flex items-center gap-3">
                <div className="flex items-center gap-2.5 border border-[#D9DFDA] bg-white px-4 py-3">
                  <span className="font-mono text-xs font-semibold text-[#9B5539]">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[#263241]">{step}</span>
                </div>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-[#667085] shrink-0" />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => onEnquire('EMC / EMI Laboratory (MECF-CFC / DS-04)')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#9B5539] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#263241] cursor-pointer"
            >
              <span>Enquire about EMC testing</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
