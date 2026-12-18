import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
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
} from '../../data/complianceContent';
import { LAB_DOSSIERS, type LabDossier } from '../../data/labDossiers';
import { DURATION, EASE, LAYOUT } from '../../motion/tokens';
import { jumpWhenReady } from '../../engine/scroll';

interface StandardsExplorerProps {
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

const AMBER_TINT = 'rgba(216,138,69,0.10)';
const MUTED = 'text-[var(--lab-body)]';
const MONO_LABEL = `font-mono text-[11px] uppercase tracking-[0.14em] ${MUTED}`;
const ROW_COLUMNS = 'lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,1.1fr)]';
const ALL = 'All';

/** The lab named by ?lab= in the hash (#compliance?lab=design), or undefined. */
function readLabFromHash(): string {
  return new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('lab') ?? '';
}

function subscribeToHash(notify: () => void): () => void {
  window.addEventListener('hashchange', notify);
  return () => window.removeEventListener('hashchange', notify);
}

function useLabFilter(): LabDossier | undefined {
  const slug = useSyncExternalStore(subscribeToHash, readLabFromHash, () => '');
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
  const mapped = labFor(code) !== undefined;
  if (mapped) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lab-success-tint)] px-2.5 py-1 text-[12px] font-semibold leading-tight text-[var(--lab-success)]">
        <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[var(--lab-success)]" />
        Lab mapped
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 text-[12px] leading-tight ${MUTED}`}>
      <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full border border-[#94A3B8]" />
      Scope confirmed on request
    </span>
  );
}

function FacilityCard({ code, onNavigate }: { code: string; onNavigate: (id: string) => void }) {
  const lab = labFor(code);
  if (!lab) {
    return (
      <div className="rounded-lg border border-[var(--lab-border)] bg-[var(--lab-muted-surface)] p-4">
        <p className="text-sm text-[var(--lab-body)]">Lab mapping available upon enquiry.</p>
      </div>
    );
  }
  const stage = LAB_STAGES[lab.n as keyof typeof LAB_STAGES];
  return (
    <div className="rounded-lg border border-[var(--lab-border)] bg-[var(--lab-muted-surface)] p-4">
      <p className="font-display text-base font-bold text-[var(--lab-ink)]">{lab.lab}</p>
      <p className={`mt-1 text-[13px] ${MUTED}`}>
        {lab.floor} Â· {stage?.operator ?? lab.operator}
      </p>
      <button
        type="button"
        onClick={() => {
          onNavigate('services');
          jumpWhenReady(lab.sectionId);
        }}
        className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--lab-amber-text)] hover:brightness-110"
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
  return (
    <div className="rounded-xl border border-[var(--lab-border)] bg-white shadow-[var(--lab-shadow)] p-6">
      <p className="break-words font-mono text-sm text-[var(--lab-amber-text)]">{standard.code}</p>
      <h2 className="mt-2 font-display text-xl font-extrabold leading-tight lg:text-2xl tracking-tight text-[var(--lab-ink)]">{standard.scope}</h2>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <span className="rounded-full border border-[#CBD5E1] bg-[var(--lab-muted-surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-[var(--lab-ink)]">
          {standard.category}
        </span>
        <StatusBadge code={standard.code} />
      </div>

      <h3 className={`mt-6 border-t border-[var(--lab-border)] pt-5 ${MONO_LABEL}`}>Scope &amp; applicability</h3>
      <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--lab-body)]">{standard.description}</p>
      {(families.length > 0 || industries.length > 0) && (
        <p className={`mt-2.5 text-[13px] leading-relaxed ${MUTED}`}>
          {families.length > 0 && <span className="block">Products: {families.join(', ')}</span>}
          {industries.length > 0 && <span className="block">Industries: {industries.join(', ')}</span>}
        </p>
      )}
      <p className={`mt-2.5 text-[12px] ${MUTED}`}>Applicability depends on product, intended use and market.</p>

      <h3 className={`mt-6 border-t border-[var(--lab-border)] pt-5 ${MONO_LABEL}`}>Testing capabilities</h3>
      {stage ? (
        <ul className="mt-3 flex list-none flex-col gap-2 p-0">
          {stage.capabilities.map((c) => (
            <li key={c} className="flex gap-2.5 text-[13px] leading-snug text-[var(--lab-body)]">
              <span aria-hidden="true" className="mt-[7px] h-1 w-1 flex-none rounded-full bg-[var(--mecf-amber)]" />
              <span className="min-w-0">{c}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`mt-2.5 text-[13px] ${MUTED}`}>No facility capability is documented for this standard. Scope confirmed on request.</p>
      )}

      <h3 className={`mt-6 border-t border-[var(--lab-border)] pt-5 ${MONO_LABEL}`}>Mapped testing facility</h3>
      <div className="mt-3">
        <FacilityCard code={standard.code} onNavigate={onNavigate} />
      </div>

      <button
        type="button"
        onClick={() => onEnquire(`Testing enquiry for standard: ${standard.code}`)}
        className="mt-6 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110"
      >
        Enquire for this standard <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}

interface RowProps {
  standard: ComplianceStandard;
  isActive: boolean;
  onSelect: () => void;
}

function StandardRow({ standard, isActive, onSelect }: RowProps) {
  const lab = labFor(standard.code);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      style={isActive ? { backgroundColor: AMBER_TINT } : undefined}
      className={`relative grid w-full cursor-pointer gap-2 px-5 py-4 text-left transition-colors hover:bg-[var(--lab-muted-surface)] lg:items-center lg:gap-4 ${ROW_COLUMNS}`}
    >
      {isActive && (
        <motion.span
          layoutId="row-bar"
          transition={{ duration: DURATION.base, ease: EASE }}
          className="absolute inset-y-0 left-0 w-[3px] bg-[var(--mecf-amber)]"
        />
      )}
      <span className="min-w-0">
        <span className="block break-words font-mono text-[13px] font-medium text-[var(--lab-ink)]">{standard.code}</span>
        <span className={`mt-1 block text-[13px] leading-snug ${MUTED}`}>{standard.scope}</span>
      </span>
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1.5 lg:contents">
        <span className="min-w-0 text-[13px] text-[var(--lab-body)]">{standard.category}</span>
        <span className="min-w-0 text-[13px] text-[var(--lab-body)]">{lab ? lab.lab : 'Lab mapping on enquiry'}</span>
        <StatusBadge code={standard.code} />
      </span>
    </button>
  );
}

/** Dark master-detail view of every standard in the compliance data. */
export function StandardsExplorer({ onNavigate, onEnquire }: StandardsExplorerProps) {
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState(ALL);
  const [selected, setSelected] = useState(STANDARDS[0].code);
  const [openOnMobile, setOpenOnMobile] = useState<string | null>(null);
  const lab = useLabFilter();
  const labSlug = lab?.slug;

  // Standards in scope: all of them, or only those the compliance data maps to the chosen lab.
  const scoped = useMemo(
    () => (lab ? STANDARDS.filter((s) => labFor(s.code)?.n === lab.n) : STANDARDS),
    [lab],
  );
  const sectors = useMemo(() => CATEGORIES.filter((c) => scoped.some((s) => s.category === c)), [scoped]);
  const activeSector = sector === ALL || sectors.includes(sector) ? sector : ALL;

  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () => scoped.filter((s) => (activeSector === ALL || s.category === activeSector) && matches(s, term)),
    [scoped, activeSector, term],
  );
  const active = visible.find((s) => s.code === selected) ?? visible[0];
  const countFor = (name: string): number =>
    name === ALL ? scoped.length : scoped.filter((s) => s.category === name).length;

  // Choosing a lab selects its first mapped standard.
  useEffect(() => {
    if (labSlug && scoped[0]) setSelected(scoped[0].code);
    setOpenOnMobile(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labSlug]);

  const clearLab = () => {
    window.location.hash = 'compliance';
  };
  const reset = () => {
    setQuery('');
    setSector(ALL);
    clearLab();
  };
  const select = (code: string) => {
    setSelected(code);
    setOpenOnMobile((prev) => (prev === code ? null : code));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="lab-canvas">
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-10 sm:px-10 lg:pt-16">
          {lab && (
            <button
              type="button"
              onClick={() => {
                onNavigate('services');
                jumpWhenReady(lab.sectionId);
              }}
              className="mb-5 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--lab-amber-text)] hover:brightness-110"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to {lab.lab}
            </button>
          )}
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--lab-amber-text)]">Compliance &amp; standards</p>
          <h1 className="mt-3 max-w-[820px] font-display text-[34px] font-extrabold leading-[1.05] tracking-tighter text-[var(--lab-ink)] md:text-5xl">
            Find the right standard for your hardware.
          </h1>
          <p className="mt-4 max-w-[640px] text-base leading-relaxed text-[var(--lab-body)]">
            {lab
              ? `${scoped.length} ${scoped.length === 1 ? 'standard is' : 'standards are'} mapped to the ${lab.lab} in MECF's compliance data.`
              : `${STANDARDS.length} standards across ${CATEGORIES.length} sectors. Select one to see its scope and the MECF lab it maps to.`}
          </p>

          {lab && (
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--mecf-amber)] py-1.5 pl-4 pr-1.5 font-mono text-[12px] font-semibold uppercase tracking-wide text-[var(--mecf-ink)]">
                Lab {lab.n} · {lab.lab}
                <button
                  type="button"
                  onClick={clearLab}
                  aria-label={`Remove ${lab.lab} filter`}
                  className="ml-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-black/10"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </span>
              <button
                type="button"
                onClick={clearLab}
                className="cursor-pointer text-sm font-semibold text-[var(--lab-ink)] underline-offset-4 hover:underline"
              >
                Show all {LAB_DOSSIERS.length} labs
              </button>
            </div>
          )}

          <label className="mt-7 flex h-[52px] items-center gap-3 rounded-lg border border-[#CBD5E1] bg-white shadow-[var(--lab-shadow)] px-4 focus-within:border-[var(--mecf-amber)]">
            <Search aria-hidden="true" className="h-[18px] w-[18px] flex-none text-[var(--lab-body)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by standard code, title or sector"
              aria-label="Search standards"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--lab-ink)] outline-none placeholder:text-[#64748B]"
            />
          </label>

          <div role="group" aria-label="Filter by sector" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {[ALL, ...sectors].map((name) => {
              const on = activeSector === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSector(name)}
                  aria-pressed={on}
                  className={`relative flex-none cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                    on ? 'border-transparent text-[var(--mecf-ink)]' : 'border-[#CBD5E1] text-[var(--lab-ink)] hover:bg-[var(--lab-muted-surface)]'
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="sector-pill"
                      transition={{ duration: DURATION.base, ease: EASE }}
                      className="absolute inset-0 rounded-full bg-[var(--mecf-amber)]"
                    />
                  )}
                  <span className="relative">
                    {name} <span className="font-mono text-[11px] opacity-80">{countFor(name)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-12 sm:px-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="min-w-0 self-start overflow-hidden rounded-xl border border-[var(--lab-border)] bg-white shadow-[var(--lab-shadow)]">
            <div className={`hidden gap-4 border-b border-[var(--lab-border)] px-5 py-3 lg:grid ${ROW_COLUMNS} ${MONO_LABEL}`}>
              <span>Code &amp; title</span>
              <span>Sector</span>
              <span>Mapped lab</span>
              <span>Status</span>
            </div>
            {visible.length === 0 ? (
              <div className="px-5 py-14 text-center">
                <p className="font-display text-lg font-bold text-[var(--lab-ink)]">
                  {lab && scoped.length === 0 ? `No listed standard is mapped to the ${lab.lab}.` : 'No standards match your search.'}
                </p>
                <p className={`mt-1.5 text-sm ${MUTED}`}>
                  {lab && scoped.length === 0
                    ? 'Scope is confirmed on request from the MECF lab desk.'
                    : 'Try a different code, title or sector.'}
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-[4px] border border-[#CBD5E1] px-5 text-sm font-semibold text-[var(--lab-ink)] hover:bg-[var(--lab-muted-surface)]"
                >
                  {lab && scoped.length === 0 ? `Show all ${LAB_DOSSIERS.length} labs` : 'Reset filters'}
                </button>
              </div>
            ) : (
              <ul className="m-0 list-none p-0">
                <AnimatePresence initial={false}>
                  {visible.map((s) => (
                    <motion.li
                      key={s.code}
                      layout="position"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={LAYOUT}
                      className="border-b border-[var(--lab-border)] last:border-b-0"
                    >
                      <StandardRow standard={s} isActive={active?.code === s.code} onSelect={() => select(s.code)} />
                      <AnimatePresence initial={false}>
                        {openOnMobile === s.code && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: DURATION.base, ease: EASE }}
                            className="overflow-hidden lg:hidden"
                          >
                            <div className="px-3 pb-4">
                              <DetailPanel standard={s} onNavigate={onNavigate} onEnquire={onEnquire} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>

          <aside className="hidden lg:block" aria-label="Selected standard">
            <div className="sticky top-24 self-start">
              <AnimatePresence mode="wait">
                {active && (
                  <motion.div
                    key={active.code}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: DURATION.fast, ease: EASE }}
                  >
                    <DetailPanel standard={active} onNavigate={onNavigate} onEnquire={onEnquire} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>

        <div className="border-t border-[var(--lab-border)]">
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-10">
            <p className={`max-w-[820px] text-[13px] leading-relaxed ${MUTED}`}>
              The latest NABL scope is available from the MECF lab desk.{' '}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--lab-amber-text)] hover:brightness-110"
              >
                Contact the lab desk <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </p>
            <p className={`mt-3 max-w-[820px] text-[12px] leading-relaxed ${MUTED}`}>{REGULATORY_DISCLAIMER}</p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
