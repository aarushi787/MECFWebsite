import { useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LAB_DOSSIERS, labFor } from '../../data/labDossiers';
import { CODES, PRODUCT_FAMILIES, SHORT_CODE, type ProductFamily } from '../../data/complianceContent';
import { EASE } from '../../motion/tokens';
import { SectionHeading } from '../SectionHeading';

const MARKETS = ['India', 'European Union', 'United States'] as const;
const STAGES = ['Prototype', 'Pre-compliance', 'Final testing'] as const;
type Market = (typeof MARKETS)[number];
type Stage = (typeof STAGES)[number];

/** Approval marks that belong to one market. Every other standard is kept for all markets. */
const MARKET_OF: Readonly<Record<string, Market>> = {
  [CODES.bis]: 'India',
  [CODES.ce]: 'European Union',
  [CODES.fcc]: 'United States',
};

interface PathNode {
  readonly title: string;
  readonly detail: string;
}

const labName = (slug: string) => LAB_DOSSIERS.find((d) => d.slug === slug)?.lab ?? '';

function buildPath(family: ProductFamily, market: Market, stage: Stage): readonly PathNode[] {
  const codes = family.codes.filter((code) => !MARKET_OF[code] || MARKET_OF[code] === market);
  const tests = codes.map((code) => ({
    title: SHORT_CODE[code] ?? code,
    detail: labFor(code)?.lab ?? 'Lab and scope confirmed on request',
  }));
  const design = { title: 'Simulate the design', detail: labName('design') };
  const bench = { title: 'Pre-compliance scan', detail: labName('diagnostics') };
  const early = stage === 'Prototype' ? [design, bench] : stage === 'Pre-compliance' ? [bench] : [];
  return [...early, ...tests, { title: 'Test report', detail: 'For your approval submission' }];
}

interface ChoiceProps<T extends string> {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

function Choice<T extends string>({ legend, options, value, onChange }: ChoiceProps<T>) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className={`flex min-h-[44px] cursor-pointer items-center rounded-md border px-4 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${
              value === option
                ? 'border-[var(--brand-green)] bg-[var(--brand-green)] text-white'
                : 'border-[var(--border-hairline)] bg-white text-[var(--ink-primary)] hover:border-[var(--brand-green)]'
            }`}
          >
            <input type="radio" name={legend} value={option} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Product, market and stage in; an indicative sequence of labs and standards out. */
export function TestPathBuilder({ onEnquire }: { onEnquire: (note: string) => void }) {
  const [familyName, setFamilyName] = useState(PRODUCT_FAMILIES[0].name);
  const [market, setMarket] = useState<Market>('India');
  const [stage, setStage] = useState<Stage>('Prototype');
  const family = PRODUCT_FAMILIES.find((f) => f.name === familyName) ?? PRODUCT_FAMILIES[0];
  const nodes = buildPath(family, market, stage);
  const note = `Test path enquiry. Product: ${family.name}. Market: ${market}. Stage: ${stage}. Suggested path: ${nodes.map((n) => n.title).join(' > ')}.`;

  return (
    <MotionConfig reducedMotion="user">
      <section id="path-builder" aria-labelledby="path-heading" className="scroll-mt-24 border-t border-[var(--border-hairline)] section-y">
        <div className="page-container">
          <SectionHeading id="path-heading" eyebrow="Test path builder" title="Not sure which tests you need?" />

          <div className="mt-8 flex flex-col gap-6">
            <Choice legend="Product type" options={PRODUCT_FAMILIES.map((f) => f.name)} value={family.name} onChange={setFamilyName} />
            <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
              <Choice<Market> legend="Target market" options={MARKETS} value={market} onChange={setMarket} />
              <Choice<Stage> legend="Where you are" options={STAGES} value={stage} onChange={setStage} />
            </div>
          </div>

          <ol aria-live="polite" aria-label="Suggested test path" key={`${family.name}|${market}|${stage}`} className="m-0 mt-10 flex list-none flex-col gap-0 p-0 md:flex-row md:flex-wrap md:gap-y-6">
            {nodes.map((node, i) => (
              <motion.li
                key={`${node.title}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE, delay: i * 0.08 }}
                className="relative flex gap-4 pb-6 last:pb-0 md:w-52 md:flex-col md:gap-3 md:pb-0 md:pr-6"
              >
                {i < nodes.length - 1 && (
                  <span aria-hidden="true" className="absolute left-[17px] top-9 h-full w-0.5 bg-[var(--line-strong)] md:left-9 md:top-[17px] md:h-0.5 md:w-[calc(100%-2.25rem)]" />
                )}
                <span className="relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 border-[var(--brand-green)] bg-white font-mono text-xs font-medium text-[var(--brand-green)]">
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-[var(--ink-primary)]">{node.title}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--ink-muted)]">{node.detail}</span>
                </span>
              </motion.li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-hairline)] pt-6">
            <button type="button" onClick={() => onEnquire(note)} className="btn-primary">
              Send this path to the lab desk <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="m-0 max-w-[48ch] text-xs leading-relaxed text-[var(--ink-muted)]">
              Indicative only. The lab desk confirms which tests apply to your product and market.
              {family.limitedMapping ? ' Few standards are mapped for this product type.' : ''}
            </p>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
