import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Cpu,
  FileCheck,
  Radio,
  RotateCcw,
  Search,
  Thermometer,
} from 'lucide-react';
import { ASSETS, COMPLIANCE_STANDARDS, type ComplianceStandard } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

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
    icon: Cpu,
  },
  {
    stage: 'Stage 02',
    title: 'Pre-compliance sniffing',
    note: 'Near-field RF probing and bench debugging using Cyronics instruments to locate EMI hot-spots at low hourly cost.',
    icon: Radio,
  },
  {
    stage: 'Stage 03',
    title: 'Formal chamber testing',
    note: 'Full-run radiated and conducted emissions, climatic stress, and vibration in NABL chambers operated by TÜV Rheinland.',
    icon: Thermometer,
  },
  {
    stage: 'Stage 04',
    title: 'Certification submission',
    note: 'Receiving endorsed ISO/IEC 17025 test packages ready for immediate BIS CRS license issuance or CE/FCC filing.',
    icon: BadgeCheck,
  },
];

// Derived from the live dataset on this page — never hardcoded — so the hero
// trust strip can never drift out of sync with what the directory actually lists.
const STANDARDS_COUNT = COMPLIANCE_STANDARDS.length;
const CATEGORY_COUNT = new Set(COMPLIANCE_STANDARDS.map((s) => s.category)).size;
const DOCUMENT_COUNT = DOCUMENTS.length;

function matchesStandard(standard: ComplianceStandard, term: string): boolean {
  if (!term) return true;
  const haystack = `${standard.code} ${standard.category} ${standard.scope} ${standard.description}`.toLowerCase();
  return haystack.includes(term);
}

function StandardDetails({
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
    <>
      <p className="text-xs text-[var(--mecf-muted)] leading-relaxed">{standard.description}</p>
      <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
        <span className="font-semibold text-[var(--mecf-ink)]">Deliverable: </span>
        {standard.deliverables}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[11px] text-[var(--mecf-muted)]">
        <span>
          <span className="text-[var(--mecf-ink)] font-semibold">Turnaround: </span>
          {standard.turnaround}
        </span>
        <span>
          <span className="text-[var(--mecf-ink)] font-semibold">Facility: </span>
          {facility ? facility.navLabel : 'Contact MECF for applicability'}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onEnquireWithNote(`Testing enquiry for standard: ${standard.code}`)}
          className="whitespace-nowrap rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
        >
          Enquire about this standard
        </button>
        {facility && (
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--mecf-cyan)] hover:underline cursor-pointer"
          >
            <span>View facility</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        )}
      </div>
    </>
  );
}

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
    <tr data-reveal-item className="border-b border-[var(--mecf-blueprint-line)] align-top transition-colors hover:bg-[var(--mecf-blueprint-bg)]">
      <td className="py-5 pl-5 pr-4 max-w-[260px]">
        <p className="font-display text-sm font-bold text-[var(--mecf-ink)] break-words">{standard.code}</p>
        <p className="mt-0.5 font-mono text-[11px] text-[var(--mecf-muted)]">{standard.category}</p>
      </td>
      <td className="py-5 pr-4 text-xs text-[var(--mecf-muted)] max-w-[200px]">{standard.scope}</td>
      <td className="py-5 pr-4 text-xs text-[var(--mecf-muted)] max-w-[320px] leading-relaxed">
        <p>{standard.description}</p>
        <p className="mt-1.5">
          <span className="font-semibold text-[var(--mecf-ink)]">Deliverable: </span>
          {standard.deliverables}
        </p>
      </td>
      <td className="py-5 pr-4 font-mono text-[11px] text-[var(--mecf-muted)] whitespace-nowrap">
        {standard.turnaround}
      </td>
      <td className="py-5 pr-4 text-xs text-[var(--mecf-muted)] max-w-[190px]">
        {facility ? (
          <span className="text-[var(--mecf-ink)]">{facility.navLabel}</span>
        ) : (
          'Contact MECF for applicability'
        )}
      </td>
      <td className="py-5 pr-5">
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
              className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-[var(--mecf-cyan)] hover:underline cursor-pointer"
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

function StandardCard({
  standard,
  isOpen,
  onToggle,
  onNavigate,
  onEnquireWithNote,
}: {
  standard: ComplianceStandard;
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}) {
  return (
    <div data-reveal-item className="border border-[var(--mecf-blueprint-border)] bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-3 p-4 text-left cursor-pointer"
      >
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-[var(--mecf-ink)]">{standard.code}</p>
          <p className="mt-0.5 font-mono text-[11px] text-[var(--mecf-muted)]">{standard.category}</p>
          <p className="mt-1 text-xs text-[var(--mecf-muted)]">{standard.scope}</p>
        </div>
        <ChevronDown
          className={`mt-0.5 h-4 w-4 shrink-0 text-[var(--mecf-muted)] transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="border-t border-[var(--mecf-blueprint-line)] px-4 py-4">
          <StandardDetails standard={standard} onNavigate={onNavigate} onEnquireWithNote={onEnquireWithNote} />
        </div>
      )}
    </div>
  );
}

export function CompliancePage({ onNavigate, onEnquireWithNote }: CompliancePageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedCodes, setExpandedCodes] = useState<Set<string>>(new Set());

  const standardsRef = useStaggerReveal<HTMLTableSectionElement>('[data-reveal-item]', { y: 20, stagger: 0.04 });
  const cardsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 16, stagger: 0.05 });
  const docsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.06 });
  const journeyRef = useReveal<HTMLDivElement>({ y: 16 });

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(COMPLIANCE_STANDARDS.map((s) => s.category)))],
    []
  );

  const term = searchTerm.trim().toLowerCase();
  const filteredStandards = COMPLIANCE_STANDARDS.filter((s) => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    return matchesCategory && matchesStandard(s, term);
  });

  const hasActiveFilters = searchTerm !== '' || selectedCategory !== 'All';

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
  };

  const toggleCard = (code: string) => {
    setExpandedCodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  };

  const scrollToDirectory = () => {
    document.getElementById('standards-directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-16">
      {/* Section 01 — Compliance hero, elegant split layout */}
      <section className="bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">MECF / Regulatory scope</span>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
              >
                Compliance &amp; standards
              </h1>
              <p className="mt-5 max-w-xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
                Explore the standards, directives and testing requirements relevant to your product,
                supported by MECF&rsquo;s testing infrastructure and verified facility data.
              </p>
              <p className="mt-4 max-w-xl text-xs text-[var(--mecf-muted)] leading-relaxed">
                This reference lists the standards and directives MECF tests against. It does not
                imply that every listed standard, mark or scheme is one MECF itself certifies, grants
                or administers &mdash; see each entry&rsquo;s deliverable for what the facility
                actually issues.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={scrollToDirectory}
                  className="rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  Explore standards
                </button>
                <button
                  type="button"
                  onClick={() => onEnquireWithNote('General compliance standards enquiry')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-border)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--mecf-ink)] hover:border-[var(--mecf-blueprint-active)] transition-colors cursor-pointer"
                >
                  Enquire about testing
                </button>
              </div>

              {/* Verified trust-indicator strip — every figure is derived from
                  this page's own dataset, never a separate hardcoded claim. */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] text-[var(--mecf-muted)]">
                <span>
                  <span className="font-bold text-[var(--mecf-ink)]">{STANDARDS_COUNT}</span> standards &amp; directives
                </span>
                <span>
                  <span className="font-bold text-[var(--mecf-ink)]">{CATEGORY_COUNT}</span> industry categories
                </span>
                <span>
                  <span className="font-bold text-[var(--mecf-ink)]">{DOCUMENT_COUNT}</span> institutional disclosures
                </span>
                <span>NABL ISO/IEC 17025 accredited scope</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative border border-[var(--mecf-blueprint-border)] bg-white p-2">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
                  <ResilientImage
                    src={ASSETS.climaticChambers}
                    alt="Walk-in environmental and climatic test chambers at MECF Pune"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  <div className="pointer-events-none absolute inset-3 border border-white/25" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 — Standards directory */}
      <section id="standards-directory" className="py-16 md:py-20 bg-white scroll-mt-[90px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-8">
            <span className="text-xs text-[var(--mecf-muted)]">Standards directory</span>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
              Search supported standards &amp; directives
            </h2>
          </div>

          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--mecf-muted)]" />
            <input
              type="text"
              placeholder="Search by standard, directive or industry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search standards"
              className="w-full border border-[var(--mecf-blueprint-border)] pl-11 pr-4 py-3.5 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-cyan)]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter standards by category"
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'border-[var(--mecf-cyan)] bg-[var(--mecf-cyan)] text-white'
                    : 'border-[var(--mecf-blueprint-border)] bg-white text-[var(--mecf-muted)] hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-ink)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-[var(--mecf-blueprint-line)] py-3">
            <p className="font-mono text-[11px] text-[var(--mecf-muted)]">
              Showing <span className="font-bold text-[var(--mecf-ink)]">{filteredStandards.length}</span> of{' '}
              {STANDARDS_COUNT} standards
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--mecf-cyan)] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset filters
              </button>
            )}
          </div>

          {filteredStandards.length > 0 ? (
            <>
              {/* Desktop: full reference table */}
              <div className="mt-6 hidden lg:block overflow-x-auto border border-[var(--mecf-blueprint-border)]">
                <table className="w-full min-w-[920px] border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] text-left">
                      <th className="py-3 pl-5 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Standard</th>
                      <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Scope</th>
                      <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Applicable test</th>
                      <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Turnaround</th>
                      <th className="py-3 pr-4 font-mono text-[11px] text-[var(--mecf-muted)]">Facility</th>
                      <th className="py-3 pr-5 font-mono text-[11px] text-[var(--mecf-muted)]">Action</th>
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

              {/* Mobile / tablet: expandable standard panels, never a squeezed table */}
              <div ref={cardsRef} className="mt-6 flex flex-col gap-3 lg:hidden">
                {filteredStandards.map((std) => (
                  <StandardCard
                    key={std.code}
                    standard={std}
                    isOpen={expandedCodes.has(std.code)}
                    onToggle={() => toggleCard(std.code)}
                    onNavigate={onNavigate}
                    onEnquireWithNote={onEnquireWithNote}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="mt-6 border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] p-12 text-center">
              <p className="text-sm text-[var(--mecf-muted)]">
                No standards found matching &ldquo;{searchTerm}&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 text-xs font-semibold text-[var(--mecf-cyan)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Section 03 — Institutional disclosures */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-y border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs text-[var(--mecf-muted)]">Institutional disclosures</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--mecf-ink)]">
              Institutional disclosures
            </h2>
            <p className="mt-2 text-sm text-[var(--mecf-muted)]">
              Official public records and institutional documents for audit teams, quality managers
              and regulatory filings.
            </p>
          </div>

          <div ref={docsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCUMENTS.map((doc) => (
              <div
                key={doc.title}
                data-reveal-item
                className={`group border bg-white p-5 flex flex-col justify-between transition-colors ${
                  doc.emphasis ? 'border-[var(--mecf-blueprint-active)]' : 'border-[var(--mecf-blueprint-border)] hover:border-[var(--mecf-cyan)]'
                }`}
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center border border-[var(--mecf-blueprint-border)] text-[var(--mecf-blueprint-active)]">
                    <FileCheck className="h-4 w-4" />
                  </div>
                  <span className="mt-3 block font-mono text-[10px] text-[var(--mecf-muted)]">{doc.badge}</span>
                  <h3 className="font-display text-base font-bold text-[var(--mecf-ink)] mt-1.5">{doc.title}</h3>
                  <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{doc.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--mecf-blueprint-line)]">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mecf-cyan)] group-hover:underline"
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

      {/* Section 04 — The four-stage compliance journey */}
      <section className="py-16 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs text-[var(--mecf-muted)]">De-risking the process</p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[var(--mecf-ink)]">
              The 4-stage compliance journey
            </h2>
          </div>

          <div ref={journeyRef} className="relative">
            {/* Horizontal connecting line, desktop only */}
            <div className="absolute left-0 right-0 top-[23px] hidden h-px bg-[var(--mecf-blueprint-border)] lg:block" aria-hidden="true">
              <div className="journey-line-fill h-full bg-[var(--mecf-cyan)]" />
            </div>

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
              {ROADMAP.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.stage} className="relative flex gap-4 lg:flex-col lg:gap-0">
                    <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border-2 border-[var(--mecf-cyan)] bg-white text-[var(--mecf-cyan)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="lg:mt-5">
                      <span className="font-mono text-xs font-bold text-[var(--mecf-cyan)]">{step.stage}</span>
                      <h3 className="mt-1 font-display text-base font-bold text-[var(--mecf-ink)]">{step.title}</h3>
                      <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">{step.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-10 max-w-3xl font-mono text-[11px] leading-relaxed text-[var(--mecf-muted)]">
            Test reports, certification and regulatory approvals are distinct: MECF issues NABL
            ISO/IEC 17025 test reports and supporting evidence packages. BIS CRS licences, CE
            declarations and FCC approvals are granted by the respective regulator or by the
            manufacturer&rsquo;s own declaration, not issued by MECF.
          </p>
        </div>
      </section>

      {/* Section 05 — Final enquiry CTA */}
      <section className="py-20 md:py-24 bg-[var(--mecf-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight max-w-2xl">
                Confirm which standard applies to your product.
              </h2>
              <p className="mt-3 text-sm text-white/75 max-w-xl leading-relaxed">
                Connect with our technical team to identify the appropriate standard, test method
                and facility before booking a slot.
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
                Enquire about testing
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
