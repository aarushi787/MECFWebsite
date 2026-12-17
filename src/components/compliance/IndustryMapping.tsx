import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import type { SectorItem } from '../../data/konkData';
import {
  DEFAULT_SECTOR,
  LAB_STAGES,
  SECTORS,
  SECTOR_STANDARDS,
  SHORT_CODE,
  STAGE_OF,
  type StageId,
} from '../../data/complianceContent';
import { FOCUS_RING, NoMappingChip, PAGE_GUTTER, SectionHead, SECTION_PAD } from './ui';

interface IndustryMappingProps {
  onViewStandard: (code: string) => void;
}

function Label({ children }: { children: string }) {
  return (
    <p className="mb-2.5 mt-6 font-mono text-[11px] uppercase tracking-wide text-[var(--mecf-emerald-dark)] first:mt-0">
      {children}
    </p>
  );
}

function SectorPanel({ sector, onViewStandard }: { sector: SectorItem; onViewStandard: (code: string) => void }) {
  const codes = SECTOR_STANDARDS[sector.id] ?? [];
  const stages = Array.from(new Set(codes.map((c) => STAGE_OF[c]).filter((s): s is StageId => Boolean(s))));
  return (
    <div>
      <p className="font-mono text-xs text-[var(--mecf-emerald-dark)]">{sector.category}</p>
      <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-[var(--mecf-ink)] lg:text-3xl">
        {sector.title}
      </h3>
      <p className="mt-3.5 text-base leading-relaxed text-[var(--mecf-muted)]">{sector.summary}</p>

      <Label>Applicable standards</Label>
      <div className="flex flex-wrap gap-2">
        {codes.length > 0 ? (
          codes.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onViewStandard(c)}
              className={`min-h-[36px] border border-[var(--mecf-blueprint-border)] bg-white px-2.5 font-mono text-xs text-[var(--mecf-ink)] transition-colors hover:border-[var(--mecf-amber)] cursor-pointer ${FOCUS_RING}`}
            >
              {SHORT_CODE[c] ?? c}
            </button>
          ))
        ) : (
          <span className="inline-block border border-dashed border-[var(--mecf-amber)] bg-[#FFF4E6] px-2 py-1 font-mono text-[11px] text-[#8A4F16]">
            No standard mapping in project data
          </span>
        )}
      </div>

      <Label>Relevant MECF capabilities</Label>
      <ul className="flex flex-col gap-2">
        {sector.scope.map((item) => (
          <li key={item} className="flex gap-2.5 text-[15px] text-[var(--mecf-ink)]">
            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--mecf-emerald)]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Label>Related facility</Label>
      {stages.length > 0 ? (
        stages.map((id) => (
          <p key={id} className="mb-1.5 text-sm leading-relaxed text-[var(--mecf-ink)]">
            Stage {id} · {LAB_STAGES[id].where}
          </p>
        ))
      ) : (
        <NoMappingChip />
      )}
    </div>
  );
}

export function IndustryMapping({ onViewStandard }: IndustryMappingProps) {
  const [activeId, setActiveId] = useState(DEFAULT_SECTOR);
  const active = SECTORS.find((s) => s.id === activeId) ?? SECTORS[0];

  return (
    <section id="industries" className={`bg-[var(--mecf-blueprint-bg)] ${SECTION_PAD} scroll-mt-[90px]`}>
      <div className={PAGE_GUTTER}>
        <SectionHead
          label="Industry to standard"
          title="One testing ecosystem. Multiple industry requirements."
          lead="Select an industry to see the standards, capabilities and facilities the project data connects to it. Industries without a verified standard are marked."
        />

        {/* Desktop: list + detail panel */}
        <div className="mt-12 hidden items-start gap-12 lg:grid lg:grid-cols-[5fr_7fr]">
          <ul className="border-t border-[var(--mecf-ink)]">
            {SECTORS.map((s, i) => {
              const isActive = s.id === activeId;
              const count = SECTOR_STANDARDS[s.id]?.length ?? 0;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    aria-pressed={isActive}
                    className={`flex min-h-[60px] w-full items-center gap-4 border border-transparent border-b-[var(--mecf-blueprint-border)] px-4 py-2.5 text-left transition-colors cursor-pointer ${FOCUS_RING} ${
                      isActive
                        ? 'border-[var(--mecf-amber)] bg-white shadow-[inset_4px_0_0_var(--mecf-amber)]'
                        : 'hover:bg-white/60'
                    }`}
                  >
                    <span className="w-6 font-mono text-xs text-[var(--mecf-emerald-dark)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 font-display text-[17px] font-bold text-[var(--mecf-ink)]">{s.title}</span>
                    <span
                      className="font-mono text-[11px] text-[var(--mecf-muted)]"
                      aria-label={`${count} mapped standards`}
                    >
                      {count || '—'}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div
            className="border border-[var(--mecf-blueprint-border)] border-t-[3px] border-t-[var(--mecf-amber)] bg-white p-8 xl:p-10"
            aria-live="polite"
          >
            <SectorPanel sector={active} onViewStandard={onViewStandard} />
          </div>
        </div>

        {/* Tablet / mobile: accordion */}
        <ul className="mt-10 border-t border-[var(--mecf-ink)] lg:hidden">
          {SECTORS.map((s, i) => {
            const isOpen = s.id === activeId;
            const panelId = `industry-panel-${s.id}`;
            return (
              <li key={s.id} className="border-b border-[var(--mecf-blueprint-border)]">
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? '' : s.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className={`flex min-h-[64px] w-full items-center gap-3.5 py-2 text-left cursor-pointer ${FOCUS_RING}`}
                >
                  <span className="w-6 font-mono text-xs text-[var(--mecf-emerald-dark)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 font-display text-[17px] font-bold text-[var(--mecf-ink)]">{s.title}</span>
                  {isOpen ? (
                    <Minus className="h-5 w-5 text-[#8A4F16]" aria-hidden="true" />
                  ) : (
                    <Plus className="h-5 w-5 text-[#8A4F16]" aria-hidden="true" />
                  )}
                </button>
                <div id={panelId} hidden={!isOpen} className="pb-7 pt-1.5">
                  <SectorPanel sector={s} onViewStandard={onViewStandard} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
