import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, RotateCcw, Search } from 'lucide-react';
import {
  CATEGORIES,
  STAGE_OF,
  STANDARDS,
  LAB_STAGES,
  applicabilityOf,
  standardAnchor,
} from '../../data/complianceContent';
import type { ComplianceStandard } from '../../data/konkData';
import { CapabilityFact, DeliverableFact, FacilityFact } from './StandardFacts';
import { LAYOUT } from '../../motion/tokens';
import { BTN_PRIMARY, EnquireButton, FOCUS_RING, PAGE_GUTTER, SECTION_PAD, SectionHead } from './ui';

interface StandardsLibraryProps {
  openCode: string | null;
  onOpenChange: (code: string | null) => void;
  onEnquire: (note: string) => void;
}

const ROW_GRID = 'lg:grid lg:grid-cols-[2.3fr_1.5fr_2fr_1.7fr_2.2fr_32px] lg:items-center lg:gap-5';

function matches(standard: ComplianceStandard, term: string): boolean {
  if (!term) return true;
  const text = `${standard.code} ${standard.category} ${standard.scope} ${standard.description} ${standard.deliverables}`;
  return text.toLowerCase().includes(term);
}

/** Product families and industries linked to a standard, or an explicit "no verified link" line. */
function Applicability({ code }: { code: string }) {
  const { families, industries } = applicabilityOf(code);
  if (families.length === 0 && industries.length === 0) {
    return <span className="text-[var(--mecf-muted)]">No product family or industry linked.</span>;
  }
  return (
    <>
      {families.length > 0 && (
        <span className="block">
          <span className="text-[var(--mecf-muted)]">Products: </span>
          {families.join(', ')}
        </span>
      )}
      {industries.length > 0 && (
        <span className="mt-1.5 block">
          <span className="text-[var(--mecf-muted)]">Industries: </span>
          {industries.join(', ')}
        </span>
      )}
      <span className="mt-1.5 block text-[13px] text-[var(--mecf-muted)]">
        Applicability depends on product, intended use and market.
      </span>
    </>
  );
}

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wide text-[var(--mecf-emerald-dark)]">{label}</p>
      <div className="text-sm leading-relaxed text-[var(--mecf-ink)]">{children}</div>
    </div>
  );
}

interface RowProps {
  standard: ComplianceStandard;
  isOpen: boolean;
  onToggle: () => void;
  onEnquire: (note: string) => void;
}

function StandardRow({ standard, isOpen, onToggle, onEnquire }: RowProps) {
  const stageId = STAGE_OF[standard.code];
  const anchor = standardAnchor(standard.code);
  const panelId = `${anchor}-panel`;
  return (
    <motion.li
      id={anchor}
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={LAYOUT}
      className="scroll-mt-[110px] border-b border-[var(--mecf-blueprint-border)]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={`flex w-full flex-wrap items-center gap-x-3 gap-y-2 py-5 text-left transition-colors hover:bg-[var(--mecf-emerald)]/5 cursor-pointer ${ROW_GRID} ${FOCUS_RING}`}
      >
        <span className="min-w-0 flex-1 break-words font-mono text-[15px] font-medium text-[var(--mecf-ink)] lg:text-sm">
          {standard.code}
        </span>
        <span className="order-2 flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--mecf-blueprint-border)] lg:order-none lg:col-start-6 lg:row-start-1">
          {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
        </span>
        <span className="order-3 basis-full text-[13px] font-semibold text-[var(--mecf-emerald-dark)] lg:order-none lg:basis-auto lg:text-sm">
          {standard.category}
        </span>
        <span className="order-4 basis-full text-sm text-[var(--mecf-muted)] lg:order-none lg:basis-auto">
          {standard.scope}
        </span>
        <span className="hidden text-[13px] text-[var(--mecf-ink)] lg:block">
          {stageId ? (
            `Stage ${stageId} · ${LAB_STAGES[stageId].title}`
          ) : (
            <span className="text-slate-400">Scope confirmed on request</span>
          )}
        </span>
        <span className="line-clamp-2 hidden text-[13px] text-[var(--mecf-muted)] lg:block">
          {standard.deliverables}
        </span>
      </button>
      <div id={panelId} hidden={!isOpen} className="pb-8 pt-1">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Detail label="Standard and reference">
            <span className="font-mono">{standard.code}</span>
            <br />
            {standard.category}
          </Detail>
          <Detail label="Short explanation">{standard.description}</Detail>
          <Detail label="Testing scope">{standard.scope}</Detail>
          <Detail label="Applies to">
            <Applicability code={standard.code} />
          </Detail>
          <Detail label="MECF capability">
            <CapabilityFact code={standard.code} />
          </Detail>
          <Detail label="Relevant facility">
            <FacilityFact code={standard.code} />
          </Detail>
          <Detail label="Report / documentation">
            <DeliverableFact text={standard.deliverables} />
          </Detail>
        </div>
        <div className="mt-6">
          <EnquireButton
            label="Enquire about this standard"
            note={`Testing enquiry for standard: ${standard.code}`}
            onEnquire={onEnquire}
            className={BTN_PRIMARY}
          />
        </div>
      </div>
    </motion.li>
  );
}

export function StandardsLibrary({ openCode, onOpenChange, onEnquire }: StandardsLibraryProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () => STANDARDS.filter((s) => (category === 'All' || s.category === category) && matches(s, term)),
    [category, term],
  );
  const hasFilters = query !== '' || category !== 'All';
  const reset = () => {
    setQuery('');
    setCategory('All');
  };
  const countFor = (cat: string) =>
    cat === 'All' ? STANDARDS.length : STANDARDS.filter((s) => s.category === cat).length;

  // A deep link (passport -> library) may target a row hidden by the active filters: clear them once, when the
  // requested row changes. Deliberately not keyed on `visible`, so typing never wipes the user's own search.
  useEffect(() => {
    if (openCode === null) return;
    if (!visible.some((s) => s.code === openCode)) {
      setQuery('');
      setCategory('All');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openCode]);

  return (
    <section id="library" className={`bg-white ${SECTION_PAD} scroll-mt-[90px]`}>
      <div className={PAGE_GUTTER}>
        <SectionHead
          label="Standards library"
          title="Explore the standards landscape."
          lead={`${STANDARDS.length} standards across ${CATEGORIES.length} categories, listed by MECF. Search, filter and expand any entry.`}
        />

        <div className="mt-10 lg:mt-12">
          <div className="flex h-[54px] items-center gap-2.5 border border-[var(--mecf-ink)] bg-white px-4">
            <Search className="h-[18px] w-[18px] shrink-0 text-[var(--mecf-muted)]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by standard number, name, directive, industry or test"
              aria-label="Search standards"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--mecf-ink)] outline-none"
            />
          </div>

          {/* Phones: one compact category menu instead of nine chips */}
          <label className="mt-4 block sm:hidden">
            <span className="sr-only">Filter standards by category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`h-12 w-full border border-[var(--mecf-blueprint-border)] bg-white px-3.5 text-[15px] font-semibold text-[var(--mecf-ink)] ${FOCUS_RING}`}
            >
              {['All', ...CATEGORIES].map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All categories' : cat} ({countFor(cat)})
                </option>
              ))}
            </select>
          </label>

          <div
            role="group"
            aria-label="Filter standards by category"
            className="mt-4 hidden gap-2 sm:flex sm:flex-wrap"
          >
            {['All', ...CATEGORIES].map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={isActive}
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap border px-3.5 text-sm font-semibold transition-colors cursor-pointer ${FOCUS_RING} ${
                    isActive
                      ? 'border-[var(--mecf-ink)] text-white'
                      : 'border-[var(--mecf-blueprint-border)] bg-white text-[var(--mecf-ink)] hover:border-[var(--mecf-ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="standards-filter-pill"
                      transition={LAYOUT}
                      className="absolute inset-0 bg-[var(--mecf-ink)]"
                    />
                  )}
                  <span className="relative">{cat}</span>
                  <span className="relative font-mono text-[11px] opacity-70">{countFor(cat)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="font-mono text-xs text-[var(--mecf-muted)]" role="status">
              Showing {visible.length} of {STANDARDS.length} standards{category !== 'All' ? ` · ${category}` : ''}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={reset}
                className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--mecf-ink)] underline cursor-pointer ${FOCUS_RING}`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset filters
              </button>
            )}
          </div>

          <div
            className={`mt-3.5 hidden gap-5 border-y border-b-[var(--mecf-blueprint-border)] border-t-[var(--mecf-ink)] py-3.5 font-mono text-[11px] uppercase tracking-wide text-[var(--mecf-muted)] ${
              visible.length > 0 ? 'lg:grid lg:grid-cols-[2.3fr_1.5fr_2fr_1.7fr_2.2fr_32px]' : ''
            }`}
          >
            <span>Standard</span>
            <span>Industry</span>
            <span>Scope</span>
            <span>Facility</span>
            <span>Deliverable</span>
            <span />
          </div>

          {visible.length > 0 ? (
            <ul>
              <AnimatePresence initial={false}>
                {visible.map((s) => (
                  <StandardRow
                    key={s.code}
                    standard={s}
                    isOpen={openCode === s.code}
                    onToggle={() => onOpenChange(openCode === s.code ? null : s.code)}
                    onEnquire={onEnquire}
                  />
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <div className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] px-6 py-12 text-center">
              <p className="font-display text-xl font-extrabold text-[var(--mecf-ink)]">
                No standards match &ldquo;{query || category}&rdquo;.
              </p>
              <p className="mx-auto mt-2.5 max-w-md text-[15px] text-[var(--mecf-muted)]">
                The library lists {STANDARDS.length} standards listed by MECF. A standard that is not
                listed may still be testable; ask the team.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={reset}
                  className={`min-h-[48px] border border-[var(--mecf-ink)] px-5 text-sm font-semibold text-[var(--mecf-ink)] cursor-pointer ${FOCUS_RING}`}
                >
                  Reset filters
                </button>
                <EnquireButton
                  label="Ask about it"
                  note={`Standards enquiry: ${query || category}`}
                  onEnquire={onEnquire}
                  className={BTN_PRIMARY}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
