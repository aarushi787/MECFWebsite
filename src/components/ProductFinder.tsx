import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DEFAULT_FAMILY,
  PRODUCT_FAMILIES,
  SHORT_CODE,
  STAGE_OF,
  standardByCode,
  type ProductFamily,
} from '../data/complianceContent';
import { LAB_DOSSIERS } from '../data/labDossiers';
import { jumpWhenReady } from '../engine/scroll';

interface ProductFinderProps {
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

interface FinderRow {
  readonly code: string;
  readonly shortCode: string;
  readonly scope: string;
  readonly labName: string | null;
  readonly labSectionId: string | null;
}

const NO_MAPPING = 'No verified facility mapping';

function rowsFor(family: ProductFamily): readonly FinderRow[] {
  return family.codes.map((code) => {
    const stage = STAGE_OF[code];
    const lab = LAB_DOSSIERS.find((d) => d.n === stage);
    return {
      code,
      shortCode: SHORT_CODE[code] ?? code,
      scope: standardByCode(code)?.scope ?? '',
      labName: lab?.lab ?? null,
      labSectionId: lab?.sectionId ?? null,
    };
  });
}

function enquiryNoteFor(family: ProductFamily, rows: readonly FinderRow[]): string {
  const standards = rows.map((r) => r.shortCode).join(', ');
  return `Enquiry for ${family.name}. Standards of interest: ${standards}.`;
}

/** "What do I need?": pick a product type, see its mapped standards and the MECF lab for each, then book. */
export function ProductFinder({ onNavigate, onEnquire }: ProductFinderProps) {
  const [selected, setSelected] = useState(DEFAULT_FAMILY);
  const family = PRODUCT_FAMILIES[selected];
  const rows = rowsFor(family);

  const openLab = (sectionId: string) => {
    onNavigate('services');
    jumpWhenReady(sectionId);
  };

  return (
    <section
      id="finder"
      aria-label="What do I need? Find the standards and lab for your product"
      className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 className="m-0 max-w-3xl text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
          Start with your product. We&rsquo;ll show the standards and the lab.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)]">
          Choose a product type. Each standard is shown with the MECF lab it maps to in our compliance data.
        </p>

        <div role="group" aria-label="Product type" className="mt-10 flex flex-wrap gap-2">
          {PRODUCT_FAMILIES.map((f, i) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className={`min-h-[44px] cursor-pointer rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)] ${
                i === selected
                  ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--canvas)]'
                  : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink-muted)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>

        <ul aria-live="polite" className="m-0 mt-10 flex list-none flex-col border-y border-[var(--border-hairline)] p-0">
          {rows.map((row, i) => (
            <li
              key={row.code}
              className={`flex flex-col gap-2 py-5 md:flex-row md:items-baseline md:gap-8 ${i > 0 ? 'border-t border-[var(--border-hairline)]' : ''}`}
            >
              <span className="font-mono text-sm font-semibold text-[var(--ink-primary)] md:w-1/4">{row.shortCode}</span>
              <span className="text-sm leading-relaxed text-[var(--ink-muted)] md:flex-1">{row.scope}</span>
              {row.labName && row.labSectionId ? (
                <button
                  type="button"
                  onClick={() => openLab(row.labSectionId!)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center text-left text-sm font-semibold text-[var(--accent-copper-ink)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)] md:w-1/4"
                >
                  {row.labName}
                </button>
              ) : (
                <span className="text-sm text-[var(--ink-faint)] md:w-1/4">{NO_MAPPING}</span>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="button" onClick={() => onEnquire(enquiryNoteFor(family, rows))} className="btn-primary">
            Book a test slot <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('compliance')}
            className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-semibold text-[var(--ink-primary)] underline decoration-[var(--border-hairline)] underline-offset-[6px] hover:decoration-[var(--accent-copper)]"
          >
            Browse all standards &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
