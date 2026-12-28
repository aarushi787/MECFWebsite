import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { ComplianceStandard } from '../../data/konkData';
import {
  CATEGORIES,
  LAB_STAGES,
  REGULATORY_DISCLAIMER,
  STAGE_OF,
  STANDARDS,
  applicabilityOf,
  standardBySlug,
  standardSlug,
} from '../../data/complianceContent';
import { LAB_DOSSIERS, type LabDossier } from '../../data/labDossiers';
import { EASE, FADE, LAYOUT } from '../../motion/tokens';
import { jumpWhenReady } from '../../engine/scroll';
import { navigate, useAppLocation } from '../../router';
import { PAGE_H1_CLASS, SectionEyebrow } from '../SectionEyebrow';
import { CircuitTraceDecor } from '../CircuitTraceDecor';
import { useReveal } from '../../engine/reveal';
import { Pagination } from './Pagination';

interface StandardsExplorerProps {
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

const MUTED = 'text-[var(--ink-muted)]';
const MONO_LABEL = `font-mono text-xs font-medium tracking-[0.1em] ${MUTED}`;
const ALL = 'All';
const PAGE_SIZE = 10;
const TEXT_LINK = 'cursor-pointer text-sm font-medium text-[var(--accent-copper-ink)] underline-offset-4 hover:underline';

/** The lab named by ?lab= in the URL (/standards?lab=design), or undefined. */
function useLabFilter(): LabDossier | undefined {
  const { search } = useAppLocation();
  const slug = search.get('lab') ?? '';
  return LAB_DOSSIERS.find((d) => d.slug === slug);
}

/** The lab dossier card that covers a standard, or undefined when no facility mapping is documented. */
function labFor(code: string): LabDossier | undefined {
  const stageId = STAGE_OF[code];
  return stageId ? LAB_DOSSIERS.find((d) => d.n === stageId) : undefined;
}

function matches(standard: ComplianceStandard, term: string): boolean {
  if (!term) return true;
  return `${standard.code} ${standard.scope} ${standard.category}`.toLowerCase().includes(term);
}

function StatusBadge({ code }: { code: string }) {
  if (labFor(code) !== undefined) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium leading-tight text-[var(--ink-primary)]">
        <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent-copper)]" />
        Lab mapped
      </span>
    );
  }
  return <span className={`text-[13px] leading-tight ${MUTED}`}>Scope confirmed on request</span>;
}

function FacilityBlock({ code, onNavigate }: { code: string; onNavigate: (id: string) => void }) {
  const lab = labFor(code);
  if (!lab) {
    return <p className={`mt-3 text-sm ${MUTED}`}>Lab mapping available upon enquiry.</p>;
  }
  const stage = LAB_STAGES[lab.n as keyof typeof LAB_STAGES];
  return (
    <div className="mt-3">
      <p className="text-base font-semibold text-[var(--ink-primary)]">{lab.lab}</p>
      <p className={`mt-1 text-[13px] ${MUTED}`}>
        {lab.floor} · {stage?.operator ?? lab.operator}
      </p>
      <button
        type="button"
        onClick={() => {
          onNavigate('services');
          jumpWhenReady(lab.sectionId);
        }}
        className={`mt-3 inline-flex items-center gap-2 ${TEXT_LINK}`}
      >
        View lab specs <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}

interface DetailPanelProps extends StandardsExplorerProps {
  standard: ComplianceStandard;
}

function DetailPanel({ standard, onNavigate, onEnquire }: DetailPanelProps) {
  const { families, industries } = applicabilityOf(standard.code);
  const stage = STAGE_OF[standard.code] ? LAB_STAGES[STAGE_OF[standard.code]] : undefined;
  const sectionHeading = `mt-6 border-t border-[var(--border-hairline)] pt-5 ${MONO_LABEL}`;
  return (
    <div className="rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-white p-4 sm:p-6">
      <p className="break-words font-mono text-sm text-[var(--accent-copper-ink)]">{standard.code}</p>
      <h2 className="mt-2 text-xl font-semibold leading-tight tracking-[-0.025em] text-[var(--ink-primary)] lg:text-2xl">{standard.scope}</h2>
      <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className={`font-mono text-xs uppercase tracking-[0.14em] ${MUTED}`}>{standard.category}</span>
        <StatusBadge code={standard.code} />
      </p>

      <h3 className={sectionHeading}>Scope &amp; applicability</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">{standard.description}</p>
      {(families.length > 0 || industries.length > 0) && (
        <p className={`mt-2.5 text-[13px] leading-relaxed ${MUTED}`}>
          {families.length > 0 && <span className="block">Products: {families.join(', ')}</span>}
          {industries.length > 0 && <span className="block">Industries: {industries.join(', ')}</span>}
        </p>
      )}
      <p className={`mt-2.5 text-[12px] ${MUTED}`}>Applicability depends on product, intended use and market.</p>

      <h3 className={sectionHeading}>Testing capabilities</h3>
      {stage ? (
        <ul className="mt-3 flex list-none flex-col gap-2 p-0">
          {stage.capabilities.map((c) => (
            <li key={c} className="flex gap-2.5 text-[13px] leading-snug text-[var(--ink-muted)]">
              <span aria-hidden="true" className="mt-[8px] h-px w-3 flex-none bg-[var(--ink-primary)]" />
              <span className="min-w-0">{c}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`mt-2.5 text-[13px] ${MUTED}`}>No facility capability is documented for this standard. Scope confirmed on request.</p>
      )}

      <h3 className={sectionHeading}>Mapped testing facility</h3>
      <FacilityBlock code={standard.code} onNavigate={onNavigate} />

      <button
        type="button"
        onClick={() => onEnquire(`Enquiry about ${standard.code}: ${standard.scope}.`)}
        className={`mt-6 ${TEXT_LINK}`}
      >
        {labFor(standard.code) ? 'Enquire about this standard' : 'Request scope confirmation'}
      </button>
    </div>
  );
}

interface RowProps {
  standard: ComplianceStandard;
  isActive: boolean;
  isOpen: boolean;
  onSelect: () => void;
  detail: ReactNode;
}

function StandardRow({ standard, isActive, isOpen, onSelect, detail }: RowProps) {
  const lab = labFor(standard.code);
  const cell = 'px-4 py-4 align-top text-[13px] text-[var(--ink-muted)]';
  return (
    <>
      <tr
        onClick={onSelect}
        aria-current={isActive ? 'true' : undefined}
        className={`group cursor-pointer border-b border-[var(--border-hairline)] transition-colors hover:bg-[var(--canvas-inset)] ${isOpen ? 'border-b-transparent' : ''}`}
      >
        <th scope="row" className="relative px-4 py-4 text-left align-top font-normal">
          {isActive && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-copper)]" />}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            aria-pressed={isActive}
            aria-expanded={isOpen}
            className="block w-full cursor-pointer text-left"
          >
            <span className="flex items-center justify-between gap-3 break-words font-mono text-[13px] font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--brand-green)]">
              {standard.code}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 flex-none transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-1 block text-[13px] leading-snug text-[var(--ink-muted)]">{standard.scope}</span>
            <span className="mt-1.5 block text-xs text-[var(--ink-muted)] lg:hidden">{standard.category}</span>
          </button>
        </th>
        <td className={`hidden lg:table-cell ${cell}`}>{standard.category}</td>
        <td className={`hidden lg:table-cell ${cell}`}>{lab ? lab.lab : 'Lab mapping on enquiry'}</td>
      </tr>
      <AnimatePresence initial={false}>
        {isOpen && (
          <tr className="border-b border-[var(--border-hairline)] lg:hidden">
            <td colSpan={3} className="p-0">
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={LAYOUT}
                className="overflow-hidden"
              >
                <div className="px-2 pb-4">{detail}</div>
              </motion.div>
            </td>
          </tr>
        )}
      </AnimatePresence>
    </>
  );
}

interface SectorTabsProps {
  sectors: readonly string[];
  activeSector: string;
  countFor: (name: string) => number;
  onChange: (name: string) => void;
}

function SectorTabs({ sectors, activeSector, countFor, onChange }: SectorTabsProps) {
  return (
    <div
      role="group"
      aria-label="Filter by sector"
      className="-mx-5 mt-6 flex gap-6 overflow-x-auto border-b border-[var(--border-hairline)] px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {[ALL, ...sectors].map((name) => {
        const isOn = activeSector === name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => onChange(name)}
            aria-pressed={isOn}
            className={`relative flex-none cursor-pointer whitespace-nowrap py-3 text-sm font-medium transition-colors ${
              isOn ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <span>
              {name} <span className="font-mono text-xs">{countFor(name)}</span>
            </span>
            {isOn && (
              <motion.span
                layoutId="sector-underline"
                aria-hidden="true"
                transition={LAYOUT}
                className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-copper)]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Master-detail view of every standard in the compliance data. */
export function StandardsExplorer({ onNavigate, onEnquire }: StandardsExplorerProps) {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState(ALL);
  const { slug: urlSlug, search } = useAppLocation();
  const [selected, setSelected] = useState(() => standardBySlug(urlSlug)?.code ?? STANDARDS[0].code);
  const [openOnMobile, setOpenOnMobile] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);
  const lab = useLabFilter();
  const labSlug = lab?.slug;

  // Standards in scope: all of them, or only those the compliance data maps to the chosen lab.
  const scoped = useMemo(
    () => (lab ? STANDARDS.filter((s) => labFor(s.code)?.n === lab.n) : STANDARDS),
    [lab],
  );
  const sectors = useMemo(() => CATEGORIES.filter((c) => scoped.some((s) => s.category === c)), [scoped]);
  const activeSector = sector === ALL || sectors.includes(sector) ? sector : ALL;

  const tableRef = useReveal<HTMLElement>();
  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () => scoped.filter((s) => (activeSector === ALL || s.category === activeSector) && matches(s, term)),
    [scoped, activeSector, term],
  );
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageRows = useMemo(
    () => visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [visible, currentPage],
  );
  const active = pageRows.find((s) => s.code === selected) ?? pageRows[0];
  // Tab counts follow the search term, so each tab says how many rows it would show.
  const countFor = (name: string): number =>
    scoped.filter((s) => (name === ALL || s.category === name) && matches(s, term)).length;

  // Any change to the result set returns to the first page.
  useEffect(() => {
    setPage(1);
  }, [query, sector, labSlug]);

  const changePage = (next: number) => {
    setPage(next);
    setOpenOnMobile(null);
    listRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  // Choosing a lab selects its first mapped standard.
  useEffect(() => {
    if (labSlug && scoped[0]) setSelected(scoped[0].code);
    setOpenOnMobile(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labSlug]);

  // A shared /standards/<slug> link selects that standard.
  useEffect(() => {
    const fromUrl = standardBySlug(urlSlug);
    if (!fromUrl) return;
    setSelected(fromUrl.code);
    const index = scoped.findIndex((s) => s.code === fromUrl.code);
    // Land on the page that holds the linked standard (runs after the reset effect above).
    if (index >= 0) setPage(Math.floor(index / PAGE_SIZE) + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlSlug]);

  const searchString = search.toString();
  const clearLab = () => {
    navigate('compliance');
  };
  const reset = () => {
    setQuery('');
    setSector(ALL);
    clearLab();
  };
  const select = (code: string) => {
    setSelected(code);
    // Keep the address bar shareable: /standards/<slug>, with any lab filter retained.
    navigate(`/standards/${standardSlug(code)}${searchString ? `?${searchString}` : ''}`, { replace: true });
    setOpenOnMobile((prev) => (prev === code ? null : code));
  };
  const isLabEmpty = lab !== undefined && scoped.length === 0;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-[var(--canvas)]">
        <CircuitTraceDecor />
        <div className="page-container relative pb-10 pt-14 md:pt-20 lg:pt-24">
          {lab && (
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                jumpWhenReady(lab.sectionId);
              }}
              className={`mb-6 inline-flex items-center gap-2 ${TEXT_LINK}`}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to {lab.lab}
            </button>
          )}
          <SectionEyebrow>Compliance &amp; standards</SectionEyebrow>
          <h1 className={`mt-4 max-w-[820px] ${PAGE_H1_CLASS}`}>
            Find the right standard for your hardware.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
            {lab
              ? `${scoped.length} ${scoped.length === 1 ? 'standard is' : 'standards are'} mapped to the ${lab.lab} in MECF's compliance data.`
              : `${STANDARDS.length} standards across ${CATEGORIES.length} sectors. Select one to see its scope and the MECF lab it maps to.`}
          </p>

          {lab && (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] py-1 pl-3 pr-1 text-sm text-[var(--ink-primary)]">
                Lab {lab.n} · {lab.lab}
                <button
                  type="button"
                  onClick={clearLab}
                  aria-label={`Remove ${lab.lab} filter`}
                  className="ml-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--canvas-inset)] hover:text-[var(--ink-primary)]"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </span>
              <button type="button" onClick={clearLab} className={TEXT_LINK}>
                Show all {LAB_DOSSIERS.length} labs
              </button>
            </div>
          )}
        </div>
      </section>

      <section ref={tableRef} className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
        <div className="page-container pt-10 lg:pt-14">
          <label className="flex h-16 items-center gap-4 border-b border-[var(--ink-primary)]/30 focus-within:border-[var(--accent-copper)] md:h-20">
            <Search aria-hidden="true" className="h-5 w-5 flex-none text-[var(--ink-muted)] md:h-6 md:w-6" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a standard, e.g. CISPR 25"
              aria-label="Search standards"
              className="min-w-0 flex-1 bg-transparent text-base text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-faint)] sm:text-xl md:text-3xl"
            />
          </label>
          <SectorTabs sectors={sectors} activeSector={activeSector} countFor={countFor} onChange={setSector} />
        </div>

        <div className="page-container grid grid-cols-12 gap-x-6 gap-y-10 pb-16 pt-8 sm:pb-20 lg:items-start lg:gap-x-8 lg:pb-28">
          <div ref={listRef} className="col-span-12 min-w-0 scroll-mt-24 lg:col-span-7">
            <p className={`mb-4 max-w-[60ch] text-[13px] leading-relaxed ${MUTED}`}>
              <span className="font-medium text-[var(--ink-primary)]">Lab mapped</span> means the compliance data links the
              standard to a MECF lab; it is not a statement of accreditation.{' '}
              <span className="font-medium text-[var(--ink-primary)]">Scope confirmed on request</span> means no lab is
              mapped yet, so the lab desk confirms scope. CISPR is the International Special Committee on Radio
              Interference.
            </p>
            {visible.length === 0 ? (
              <div className="border-y border-[var(--border-hairline)] px-2 py-14 text-center">
                <p className="text-lg font-semibold text-[var(--ink-primary)]">
                  {isLabEmpty ? `No listed standard is mapped to the ${lab.lab}.` : 'No standards match your search.'}
                </p>
                <p className={`mt-1.5 text-sm ${MUTED}`}>
                  {isLabEmpty ? 'Scope is confirmed on request from the MECF lab desk.' : 'Try a different code, title or sector.'}
                </p>
                <button type="button" onClick={reset} className={`mt-5 ${TEXT_LINK}`}>
                  {isLabEmpty ? `Show all ${LAB_DOSSIERS.length} labs` : 'Reset filters'}
                </button>
              </div>
            ) : (
              <>
              <table aria-label="Standards" className="w-full border-collapse border-t border-[var(--border-hairline)] text-left">
                <thead className="hidden lg:table-header-group">
                  <tr className="border-b border-[var(--border-hairline)]">
                    <th scope="col" className={`px-4 py-3 text-left font-normal ${MONO_LABEL}`}>Code &amp; title</th>
                    <th scope="col" className={`px-4 py-3 text-left font-normal ${MONO_LABEL}`}>Sector</th>
                    <th scope="col" className={`px-4 py-3 text-left font-normal ${MONO_LABEL}`}>Mapped lab</th>
                  </tr>
                </thead>
                <motion.tbody
                  key={`${activeSector}-${currentPage}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={FADE}
                >
                  {pageRows.map((s) => (
                    <StandardRow
                      key={s.code}
                      standard={s}
                      isActive={active?.code === s.code}
                      isOpen={openOnMobile === s.code}
                      onSelect={() => select(s.code)}
                      detail={<DetailPanel standard={s} onNavigate={onNavigate} onEnquire={onEnquire} />}
                    />
                  ))}
                </motion.tbody>
              </table>
              <Pagination
                page={currentPage}
                pageCount={pageCount}
                total={visible.length}
                pageSize={PAGE_SIZE}
                onChange={changePage}
              />
              </>
            )}
          </div>

          <aside className="hidden min-w-0 lg:col-span-5 lg:block" aria-label="Selected standard">
            <div className="sticky top-24 self-start">
              <AnimatePresence mode="wait">
                {active && (
                  <motion.div
                    key={active.code}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18, ease: EASE }}
                  >
                    <DetailPanel standard={active} onNavigate={onNavigate} onEnquire={onEnquire} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-[var(--border-hairline)] bg-[var(--canvas)]">
        <div className="page-container py-10">
          <p className={`max-w-[820px] text-[13px] leading-relaxed ${MUTED}`}>
            The latest scope under NABL (the National Accreditation Board for Testing and Calibration Laboratories, India&rsquo;s
            laboratory accreditation body) is available from the MECF lab desk.{' '}
            <button type="button" onClick={() => onNavigate('contact')} className={`inline-flex items-center gap-1.5 ${TEXT_LINK}`}>
              Contact the lab desk <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </p>
          <p className={`mt-3 max-w-[820px] text-[12px] leading-relaxed ${MUTED}`}>{REGULATORY_DISCLAIMER}</p>
        </div>
      </section>
    </MotionConfig>
  );
}
