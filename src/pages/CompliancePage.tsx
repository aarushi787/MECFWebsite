import { useMemo, useState } from 'react';
import { ArrowRight, FileCheck, Search } from 'lucide-react';
import { COMPLIANCE_STANDARDS, type ComplianceStandard } from '../data/konkData';
import { useStaggerReveal } from '../engine/reveal';

interface CompliancePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

// Verified standard -> testing vertical mapping. A code appears here only when the
// vertical's own `details`/`platforms` text in konkData.ts documents that exact test
// method (see src/pages/ServicesPage.tsx STAGE_ORDER for the corresponding stage
// labels). Regulatory marks and schemes (BIS CRS, CE Marking) and standards with no
// documented facility match (IEC 60601) are deliberately left unmapped.
const FACILITY_MAP: Record<string, { stageLabel: string; navLabel: string }> = {
  'IEC 62368-1': { stageLabel: 'Stage 03 // Environmental & mechanical', navLabel: 'Environmental & mechanical testing' },
  'IEC 60335-1 & 2': { stageLabel: 'Stage 03 // Environmental & mechanical', navLabel: 'Environmental & mechanical testing' },
  'IEC 60529 (IP54 to IP68)': { stageLabel: 'Stage 03 // Environmental & mechanical', navLabel: 'Environmental & mechanical testing' },
  'ISO 16750-1 to 5': { stageLabel: 'Stage 03 // Environmental & mechanical', navLabel: 'Environmental & mechanical testing' },
  'MIL-STD-810G / 810H': { stageLabel: 'Stage 03 // Environmental & mechanical', navLabel: 'Environmental & mechanical testing' },
  'CISPR 25 / ISO 7637-2': { stageLabel: 'Stage 04 // EMI/EMC certification', navLabel: 'EMI/EMC certification testing' },
  'MIL-STD-461G / JSS 55555': { stageLabel: 'Stage 04 // EMI/EMC certification', navLabel: 'EMI/EMC certification testing' },
  'FCC Part 15 Subpart B / C': { stageLabel: 'Stage 04 // EMI/EMC certification', navLabel: 'EMI/EMC certification testing' },
};

const DOCUMENTS = [
  {
    badge: 'NABL ISO/IEC 17025',
    title: 'NABL Accreditation Certificate',
    description:
      'Covers electrical safety, climatic stress chambers, ingress protection, and EMI/EMC 10m SAC testing scopes.',
    href: '/assets/docs/nabl-certificate.pdf',
    label: 'Download scope PDF',
    emphasis: true,
  },
  {
    badge: 'Central Sanction · Dec 2017',
    title: 'MeitY EMC Scheme Approval',
    description:
      'Official approval letter under the Electronics Manufacturing Cluster (EMC) Scheme, Ministry of Electronics & IT, New Delhi.',
    href: '/assets/docs/meity-emc-approval.pdf',
    label: 'Download sanction PDF',
    emphasis: false,
  },
  {
    badge: 'Section 8 SPV · Oct 2017',
    title: 'Certificate of Incorporation',
    description:
      'Ministry of Corporate Affairs incorporation certificate for MCCIA Electronic Cluster Foundation as a not-for-profit company.',
    href: '/assets/docs/section-8-incorporation.pdf',
    label: 'Download certificate PDF',
    emphasis: false,
  },
  {
    badge: 'Governance & audit',
    title: 'Statutory Disclosures Report',
    description:
      'Annual statutory and compliance disclosures, open-access tariffs, and environmental safety protocols.',
    href: '/assets/docs/statutory-compliance-report.pdf',
    label: 'Download report PDF',
    emphasis: false,
  },
];

const ROADMAP = [
  {
    stage: 'Stage 01',
    title: 'Virtual simulation',
    note: 'Pre-fabrication 3D EM field modeling and thermal simulation with 3D Engineering to eliminate redesign cycles.',
  },
  {
    stage: 'Stage 02',
    title: 'Pre-compliance sniffing',
    note: 'Near-field RF probing and bench debugging using Cyronics instruments to locate EMI hot-spots at low hourly cost.',
  },
  {
    stage: 'Stage 03',
    title: 'Formal chamber testing',
    note: 'Full-run radiated and conducted emissions, climatic stress, and vibration in NABL chambers operated by TÜV Rheinland.',
  },
  {
    stage: 'Stage 04',
    title: 'Certification submission',
    note: 'Receiving endorsed ISO/IEC 17025 test packages ready for immediate BIS CRS license issuance or CE/FCC filing.',
  },
];

function StandardRow({
  standard,
  onNavigate,
  onEnquireWithNote,
}: {
  standard: ComplianceStandard;
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}) {
  const facility = FACILITY_MAP[standard.code];

  return (
    <tr data-reveal-item className="border-b border-[var(--mecf-blueprint-border)] align-top hover:bg-[var(--mecf-blueprint-hover)]">
      <td className="py-4 pr-4 max-w-[260px]">
        <p className="font-display text-sm font-bold text-[var(--mecf-ink)] break-words">{standard.code}</p>
        <p className="mt-0.5 font-mono text-[11px] text-[var(--mecf-muted)]">{standard.category}</p>
      </td>
      <td className="py-4 pr-4 text-xs text-[var(--mecf-muted)] max-w-[220px]">{standard.scope}</td>
      <td className="py-4 pr-4 text-xs text-[var(--mecf-muted)] max-w-[340px] leading-relaxed">
        <p>{standard.description}</p>
        <p className="mt-1.5">
          <span className="font-semibold text-[var(--mecf-ink)]">Deliverable: </span>
          {standard.deliverables}
        </p>
      </td>
      <td className="py-4 pr-4 font-mono text-[11px] text-[var(--mecf-muted)] whitespace-nowrap">
        {standard.turnaround}
      </td>
      <td className="py-4 pr-4 text-xs text-[var(--mecf-muted)] max-w-[200px]">
        {facility ? (
          <span className="text-[var(--mecf-ink)]">{facility.navLabel}</span>
        ) : (
          'Contact MECF for applicability'
        )}
      </td>
      <td className="py-4">
        <div className="flex flex-col items-start gap-2">
          <button
            type="button"
            onClick={() => onEnquireWithNote(`Testing enquiry for standard: ${standard.code}`)}
            className="whitespace-nowrap rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-3.5 py-2 text-[11px] font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
          >
            Enquire
          </button>
          {facility && (
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[var(--mecf-blueprint-active)] hover:underline cursor-pointer"
            >
              <span>View facility</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

export function CompliancePage({ onNavigate, onEnquireWithNote }: CompliancePageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const standardsRef = useStaggerReveal<HTMLTableSectionElement>('[data-reveal-item]', { y: 20, stagger: 0.05 });
  const docsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.06 });

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(COMPLIANCE_STANDARDS.map((s) => s.category)))],
    []
  );

  const filteredStandards = COMPLIANCE_STANDARDS.filter((s) => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      s.code.toLowerCase().includes(term) ||
      s.description.toLowerCase().includes(term) ||
      s.scope.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  return (
    <div className="pb-16">
      {/* Light architectural header */}
      <section className="blueprint-grid bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">MECF / Regulatory scope</span>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-3xl"
            style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
          >
            Compliance &amp; standards
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
            NABL-accredited ISO/IEC 17025 test reports supporting Indian market access (BIS CRS) and
            export approvals across Europe, the Americas and Asia-Pacific — ISO/IEC 17025, BIS
            recognition, and MIL-STD-810 &amp; 461 ruggedization testing among the facility's verified
            accreditations.
          </p>
          <p className="mt-4 max-w-2xl text-xs text-[var(--mecf-muted)] leading-relaxed">
            This reference lists the standards and directives MECF tests against. It does not imply
            that every listed standard, mark or scheme is one MECF itself certifies, grants or
            administers — see each entry's deliverable for what the facility actually issues.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => onEnquireWithNote('General compliance standards enquiry')}
              className="rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
            >
              Enquire about testing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:border-[var(--mecf-blueprint-active)] transition-colors cursor-pointer"
            >
              View testing facilities
            </button>
          </div>
        </div>
      </section>

      {/* Domain filter + standards reference index */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs text-[var(--mecf-muted)]">Standards directory</span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
                Search supported standards &amp; directives
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--mecf-muted)]" />
              <input
                type="text"
                placeholder="Search by standard (e.g. BIS, CISPR, IEC)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search standards"
                className="w-full border border-[var(--mecf-blueprint-border)] pl-10 pr-4 py-2.5 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)]"
              />
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter standards by category"
            className="flex flex-wrap gap-2 mb-10"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium border border-[var(--mecf-blueprint-active)] transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[var(--mecf-blueprint-active)] text-white'
                    : 'bg-white text-[var(--mecf-muted)] hover:bg-[var(--mecf-blueprint-hover)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredStandards.length > 0 ? (
            <div className="overflow-x-auto border border-[var(--mecf-blueprint-border)]">
              <table className="w-full min-w-[920px] border-collapse">
                <thead>
                  <tr className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] text-left">
                    <th className="py-3 px-4 font-mono text-[11px] text-[var(--mecf-muted)]">Standard</th>
                    <th className="py-3 px-4 font-mono text-[11px] text-[var(--mecf-muted)]">Scope</th>
                    <th className="py-3 px-4 font-mono text-[11px] text-[var(--mecf-muted)]">Applicable test</th>
                    <th className="py-3 px-4 font-mono text-[11px] text-[var(--mecf-muted)]">Turnaround</th>
                    <th className="py-3 px-4 font-mono text-[11px] text-[var(--mecf-muted)]">Facility</th>
                    <th className="py-3 px-4 font-mono text-[11px] text-[var(--mecf-muted)]">Action</th>
                  </tr>
                </thead>
                <tbody ref={standardsRef}>
                  {filteredStandards.map((std) => (
                    <StandardRow
                      key={std.code}
                      standard={std}
                      onNavigate={onNavigate}
                      onEnquireWithNote={onEnquireWithNote}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-12 text-center">
              <p className="text-sm text-[var(--mecf-muted)]">
                No standards found matching &ldquo;{searchTerm}&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-xs font-semibold text-[var(--mecf-blueprint-active)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Accreditation documents */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-y border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs text-[var(--mecf-muted)]">Institutional disclosures</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--mecf-ink)]">
              Accreditation documents &amp; sanction records
            </h2>
            <p className="mt-2 text-sm text-[var(--mecf-muted)]">
              Official public records for audit teams, quality managers, and regulatory filings.
            </p>
          </div>

          <div ref={docsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCUMENTS.map((doc) => (
              <div
                key={doc.title}
                data-reveal-item
                className={`border bg-white p-5 flex flex-col justify-between ${
                  doc.emphasis ? 'border-[var(--mecf-blueprint-active)]' : 'border-[var(--mecf-blueprint-border)]'
                }`}
              >
                <div>
                  <span className="font-mono text-[10px] text-[var(--mecf-muted)]">{doc.badge}</span>
                  <h3 className="font-display text-base font-bold text-[var(--mecf-ink)] mt-2">{doc.title}</h3>
                  <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{doc.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--mecf-blueprint-line)]">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mecf-blueprint-active)] hover:underline"
                  >
                    <FileCheck className="h-4 w-4" />
                    <span>{doc.label}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-stage compliance roadmap */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs text-[var(--mecf-muted)]">De-risking the process</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
              The 4-stage compliance journey
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--mecf-blueprint-border)] border border-[var(--mecf-blueprint-border)]">
            {ROADMAP.map((step) => (
              <div key={step.stage} className="bg-white p-6">
                <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">{step.stage}</span>
                <h3 className="mt-1 font-display text-sm font-bold text-[var(--mecf-ink)]">{step.title}</h3>
                <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{step.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing enquiry band */}
      <section className="py-20 md:py-24 bg-[var(--mecf-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight max-w-2xl">
                Confirm which standard applies to your product.
              </h2>
              <p className="mt-3 text-sm text-white/75 max-w-xl leading-relaxed">
                Connect with our technical team to identify the right standard, test method and
                facility for your product before booking a slot.
              </p>
              <p className="mt-4 text-sm text-white/60">
                MECF, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026, Maharashtra, India
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onEnquireWithNote('General compliance standards enquiry')}
                className="rounded-lg border border-[var(--mecf-amber)] bg-[var(--mecf-amber)] px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:brightness-110 transition-[filter] cursor-pointer"
              >
                Enquire us
              </button>
              <a
                href="mailto:ceo@mecf.in"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-white/50 transition-colors"
              >
                ceo@mecf.in
              </a>
              <a
                href="tel:+919975606686"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-white/50 transition-colors"
              >
                Call +91 99756 06686
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
