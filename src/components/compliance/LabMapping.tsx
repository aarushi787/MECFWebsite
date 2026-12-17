import { useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { CODES, LAB_STAGES, SHORT_CODE, STAGE_OF, STANDARDS } from '../../data/complianceContent';
import { DeliverableFact } from './StandardFacts';
import { FOCUS_RING, PAGE_GUTTER, SectionHead } from './ui';

interface NodeProps {
  step: string;
  label: string;
  isDashed?: boolean;
  children: ReactNode;
}

function Node({ step, label, isDashed = false, children }: NodeProps) {
  return (
    <div
      className={`min-w-0 flex-1 border p-4 ${
        isDashed ? 'border-dashed border-white/40' : 'border-white/30 bg-white/[0.04]'
      }`}
    >
      <p className="mb-2.5 font-mono text-[11px] text-[var(--mecf-amber)]">
        {step} · {label}
      </p>
      <div className="text-sm leading-relaxed text-[#E8EDF7]">{children}</div>
    </div>
  );
}

function Link() {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center text-[var(--mecf-amber)] max-lg:h-7 lg:w-8"
    >
      <ArrowRight className="hidden h-4 w-4 lg:block" />
      <span className="block h-full w-0.5 bg-[var(--mecf-amber)] lg:hidden" />
    </div>
  );
}

const firstSentence = (text: string): string => text.split(/(?<=\.)\s/)[0];

export function LabMapping() {
  const [code, setCode] = useState<string>(CODES.cispr);
  const standard = STANDARDS.find((s) => s.code === code) ?? STANDARDS[0];
  const stageId = STAGE_OF[standard.code];
  const stage = stageId ? LAB_STAGES[stageId] : null;

  return (
    <section id="mapping" className="bg-[var(--mecf-navy-2)] py-16 sm:py-20 lg:py-28 scroll-mt-[90px]">
      <div className={PAGE_GUTTER}>
        <SectionHead
          isDark
          label="Standard to lab"
          title="From regulatory requirement to testing capability."
          lead="Pick a standard to follow it from requirement to facility. Where the project data does not connect a standard to a facility, the chain says so."
        />

        <div role="group" aria-label="Choose a standard" className="mt-10 flex flex-wrap gap-2 lg:mt-12">
          {STANDARDS.map((s) => {
            const isActive = s.code === code;
            return (
              <button
                key={s.code}
                type="button"
                onClick={() => setCode(s.code)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[42px] items-center border px-3.5 font-mono text-xs transition-colors cursor-pointer ${FOCUS_RING} ${
                  isActive
                    ? 'border-[var(--mecf-amber)] bg-[var(--mecf-amber)] text-[var(--mecf-ink)]'
                    : 'border-white/35 text-[#E8EDF7] hover:border-white/70'
                }`}
              >
                {SHORT_CODE[s.code] ?? s.code}
                {STAGE_OF[s.code] ? '' : ' ·'}
              </button>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col lg:flex-row lg:items-stretch" aria-live="polite">
          <Node step="01" label="Standard">
            <span className="font-mono text-[13px]">{standard.code}</span>
            <br />
            <span className="text-white/70">{standard.category}</span>
          </Node>
          <Link />
          <Node step="02" label="Testing requirement">
            {standard.scope}
            <br />
            <span className="text-[13px] text-white/70">{firstSentence(standard.description)}</span>
          </Node>
          <Link />
          <Node step="03" label="MECF capability" isDashed={!stage}>
            {stage ? (
              <>
                Stage {stage.id} · {stage.title}
                <br />
                <span className="text-[13px] text-white/70">{stage.capabilities[0]}</span>
              </>
            ) : (
              'No verified mapping in project data'
            )}
          </Node>
          <Link />
          <Node step="04" label="Facility" isDashed={!stage}>
            {stage ? (
              <>
                {stage.where}
                <br />
                <span className="text-[13px] text-white/70">{stage.operator}</span>
              </>
            ) : (
              'Not mapped in project data'
            )}
          </Node>
          <Link />
          <Node step="05" label="Deliverable">
            <DeliverableFact text={standard.deliverables} />
          </Node>
        </div>

        <div className="mt-8 flex flex-col gap-3 border border-[var(--mecf-amber)] p-5 sm:flex-row sm:gap-4 lg:p-6">
          <p className="shrink-0 font-mono text-xs text-[var(--mecf-amber)] sm:w-[170px]">
            Accreditation, kept separate
          </p>
          <p className="text-sm leading-relaxed text-[#E8EDF7]">
            The mapping above describes testing capability, not accreditation. The NABL scope document has not been
            supplied to this project, so no test on this page should be read as NABL-accredited until the scope is
            verified.
          </p>
        </div>
      </div>
    </section>
  );
}
