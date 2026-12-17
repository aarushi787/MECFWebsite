import { useMemo, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Search } from 'lucide-react';
import {
  DEFAULT_FAMILY,
  PRODUCT_FAMILIES,
  REGULATORY_NOTE,
  standardByCode,
  type ProductFamily,
} from '../../data/complianceContent';
import { CapabilityFact, DeliverableFact, FacilityFact } from './StandardFacts';
import {
  BTN_PRIMARY,
  EnquireButton,
  FOCUS_RING,
  NoMappingChip,
  PAGE_GUTTER,
  ReviewMarker,
  SECTION_PAD,
  SectionHead,
} from './ui';

interface ProductPassportProps {
  onEnquire: (note: string) => void;
  onViewInLibrary: (code: string) => void;
}

const firstCode = (family: ProductFamily): string => family.codes[0];

type StepNumber = 1 | 2 | 3;

const STEPS = [
  { n: 1, title: 'Select', detail: 'Product category' },
  { n: 2, title: 'Identify', detail: 'Relevant standards' },
  { n: 3, title: 'Inspect', detail: 'Testing considerations' },
  { n: 4, title: 'Enquire', detail: 'Talk to MECF' },
] as const;

/** The four-stage path through the passport. Done steps are ticked; the current one is amber. */
function Stepper({ current }: { current: StepNumber }) {
  return (
    <ol aria-label="Product Passport steps" className="mt-8 grid grid-cols-4 gap-2 sm:gap-4 lg:mt-10">
      {STEPS.map((s) => {
        const isDone = s.n < current;
        const isCurrent = s.n === current;
        return (
          <li
            key={s.n}
            aria-current={isCurrent ? 'step' : undefined}
            className={`border-t-[3px] pt-3 ${
              isCurrent
                ? 'border-[var(--mecf-amber)]'
                : isDone
                  ? 'border-[var(--mecf-emerald)]'
                  : 'border-[var(--mecf-blueprint-border)]'
            }`}
          >
            <span className="font-mono text-[11px] text-[var(--mecf-emerald-dark)]">
              {isDone ? '✓' : String(s.n).padStart(2, '0')}
            </span>
            <span className="mt-0.5 block font-display text-[15px] font-extrabold leading-tight text-[var(--mecf-ink)] sm:text-lg">
              {s.title}
            </span>
            <span className="mt-0.5 hidden text-[13px] text-[var(--mecf-muted)] sm:block">{s.detail}</span>
          </li>
        );
      })}
    </ol>
  );
}

function matchesQuery(family: ProductFamily, query: string): boolean {
  if (!query) return true;
  const text = [family.name, ...family.codes.map((c) => `${c} ${standardByCode(c)?.scope ?? ''}`)].join(' ');
  return text.toLowerCase().includes(query);
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-[var(--mecf-blueprint-border)] py-3.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-[150px_minmax(0,1fr)]">
      <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-wide text-[var(--mecf-emerald-dark)]">{label}</dt>
      <dd className="text-[15px] leading-relaxed text-[var(--mecf-ink)]">{children}</dd>
    </div>
  );
}

interface PassportProps {
  family: ProductFamily;
  code: string;
  onEnquire: (note: string) => void;
  onViewInLibrary: (code: string) => void;
}

function Passport({ family, code, onEnquire, onViewInLibrary }: PassportProps) {
  const standard = standardByCode(code);
  if (!standard) return null;
  return (
    <article
      className="relative border border-[var(--mecf-blueprint-border)] bg-white shadow-[0_24px_60px_-28px_rgba(11,22,44,0.45)]"
      aria-label={`Product passport: ${standard.code}`}
    >
      <div className="flex items-center justify-between bg-[var(--mecf-ink)] px-4 py-3.5 text-white sm:px-6">
        <span className="font-mono text-xs tracking-widest">PRODUCT PASSPORT</span>
        <span className="font-mono text-[11px] text-[var(--mecf-amber)]">Engineering reference</span>
      </div>
      <div className="px-4 pb-6 pt-7 sm:px-7">
        <p className="font-mono text-xs text-[var(--mecf-emerald-dark)]">{family.name}</p>
        <h3 className="mt-2 break-words font-display text-2xl font-extrabold leading-tight tracking-tight text-[var(--mecf-ink)] sm:text-3xl">
          {standard.code}
        </h3>
        <span
          aria-hidden="true"
          className="absolute right-4 top-[150px] rotate-6 border-2 border-[var(--mecf-amber)] px-2 py-1 font-mono text-[11px] text-[var(--mecf-amber)] opacity-80 sm:top-[68px]"
        >
          FOR REFERENCE
        </span>
        <dl className="mt-5">
          <Field label="Product category">{family.name}</Field>
          <Field label="Reference">
            <span className="font-mono text-sm">{standard.code}</span>
          </Field>
          <Field label="Regulatory context">
            {standard.category} · {standard.scope}
          </Field>
          <Field label="Test requirement">{standard.description}</Field>
          <Field label="MECF capability">
            <CapabilityFact code={code} />
          </Field>
          <Field label="Facility">
            <FacilityFact code={code} />
          </Field>
          <Field label="Documentation">
            <DeliverableFact text={standard.deliverables} />
            <span className="mt-1.5 block text-[13px] text-[var(--mecf-muted)]">
              Deliverable as listed in project data; confirm scope at enquiry.
            </span>
          </Field>
          <Field label="Accreditation">
            <ReviewMarker>Scope not verified</ReviewMarker>
            <span className="mt-1.5 block text-[13px] text-[var(--mecf-muted)]">
              Listing a test here is not a statement of NABL scope.
            </span>
          </Field>
        </dl>
        {family.limitedMapping && (
          <p className="mt-3 text-[13px] text-[var(--mecf-muted)]">
            <NoMappingChip /> Component-level mapping is limited to the standard shown.
          </p>
        )}
        <p className="mt-6 border-t border-[var(--mecf-blueprint-border)] pt-5 font-mono text-xs text-[var(--mecf-emerald-dark)]">
          Step 4 · Enquire
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <EnquireButton
            label="Enquire about this standard"
            note={`Testing enquiry for standard: ${standard.code}`}
            onEnquire={onEnquire}
            className={BTN_PRIMARY}
          />
          <button
            type="button"
            onClick={() => onViewInLibrary(code)}
            className={`min-h-[44px] text-sm font-semibold text-[var(--mecf-ink)] underline cursor-pointer ${FOCUS_RING}`}
          >
            View in library
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductPassport({ onEnquire, onViewInLibrary }: ProductPassportProps) {
  const [familyIndex, setFamilyIndex] = useState(DEFAULT_FAMILY);
  const [code, setCode] = useState(() => firstCode(PRODUCT_FAMILIES[DEFAULT_FAMILY]));
  const [query, setQuery] = useState('');
  const [progress, setProgress] = useState<StepNumber>(1);

  const family = PRODUCT_FAMILIES[familyIndex];
  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () => PRODUCT_FAMILIES.map((f, i) => ({ f, i })).filter(({ f }) => matchesQuery(f, term)),
    [term],
  );
  const position = family.codes.indexOf(code);

  const chooseFamily = (index: number) => {
    setFamilyIndex(index);
    setCode(firstCode(PRODUCT_FAMILIES[index]));
    setProgress(2);
  };
  const chooseStandard = (next: string) => {
    setCode(next);
    setProgress(3);
  };
  const step = (delta: number) => {
    const count = family.codes.length;
    chooseStandard(family.codes[(position + delta + count) % count]);
  };
  const reset = () => {
    setQuery('');
    chooseFamily(DEFAULT_FAMILY);
    setProgress(1);
  };

  return (
    <section id="passport" className={`bg-[var(--mecf-blueprint-warm)] ${SECTION_PAD} scroll-mt-[90px]`}>
      <div className={PAGE_GUTTER}>
        <SectionHead
          label="Product Passport"
          title="Start with your product."
          lead="Explore the standards and testing considerations associated with your product category."
        />
        <p className="mt-3.5 max-w-[660px] text-sm text-[var(--mecf-muted)]">
          Families are starting points. Not every product type has a verified standard mapping in project data.
        </p>
        <Stepper current={progress} />

        <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="min-w-0">
            <div className="flex h-[50px] items-center gap-2.5 border border-[var(--mecf-blueprint-border)] bg-white px-3.5">
              <Search className="h-[18px] w-[18px] shrink-0 text-[var(--mecf-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a standard or product family"
                aria-label="Find a standard or product family"
                className="min-w-0 flex-1 bg-transparent text-[15px] text-[var(--mecf-ink)] outline-none"
              />
            </div>

            <p className="mb-3 mt-7 font-mono text-xs text-[var(--mecf-emerald-dark)]">
              Step 1 · Select your product category
            </p>
            {visible.length > 0 ? (
              <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1.5 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible">
                {visible.map(({ f, i }) => {
                  const isSelected = i === familyIndex;
                  return (
                    <li key={f.name} className="shrink-0 lg:shrink">
                      <button
                        type="button"
                        onClick={() => chooseFamily(i)}
                        aria-pressed={isSelected}
                        className={`flex min-h-[54px] w-[220px] items-center gap-3.5 border px-3.5 text-left transition-colors cursor-pointer lg:w-full ${FOCUS_RING} ${
                          isSelected
                            ? 'border-[var(--mecf-amber)] bg-white shadow-[inset_4px_0_0_var(--mecf-amber)]'
                            : 'border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)] hover:border-[var(--mecf-emerald)]'
                        }`}
                      >
                        <span className="font-mono text-[11px] text-[var(--mecf-emerald-dark)]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 font-display text-[15px] font-bold leading-tight text-[var(--mecf-ink)]">
                          {f.name}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--mecf-muted)]">{f.codes.length}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p
                className="border border-[var(--mecf-blueprint-border)] bg-white p-4 text-sm text-[var(--mecf-muted)]"
                role="status"
              >
                No product family matches &ldquo;{query}&rdquo;. Clear the search or ask the MECF team.
              </p>
            )}

            <p className="mb-3 mt-7 font-mono text-xs text-[var(--mecf-emerald-dark)]">
              Step 2 · Identify relevant standards
            </p>
            <ul className="flex flex-col gap-2">
              {family.codes.map((c) => {
                const isSelected = c === code;
                return (
                  <li key={c}>
                    <button
                      type="button"
                      onClick={() => chooseStandard(c)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[44px] w-full flex-col gap-0.5 border px-3.5 py-3 text-left transition-colors cursor-pointer ${FOCUS_RING} ${
                        isSelected
                          ? 'border-[var(--mecf-ink)] bg-[var(--mecf-ink)] text-white'
                          : 'border-[var(--mecf-blueprint-border)] bg-white text-[var(--mecf-ink)] hover:border-[var(--mecf-emerald)]'
                      }`}
                    >
                      <span className="font-mono text-[13px] font-medium">{c}</span>
                      <span className="text-[13px] opacity-80">{standardByCode(c)?.scope}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {family.codes.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    className={`inline-flex min-h-[44px] items-center gap-2 border border-[var(--mecf-ink)] bg-white px-3.5 text-sm font-semibold text-[var(--mecf-ink)] cursor-pointer ${FOCUS_RING}`}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className={`inline-flex min-h-[44px] items-center gap-2 border border-[var(--mecf-ink)] bg-white px-3.5 text-sm font-semibold text-[var(--mecf-ink)] cursor-pointer ${FOCUS_RING}`}
                  >
                    Next <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-xs text-[var(--mecf-muted)]">
                    {position + 1} / {family.codes.length}
                  </span>
                </>
              ) : (
                <span className="font-mono text-xs text-[var(--mecf-muted)]">
                  Only one standard mapped for this family
                </span>
              )}
              <button
                type="button"
                onClick={reset}
                className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[var(--mecf-ink)] underline cursor-pointer ${FOCUS_RING}`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset selection
              </button>
            </div>
          </div>

          <div className="min-w-0" aria-live="polite">
            <p className="mb-3 font-mono text-xs text-[var(--mecf-emerald-dark)]">
              Step 3 · Inspect testing considerations
            </p>
            <Passport family={family} code={code} onEnquire={onEnquire} onViewInLibrary={onViewInLibrary} />
            <p className="mt-4 border-l-2 border-[var(--mecf-amber)] pl-3.5 text-[13px] leading-relaxed text-[var(--mecf-muted)]">
              {REGULATORY_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
