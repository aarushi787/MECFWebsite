import { useEffect, useRef } from 'react';
import { FileCheck, Landmark, ShieldCheck, type LucideIcon } from 'lucide-react';
import { revealOnScroll } from '../engine/reveal';
import { CircuitTraceDecor } from './CircuitTraceDecor';
import { SectionEyebrow } from './SectionEyebrow';

interface Pillar {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly body: string;
}

interface Seal {
  readonly label: string;
  readonly caption: string;
}

const PILLARS: readonly Pillar[] = [
  {
    icon: ShieldCheck,
    title: 'NABL ISO/IEC 17025 Accredited',
    body: 'Testing conducted within an accredited ISO/IEC 17025 scope, ensuring repeatable methods and recognized technical competence.',
  },
  {
    icon: Landmark,
    title: 'MeitY-Approved CFC',
    body: 'Established as a Section 8 non-profit under MCCIA for neutral, pay-per-use industry access with no membership required.',
  },
  {
    icon: FileCheck,
    title: 'Export-Ready Documentation',
    body: 'Every completed test run includes calibrated instrument traceability, structured lab data, and formal compliance reports.',
  },
];

const SEALS: readonly Seal[] = [
  { label: 'ISO/IEC 17025', caption: 'NABL Accredited Scope' },
  { label: 'MeitY Approved', caption: 'Common Facility Centre' },
  { label: 'Section 8 Non-Profit', caption: 'Governed by MCCIA' },
  { label: 'Traceable Calibration', caption: 'Documented per Test Run' },
];

/** Trust & compliance showcase: flat, no calls to action. Address, hours and lab desk live in the footer. */
export function ProofBand() {
  const sectionRef = useRef<HTMLElement>(null);

  // Columns rise 12px and fade in, staggered.
  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-column]', { y: 12, duration: 0.4, stagger: 0.08 });
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="proof-heading"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-white py-16 lg:py-24"
    >
      <CircuitTraceDecor />
      <div className="page-container relative">
        <header className="mx-auto max-w-[640px] text-center">
          <SectionEyebrow isCentered>Quality &amp; Accreditation</SectionEyebrow>
          <h2
            id="proof-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] md:text-4xl"
          >
            Test reports built to hold up.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            Independent, traceable testing governed under national accreditation and public-industry
            oversight at MIDC Bhosari, Pune.
          </p>
        </header>

        <ul className="m-0 mt-12 grid list-none grid-cols-1 divide-y divide-[var(--border-hairline)] p-0 md:grid-cols-3 md:divide-x md:divide-y-0 lg:mt-14">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <li key={title} data-column className="px-0 py-8 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
              <Icon aria-hidden="true" strokeWidth={1.25} className="h-5 w-5 text-[var(--brand-green)]" />
              <h3 className="mt-4 text-base font-semibold text-[var(--ink-primary)] lg:whitespace-nowrap">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{body}</p>
            </li>
          ))}
        </ul>

        <ul className="m-0 mt-12 grid list-none grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--border-hairline)] p-0 pt-10 lg:grid-cols-4">
          {SEALS.map((seal) => (
            <li key={seal.label}>
              <p className="m-0 text-sm font-bold text-[var(--ink-primary)]">{seal.label}</p>
              <p className="m-0 mt-1 text-xs text-[var(--ink-muted)]">{seal.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
