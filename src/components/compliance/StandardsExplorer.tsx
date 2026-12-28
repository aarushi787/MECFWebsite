import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { MotionConfig, motion } from 'framer-motion';
import { ASSETS, type ComplianceStandard } from '../../data/konkData';
import {
  CATEGORIES,
  REGULATORY_DISCLAIMER,
  SHORT_CODE,
  STANDARDS,
  TEST_TYPES,
  standardBySlug,
  standardSlug,
} from '../../data/complianceContent';
import { LAB_DOSSIERS, type LabDossier, labFor } from '../../data/labDossiers';
import { FADE, LAYOUT } from '../../motion/tokens';
import { jumpWhenReady } from '../../engine/scroll';
import { navigate, useAppLocation } from '../../router';
import { EditorialHero } from '../EditorialHero';
import { useReveal } from '../../engine/reveal';
import { TestPathBuilder } from './TestPathBuilder';
import { Pagination } from './Pagination';
import { ScopeBadge, StandardRow } from './StandardRow';
import { EnquiryTray } from './EnquiryTray';

interface StandardsExplorerProps {
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

const MUTED = 'text-[var(--ink-muted)]';
const MONO_LABEL = `font-mono text-xs font-medium tracking-[0.1em] ${MUTED}`;
const ALL = 'All';
const PAGE_SIZE = 9;
const TEXT_LINK = 'cursor-pointer text-sm font-medium text-[var(--accent-copper-ink)] underline-offset-4 hover:underline';

/** The lab named by ?lab= in the URL (/standards?lab=design), or undefined. */
function useLabFilter(): LabDossier | undefined {
  const { search } = useAppLocation();
  const slug = search.get('lab') ?? '';
  return LAB_DOSSIERS.find((d) => d.slug === slug);
}

function matches(standard: ComplianceStandard, term: string): boolean {
  if (!term) return true;
  const types = (TEST_TYPES[standard.code] ?? []).join(' ');
  return `${standard.code} ${standard.scope} ${standard.category} ${types}`.toLowerCase().includes(term);
}

/** "Automotive & EV" -> "automotive-ev", for ?sector=. */
const sectorSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/** Accepts the full slug or its first words, so ?sector=automotive also works. */
const sectorFromParam = (param: string | null): string =>
  CATEGORIES.find((c) => param && (sectorSlug(c) === param || sectorSlug(c).startsWith(`${param}-`))) ?? ALL;

/** /standards, or /standards/<slug> for an open row, with the filters in the query string. */
function urlFor(filters: { q: string; sector: string; lab: string }, code?: string): string {
  const params = new URLSearchParams();
  if (filters.lab) params.set('lab', filters.lab);
  if (filters.sector !== ALL) params.set('sector', sectorSlug(filters.sector));
  if (filters.q) params.set('q', filters.q);
  const query = params.toString();
  return `/standards${code ? `/${standardSlug(code)}` : ''}${query ? `?${query}` : ''}`;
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
      className="-mx-5 mt-6 flex gap-x-6 overflow-x-auto sm:flex-wrap sm:overflow-visible border-b border-[var(--border-hairline)] px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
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

/** Filterable list of every standard in the compliance data. The URL holds the filters and the open row. */
export function StandardsExplorer({ onNavigate, onEnquire }: StandardsExplorerProps) {
  const { slug: urlSlug, search } = useAppLocation();
  const [page, setPage] = useState(1);
  // Ticked standards, kept across pages and filters so one enquiry can cover several.
  const [checked, setChecked] = useState<readonly string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lab = useLabFilter();
  const labSlug = lab?.slug;

  const query = search.get('q') ?? '';
  const sector = sectorFromParam(search.get('sector'));
  const filters = { q: query, sector, lab: labSlug ?? '' };
  const openCode = standardBySlug(urlSlug)?.code;

  // Changing a filter closes the open row; replace keeps the back button useful.
  const setFilters = (next: Partial<typeof filters>) => navigate(urlFor({ ...filters, ...next }), { replace: true });
  const open = (code?: string) => navigate(urlFor(filters, code), { replace: true });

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
  // Tab counts follow the search term, so each tab says how many rows it would show.
  const countFor = (name: string): number =>
    scoped.filter((s) => (name === ALL || s.category === name) && matches(s, term)).length;

  // Any change to the result set returns to the first page.
  useEffect(() => {
    setPage(1);
  }, [query, sector, labSlug]);

  // The open row is always on the page being shown (runs after the reset effect above).
  useEffect(() => {
    const index = visible.findIndex((s) => s.code === openCode);
    if (index >= 0) setPage(Math.floor(index / PAGE_SIZE) + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openCode]);

  // A shared /standards/<slug> link scrolls to its row.
  useEffect(() => {
    if (openCode) jumpWhenReady(`std-row-${standardSlug(openCode)}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "/" focuses the search field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isTyping = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      if (e.key !== '/' || e.metaKey || e.ctrlKey || isTyping) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const changePage = (next: number) => {
    setPage(next);
    listRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const clearLab = () => setFilters({ lab: '' });
  const reset = () => navigate(urlFor({ q: '', sector: ALL, lab: '' }), { replace: true });
  const toggle = (code: string) => {
    setChecked((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));
  };
  /** Opens a standard, dropping the filters if they would hide it. */
  const show = (code: string) => {
    const isListed = visible.some((s) => s.code === code);
    navigate(urlFor(isListed ? filters : { q: '', sector: ALL, lab: '' }, code), { replace: true });
  };
  const neighbour = (index: number) => {
    const s = visible[index];
    return s ? { label: SHORT_CODE[s.code] ?? s.code, onSelect: () => open(s.code) } : undefined;
  };
  const isLabEmpty = lab !== undefined && scoped.length === 0;
  const typed = query.trim();
  const elsewhere = countFor(ALL);

  return (
    <MotionConfig reducedMotion="user">
      <EditorialHero
        eyebrow="Standards Directory · NABL & Global"
        title="Find the right standard for your hardware."
        subtext={
          lab
            ? `${scoped.length} ${scoped.length === 1 ? 'standard is' : 'standards are'} mapped to the ${lab.lab} in MECF's compliance data.`
            : `${STANDARDS.length} standards across ${CATEGORIES.length} sectors. Open one to see its scope and the MECF lab it maps to.`
        }
        image={{ src: ASSETS.complianceBench, alt: 'An oscilloscope and spectrum analyser probing a circuit board on a test bench', positionClass: 'object-[70%_15%]' }}
      >
        <button
          type="button"
          onClick={() => document.getElementById('path-builder')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className={`mt-5 inline-flex min-h-[44px] items-center gap-2 ${TEXT_LINK}`}
        >
          Not sure which standard? Build a test path <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
        {lab && (
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                jumpWhenReady(lab.sectionId);
              }}
              className={`inline-flex items-center gap-2 ${TEXT_LINK}`}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to {lab.lab}
            </button>
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-white py-1 pl-3 pr-1 text-sm text-[var(--ink-primary)]">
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
      </EditorialHero>

      <section ref={tableRef} className="border-t border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
        <div className="page-container pt-10 lg:pt-14">
          <label className="flex h-16 items-center gap-4 border-b border-[var(--ink-primary)]/30 focus-within:border-[var(--accent-copper)] md:h-20">
            <Search aria-hidden="true" className="h-5 w-5 flex-none text-[var(--ink-muted)] md:h-6 md:w-6" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setFilters({ q: e.target.value })}
              onKeyDown={(e) => {
                if (e.key !== 'Escape') return;
                e.preventDefault();
                setFilters({ q: '' });
              }}
              placeholder="Search a standard, e.g. CISPR 25"
              aria-label="Search standards"
              aria-keyshortcuts="/"
              className="min-w-0 flex-1 bg-transparent text-base text-[var(--ink-primary)] outline-none placeholder:text-[var(--ink-faint)] sm:text-xl md:text-3xl"
            />
            <kbd aria-hidden="true" className="hidden rounded-sm border border-[var(--border-hairline)] bg-white px-2 py-1 font-mono text-xs text-[var(--ink-muted)] md:inline">/</kbd>
          </label>
          <SectorTabs sectors={sectors} activeSector={activeSector} countFor={countFor} onChange={(name) => setFilters({ sector: name })} />
        </div>

        <div ref={listRef} className="page-container scroll-mt-24 pb-20 pt-8 lg:pb-28">
          <dl className={`m-0 mb-5 flex flex-col gap-2 text-[13px] leading-relaxed md:flex-row md:flex-wrap md:gap-x-8 ${MUTED}`}>
            <div className="flex items-center gap-2">
              <dt><ScopeBadge status="accredited" /></dt>
              <dd className="m-0">Marked only once confirmed against the NABL scope</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt><ScopeBadge status="mapped" /></dt>
              <dd className="m-0">Linked to a MECF lab; not a statement of accreditation</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt><ScopeBadge status="request" /></dt>
              <dd className="m-0">The lab desk confirms scope</dd>
            </div>
          </dl>

          {visible.length === 0 ? (
            <div className="border-y border-[var(--border-hairline)] bg-white px-4 py-12 text-center">
              <p className="m-0 text-lg font-semibold text-[var(--ink-primary)]">
                {isLabEmpty ? `No listed standard is mapped to the ${lab.lab}.` : 'No standards match your search.'}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {typed && (
                  <button type="button" onClick={() => onEnquire(`Please confirm whether MECF can test to "${typed}".`)} className="btn-primary max-w-full break-all">
                    Ask the lab desk about {typed} <ArrowRight aria-hidden="true" className="h-4 w-4 flex-none" />
                  </button>
                )}
                {elsewhere > 0 && activeSector !== ALL && (
                  <button type="button" onClick={() => setFilters({ sector: ALL })} className={`min-h-[44px] ${TEXT_LINK}`}>
                    {elsewhere} in other sectors
                  </button>
                )}
                <button type="button" onClick={reset} className={`min-h-[44px] ${TEXT_LINK}`}>
                  {isLabEmpty ? `Show all ${LAB_DOSSIERS.length} labs` : 'Reset filters'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <motion.ul
                key={`${activeSector}-${currentPage}`}
                aria-label="Standards"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={FADE}
                className="m-0 list-none border-t border-[var(--border-hairline)] bg-white p-0 px-1 sm:px-3"
              >
                {pageRows.map((s) => {
                  const index = visible.indexOf(s);
                  const isOpen = openCode === s.code;
                  return (
                    <StandardRow
                      key={s.code}
                      standard={s}
                      isOpen={isOpen}
                      isChecked={checked.includes(s.code)}
                      href={urlFor(filters, s.code)}
                      onOpenChange={() => open(isOpen ? undefined : s.code)}
                      onToggle={() => toggle(s.code)}
                      onShow={show}
                      previous={neighbour(index - 1)}
                      next={neighbour(index + 1)}
                    />
                  );
                })}
              </motion.ul>
              <Pagination page={currentPage} pageCount={pageCount} total={visible.length} pageSize={PAGE_SIZE} onChange={changePage} />
            </>
          )}

          <div className="mt-8 flex flex-col items-start gap-3 border-y border-[var(--border-hairline)] py-5 md:flex-row md:items-center md:justify-between">
            <p className="m-0 max-w-[70ch] text-sm leading-relaxed text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--ink-primary)]">Don&rsquo;t see your standard?</span> Send the code or
              test plan. Our lab desk confirms applicability within 24&nbsp;business hours.
            </p>
            <button
              type="button"
              onClick={() => onEnquire(typed ? `Please confirm whether MECF can test to "${typed}".` : 'Please confirm whether MECF can test to this standard or test plan: ')}
              className={`inline-flex min-h-[44px] flex-none items-center gap-2 ${TEXT_LINK}`}
            >
              Ask lab desk <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <EnquiryTray
        codes={checked}
        onClear={() => setChecked([])}
        onEnquire={() => onEnquire(`Enquiry about these standards: ${checked.join(', ')}.`)}
      />

      <TestPathBuilder onEnquire={onEnquire} />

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
