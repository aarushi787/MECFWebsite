import type { ReactNode } from 'react';
import { FileCheck2, FileQuestion } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ComplianceStandard } from '../../data/konkData';
import { HOVER_LIFT, LAYOUT } from '../../motion/tokens';

interface SelectionToolbarProps {
  selectedCount: number;
  total: number;
  onClear: () => void;
  onEnquire: () => void;
}

const TOOLBAR_BUTTON =
  'min-h-[40px] cursor-pointer rounded-md px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';

export function SelectionToolbar({ selectedCount, total, onClear, onEnquire }: SelectionToolbarProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <p className="m-0 text-sm text-[var(--ink-muted)]" aria-live="polite">
        <span className="font-medium text-[var(--ink-primary)]">{selectedCount} selected</span> of {total} standards
      </p>
      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={onClear}
          disabled={selectedCount === 0}
          className={`${TOOLBAR_BUTTON} border border-[var(--border-hairline)] bg-white text-[var(--ink-primary)]`}
        >
          Clear
        </button>
        <button
          type="button"
          onClick={onEnquire}
          disabled={selectedCount === 0}
          className={`${TOOLBAR_BUTTON} bg-[var(--brand-green)] text-white`}
        >
          Enquire about selected
        </button>
      </div>
    </div>
  );
}

interface StandardTileProps {
  standard: ComplianceStandard;
  /** Name of the MECF lab the standard maps to, if the compliance data has one. */
  labName?: string;
  isActive: boolean;
  isOpen: boolean;
  isChecked: boolean;
  onOpen: () => void;
  onToggle: () => void;
  /** Shown under the tile below the lg breakpoint, where there is no side panel. */
  detail: ReactNode;
}

export function StandardTile({ standard, labName, isActive, isOpen, isChecked, onOpen, onToggle, detail }: StandardTileProps) {
  const Icon = labName ? FileCheck2 : FileQuestion;
  return (
    <li className={`min-w-0 ${isOpen ? 'max-lg:col-span-full' : ''}`}>
      <motion.div
        whileHover={HOVER_LIFT}
        className={`relative flex h-full flex-col overflow-hidden rounded-lg border bg-white transition-colors ${
          isActive || isChecked
            ? 'border-[var(--brand-green)]'
            : 'border-[var(--border-hairline)] hover:border-[var(--brand-green)]'
        }`}
      >
        <button
          type="button"
          onClick={onOpen}
          aria-pressed={isActive}
          aria-expanded={isOpen}
          className="flex flex-1 cursor-pointer flex-col text-left"
        >
          <span className="flex h-28 items-center justify-center border-b border-[var(--border-hairline)] bg-[var(--canvas)]">
            <Icon aria-hidden="true" strokeWidth={1.25} className="h-8 w-8 text-[var(--ink-muted)]" />
          </span>
          <span className="flex flex-1 flex-col p-4">
            <span className="break-words font-mono text-sm font-medium text-[var(--ink-primary)]">{standard.code}</span>
            <span className="mt-1 text-[13px] leading-snug text-[var(--ink-muted)]">{standard.scope}</span>
            <span className="mt-auto pt-3 text-xs leading-snug text-[var(--ink-muted)]">
              {standard.category}
              <span className="mt-1 block">{labName ?? 'Scope confirmed on request'}</span>
            </span>
          </span>
        </button>
        <label className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer items-center justify-center">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={onToggle}
            aria-label={`Select ${standard.code}`}
            className="h-5 w-5 cursor-pointer accent-[var(--brand-green)]"
          />
        </label>
      </motion.div>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={LAYOUT}
            className="overflow-hidden lg:hidden"
          >
            <div className="pt-3">{detail}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
