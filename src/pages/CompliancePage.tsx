import { useState } from 'react';
import { ArrowRight, Search, ShieldCheck, FileCheck, Globe, CheckCircle2, AlertCircle, Award, ChevronRight } from 'lucide-react';
import { COMPLIANCE_STANDARDS, ComplianceStandard } from '../data/konkData';
import { useStaggerReveal } from '../engine/reveal';

interface CompliancePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function CompliancePage({ onNavigate, onEnquireWithNote }: CompliancePageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const accreditationsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.06 });
  const standardsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.06 });
  const docsRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 20, stagger: 0.07 });
  const roadmapRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.08 });

  const categories = [
    'All',
    'Consumer & IT Safety',
    'Automotive & EV',
    'Medical Electronics',
    'Defense & Aerospace',
    'Enclosure Ingress Protection',
    'European Export',
    'USA & North America',
  ];

  const filteredStandards = COMPLIANCE_STANDARDS.filter((s) => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch =
      s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.scope.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-16">
      {/* Header Banner with Breadcrumbs */}
      <section className="bg-[#0F1E36] pt-12 pb-14 border-b border-[#0F1E36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-white/55 mb-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#1E3A63] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#C89446] font-medium">Standards</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89446]">
            Regulatory Scope &amp; Certifications
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white max-w-3xl leading-tight">
            Compliance &amp; Standards
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            NABL-accredited ISO/IEC 17025 test reports providing statutory compliance for Indian
            market access (BIS CRS) and global approvals across Europe, the Americas, and Asia-Pacific.
          </p>
        </div>
      </section>

      {/* Global Accreditations Summary */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div ref={accreditationsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 text-center transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <Globe className="h-6 w-6 text-[#667085] mx-auto mb-2" />
              <div className="font-display text-lg font-bold text-[#0F1E36]">ISO/IEC 17025</div>
              <p className="text-xs text-[#667085] mt-1">NABL Accredited Quality System</p>
            </div>
            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 text-center transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <ShieldCheck className="h-6 w-6 text-[#667085] mx-auto mb-2" />
              <div className="font-display text-lg font-bold text-[#0F1E36]">BIS Recognized</div>
              <p className="text-xs text-[#667085] mt-1">Compulsory Registration Scheme</p>
            </div>
            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 text-center transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <FileCheck className="h-6 w-6 text-[#667085] mx-auto mb-2" />
              <div className="font-display text-lg font-bold text-[#0F1E36]">CE &amp; FCC Ready</div>
              <p className="text-xs text-[#667085] mt-1">EU Directives &amp; USA Title 47</p>
            </div>
            <div data-reveal-item className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 text-center transition-all hover:-translate-y-1 hover:border-[#1E3A63] hover:shadow-md">
              <Award className="h-6 w-6 text-[#667085] mx-auto mb-2" />
              <div className="font-display text-lg font-bold text-[#0F1E36]">MIL-STD-810 &amp; 461</div>
              <p className="text-xs text-[#667085] mt-1">Defense &amp; Aerospace Ruggedization</p>
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Standards Directory */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#667085]">
                Standards Directory
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
                Search supported standards &amp; directives
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#667085]" />
              <input
                type="text"
                placeholder="Search by standard (e.g. BIS, CISPR, IEC)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-[#D4D1C8] pl-10 pr-4 py-2 text-sm text-[#0F1E36] outline-none focus:border-[#1E3A63]"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium border border-[#1E3A63] transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#1E3A63] text-white'
                    : 'bg-[#FFFFFF] text-[#667085] hover:bg-[#1E3A63]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Standards Cards */}
          <div ref={standardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStandards.map((std) => (
              <div
                key={std.code}
                data-reveal-item
                className="bg-[#FFFFFF] border border-transparent shadow-sm hover:shadow-md hover:border-[#DCE3EC] p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-mono text-xs font-bold text-[#667085]">
                      {std.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase px-2 py-0.5 border border-[#D4D1C8] bg-white text-[#667085]">
                      {std.turnaround}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0F1E36] mt-2">
                    {std.code}
                  </h3>
                  <span className="font-mono text-xs text-[#667085] block mt-0.5">
                    {std.scope}
                  </span>

                  <p className="mt-4 text-xs text-[#667085] leading-relaxed">
                    {std.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE3EC]">
                  <div className="text-[11px] text-[#667085]">
                    <span className="font-semibold text-[#0F1E36]">Deliverable: </span>
                    {std.deliverables}
                  </div>
                  <button
                    type="button"
                    onClick={() => onEnquireWithNote(`Testing enquiry for standard: ${std.code}`)}
                    className="mt-3 w-full rounded-lg bg-white border border-[#1E3A63] py-2 text-[11px] font-semibold uppercase tracking-wider text-[#0F1E36] hover:bg-[#1E3A63]/10 transition-colors cursor-pointer"
                  >
                    Request Quote for {std.code.split(' ')[0]}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredStandards.length === 0 && (
            <div className="p-12 text-center bg-[#FFFFFF] shadow-sm">
              <p className="text-sm text-[#667085]">
                No standards found matching &ldquo;{searchTerm}&rdquo;. We accommodate hundreds of additional testing parameters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="mt-4 text-xs font-semibold text-[#1E3A63] underline"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Compliance Certificates & Official Sanction Documents */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#667085]">
              Institutional Disclosures
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F1E36]">
              Accreditation Documents &amp; Sanction Records
            </h2>
            <p className="mt-2 text-sm text-[#667085]">
              Official public records for audit teams, quality managers, and regulatory filings.
            </p>
          </div>

          <div ref={docsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div data-reveal-item className="border border-[#1E3A63] bg-[#FFFFFF] p-6 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-md">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-[#1E3A63] bg-[#1E3A63]/10 px-2 py-0.5">
                  NABL ISO/IEC 17025
                </span>
                <h3 className="font-display text-base font-bold text-[#0F1E36] mt-3">
                  NABL Accreditation Certificate
                </h3>
                <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                  Covers electrical safety, climatic stress chambers, ingress protection, and EMI/EMC 10m SAC testing scopes.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE3EC]">
                <a
                  href="/assets/docs/nabl-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A63] hover:underline"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>Download Scope PDF</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-[#667085] bg-white px-2 py-0.5 border border-[#DCE3EC]">
                  Central Sanction · Dec 2017
                </span>
                <h3 className="font-display text-base font-bold text-[#0F1E36] mt-3">
                  MeitY EMC Scheme Approval
                </h3>
                <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                  Official approval letter under the Electronics Manufacturing Cluster (EMC) Scheme, Ministry of Electronics &amp; IT, New Delhi.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE3EC]">
                <a
                  href="/assets/docs/meity-emc-approval.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1E36] hover:text-[#1E3A63]"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>Download Sanction PDF</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-[#667085] bg-white px-2 py-0.5 border border-[#DCE3EC]">
                  Section 8 SPV · Oct 2017
                </span>
                <h3 className="font-display text-base font-bold text-[#0F1E36] mt-3">
                  Certificate of Incorporation
                </h3>
                <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                  Ministry of Corporate Affairs incorporation certificate for MCCIA Electronic Cluster Foundation as a not-for-profit company.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE3EC]">
                <a
                  href="/assets/docs/section-8-incorporation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1E36] hover:text-[#1E3A63]"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>Download Cert PDF</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-[#667085] bg-white px-2 py-0.5 border border-[#DCE3EC]">
                  Governance &amp; Audit
                </span>
                <h3 className="font-display text-base font-bold text-[#0F1E36] mt-3">
                  Statutory Disclosures Report
                </h3>
                <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                  Annual statutory and compliance disclosures, open-access tariffs, and environmental safety protocols.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE3EC]">
                <a
                  href="/assets/docs/statutory-compliance-report.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1E36] hover:text-[#1E3A63]"
                >
                  <FileCheck className="h-4 w-4" />
                  <span>Download Report PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Roadmap Step-by-Step */}
      <section className="py-20 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-[#667085]">
              De-Risking the Process
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-[#0F1E36]">
              The 4-stage compliance journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6">
              <span className="font-mono text-xs text-[#1E3A63] font-bold">STAGE 01</span>
              <h3 className="font-display text-base font-bold text-[#0F1E36] mt-1">Virtual Simulation</h3>
              <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                Pre-fabrication 3D EM field modeling and thermal simulation with 3D Engineering to eliminate redesign cycles.
              </p>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6">
              <span className="font-mono text-xs text-[#1E3A63] font-bold">STAGE 02</span>
              <h3 className="font-display text-base font-bold text-[#0F1E36] mt-1">Pre-Compliance Sniffing</h3>
              <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                Near-field RF probing and bench debugging using Cyronics instruments to locate EMI hot-spots at low hourly cost.
              </p>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6">
              <span className="font-mono text-xs text-[#1E3A63] font-bold">STAGE 03</span>
              <h3 className="font-display text-base font-bold text-[#0F1E36] mt-1">Formal Chamber Testing</h3>
              <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                Full-run radiated and conducted emissions, climatic stress, and vibration in NABL chambers operated by TÜV Rheinland.
              </p>
            </div>

            <div className="bg-white border border-[#DCE3EC] rounded-lg shadow-xs p-6">
              <span className="font-mono text-xs text-[#1E3A63] font-bold">STAGE 04</span>
              <h3 className="font-display text-base font-bold text-[#0F1E36] mt-1">Certification Submission</h3>
              <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                Receiving endorsed ISO/IEC 17025 test packages ready for immediate BIS CRS license issuance or CE/FCC filing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
