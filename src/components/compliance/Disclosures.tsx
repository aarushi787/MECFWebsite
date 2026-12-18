import { DOCUMENTS, type InstitutionalDocument } from '../../data/complianceContent';
import { FOCUS_RING, PAGE_GUTTER, ReviewMarker, SectionHead, SECTION_PAD } from './ui';

function DocumentThumb() {
  return (
    <div
      aria-hidden="true"
      className="relative h-24 w-[72px] shrink-0 border border-[var(--mecf-blueprint-border)] bg-white px-2 py-2.5 shadow-[3px_3px_0_var(--mecf-blueprint-border)]"
    >
      <div className="mb-2 h-1.5 w-3/5 bg-[var(--mecf-ink)]" />
      {[100, 90, 95, 70, 85].map((w) => (
        <div key={w} className="mb-1.5 h-[3px] bg-[var(--mecf-blueprint-border)]" style={{ width: `${w}%` }} />
      ))}
      <span className="absolute bottom-1.5 right-1.5 font-mono text-[9px] text-[#8A4F16]">PDF</span>
    </div>
  );
}

function Meta({ label, children }: { label: string; children: string }) {
  return (
    <div className="text-sm leading-relaxed text-[var(--mecf-ink)]">
      <p className="mb-1 font-mono text-[11px] text-[var(--mecf-emerald-dark)]">{label}</p>
      {children}
    </div>
  );
}

function DocumentRow({ doc }: { doc: InstitutionalDocument }) {
  return (
    <li className="grid gap-4 border-b border-[var(--mecf-blueprint-border)] py-6 lg:grid-cols-[88px_minmax(0,3fr)_minmax(0,2fr)_minmax(0,2.4fr)_190px] lg:gap-7 lg:py-7">
      <DocumentThumb />
      <div>
        <h3 className="font-display text-lg font-bold leading-snug text-[var(--mecf-ink)]">{doc.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--mecf-muted)]">{doc.description}</p>
      </div>
      <div className="flex flex-col gap-3">
        <Meta label="Issuing organisation">{doc.issuer}</Meta>
        <Meta label="Type">{doc.type}</Meta>
      </div>
      <Meta label="Date or version">{doc.dateOrVersion}</Meta>
      <div className="flex flex-col items-start gap-3">
        {doc.isAvailable ? (
          <a
            href={doc.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] items-center border border-[var(--mecf-ink)] px-4 text-sm font-semibold text-[var(--mecf-ink)] ${FOCUS_RING}`}
          >
            Download PDF
          </a>
        ) : (
          <>
            <ReviewMarker>[DOCUMENT FILE REQUIRED]</ReviewMarker>
            <span
              role="link"
              aria-disabled="true"
              className="inline-flex min-h-[44px] cursor-not-allowed items-center border border-[var(--mecf-blueprint-border)] px-4 text-sm font-semibold text-slate-400"
            >
              Available on request
            </span>
          </>
        )}
      </div>
    </li>
  );
}

export function Disclosures() {
  return (
    <section id="documents" className={`bg-white ${SECTION_PAD} scroll-mt-[90px]`}>
      <div className={PAGE_GUTTER}>
        <SectionHead
          label="Institutional disclosures"
          title="Official records. Verified documentation."
          lead="Access relevant institutional, statutory and accreditation documents."
        />
        <p className="mt-3.5 max-w-[660px] text-sm text-[var(--mecf-muted)]">
          Availability is shown for each record. Documents not yet published online are marked rather than linked to
          an empty file; ask the MECF team for a copy.
        </p>
        <ul className="mt-10 border-t border-[var(--mecf-ink)] lg:mt-12">
          {DOCUMENTS.map((doc) => (
            <DocumentRow key={doc.title} doc={doc} />
          ))}
        </ul>
      </div>
    </section>
  );
}
