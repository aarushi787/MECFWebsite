import { ASSETS } from '../../data/konkData';
import { HERO_STATS } from '../../data/complianceContent';
import { ResilientImage } from '../ResilientImage';
import { BTN_OUTLINE_DARK, BTN_PRIMARY, EnquireButton, FOCUS_RING, PAGE_GUTTER, scrollToAndFocus } from './ui';

interface ComplianceHeroProps {
  onEnquire: (note: string) => void;
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{value}</p>
      <p className="mt-1 font-mono text-[11px] text-white/75">{label}</p>
    </div>
  );
}

export function ComplianceHero({ onEnquire }: ComplianceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[var(--mecf-ink)]">
      <ResilientImage
        src={ASSETS.climaticChambers}
        alt="Walk-in climatic chambers at MECF Pune"
        className="absolute inset-0 h-full w-full object-cover object-[60%_50%]"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,44,0.9)_0%,rgba(11,22,44,0.93)_100%)] lg:bg-[linear-gradient(90deg,rgba(11,22,44,0.96)_0%,rgba(11,22,44,0.86)_38%,rgba(11,22,44,0.25)_78%,rgba(11,22,44,0.1)_100%)]"
      />
      <div className={`${PAGE_GUTTER} relative pb-14 pt-16 sm:pb-16 lg:pb-20 lg:pt-24`}>
        <div className="max-w-[660px]">
          <p className="font-mono text-xs text-[var(--mecf-amber)]">Regulatory scope</p>
          <h1 className="mt-4 font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.035em] text-white text-balance sm:text-6xl lg:text-[5.25rem]">
            Compliance begins with <span className="text-[var(--mecf-amber)]">clarity.</span>
          </h1>
          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-white/80 sm:text-lg">
            Explore the standards, directives and testing requirements relevant to your product, supported by
            MECF&rsquo;s available testing infrastructure and verified facility information.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => scrollToAndFocus('passport')}
              className={`${BTN_PRIMARY} ${FOCUS_RING}`}
            >
              Explore Product Passport
            </button>
            <EnquireButton
              label="Enquire About Testing"
              note="General compliance standards enquiry"
              onEnquire={onEnquire}
              className={BTN_OUTLINE_DARK}
            />
          </div>
        </div>

        <div className="mt-12 grid max-w-[560px] grid-cols-3 gap-4 border-t border-white/15 pt-6 sm:gap-8 lg:mt-16">
          <Stat value={HERO_STATS.standards} label="standards listed" />
          <Stat value={HERO_STATS.categories} label="categories" />
          <Stat value={HERO_STATS.industries} label="industries" />
        </div>
      </div>
    </section>
  );
}
