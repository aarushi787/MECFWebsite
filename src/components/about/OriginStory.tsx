import { ORIGIN_MILESTONES, ASSETS } from '../../data/konkData';
import { ResilientImage } from '../ResilientImage';
import { SectionHeading } from '../SectionHeading';

const SECTION = 'section-y';
const CONTAINER = 'page-container';
/** The origin story, folded into About at #origin: policy background, and milestones. */
export function OriginStory() {
  return (
    <div id="origin" className="scroll-mt-24">
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:items-start lg:gap-x-8">
            <div className="col-span-12 lg:col-span-7">
              <SectionHeading
                eyebrow="Origin · a policy-backed answer to expensive infrastructure"
                title={<>A 10&nbsp;m semi-anechoic chamber or high-tonnage shaker is too capital-intensive for individual manufacturers</>}
              />
              <p className="mt-6 text-base leading-relaxed text-[var(--ink-muted)]">
                MCCIA used the MeitY Electronics Manufacturing Cluster framework to create shared
                infrastructure that industry can access when it needs it.
              </p>
              <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
                <h3 className="text-lg font-semibold text-[var(--ink-primary)]">Non-profit framework</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  MECF operates strictly on a cost-recovery, non-profit mandate where all operating surpluses
                  are directly reinvested to add newer international standards, RF amplifiers, and environmental chambers.
                </p>
              </div>
            </div>

            <figure className="col-span-12 m-0 lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--canvas-inset)]">
                <ResilientImage
                  src={ASSETS.anechoicChamber}
                  alt="MECF EMI/EMC Laboratory at MIDC Bhosari, Pune"
                  className="h-full w-full object-cover object-[95%_50%]"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                EMI/EMC Laboratory, MIDC Bhosari. 10&nbsp;m SAC operated with TÜV Rheinland India.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Timeline: heading column stays pinned while the milestones scroll past on desktop. */}
      <section className={`border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={`${CONTAINER} grid grid-cols-12 gap-x-6 gap-y-12 lg:gap-x-8`}>
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Historical milestones" title="Journey from cluster inception to operational excellence" />
            </div>
          </div>
          <ol className="col-span-12 m-0 min-w-0 list-none border-l border-[color-mix(in_srgb,var(--brand-green)_30%,transparent)] p-0 lg:col-span-8">
            {ORIGIN_MILESTONES.map((m) => {
              const isOperational = m.stage === 'Active Testing Hub';
              return (
                <li key={m.year}className="relative pb-12 pl-8 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 bg-[var(--canvas-inset)] ${
                      isOperational ? 'border-[var(--brand-green)] bg-[var(--brand-green)]' : 'border-[var(--brand-green)]'
                    }`}
                  />
                  <span className={`font-mono text-xs font-semibold ${isOperational ? 'text-[var(--accent-copper-ink)]' : 'text-[var(--ink-muted)]'}`}>
                    {m.year}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--ink-primary)]">{m.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">{m.details}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
