import type { ComponentType, ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ASSETS } from '../../data/konkData';
import {
  STAGES,
  STAGE_FOUR_SPECS,
  STAGE_GROUPS,
  STAGE_THREE_SPECS,
  type CapabilityGroup,
  type StageMeta,
  type StageNumber,
} from '../../data/servicesContent';
import { ResilientImage } from '../ResilientImage';
import { useReveal } from '../../engine/reveal';

interface StageSectionsProps {
  onEnquire: (note: string) => void;
}

const FIELD = 'mx-auto max-w-7xl px-5 sm:px-10 lg:px-10';

function Caption({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block max-w-[90%] border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs leading-snug text-[#E8EDF7]">
      {children}
    </span>
  );
}

function StageHead({ stage, dark }: { stage: StageMeta; dark?: boolean }) {
  return (
    <div className="mb-7 flex items-end gap-5">
      <span
        className={`font-display text-[56px] font-extrabold leading-[0.9] tracking-tighter md:text-[72px] lg:text-[96px] ${
          dark ? 'text-white' : 'text-[var(--mecf-ink)]'
        }`}
      >
        {stage.n}
      </span>
      <span
        className={`pb-1.5 font-mono text-xs tracking-wide ${
          dark ? 'text-[var(--mecf-amber)]' : 'text-[var(--mecf-emerald-dark)]'
        }`}
      >
        {stage.location}
      </span>
    </div>
  );
}

function Groups({ groups, dark, cols }: { groups: readonly CapabilityGroup[]; dark?: boolean; cols: string }) {
  return (
    <div className={`grid gap-7 md:gap-6 lg:gap-8 ${cols}`}>
      {groups.map((g) => (
        <div key={g.label} className={`border-t pt-[18px] ${dark ? 'border-white/15' : 'border-[var(--mecf-blueprint-border)]'}`}>
          <h3 className={`mb-3.5 font-mono text-xs tracking-wide ${dark ? 'text-[var(--mecf-amber)]' : 'text-[var(--mecf-emerald-dark)]'}`}>
            {g.label}
          </h3>
          <ul className="flex list-none flex-col gap-2.5 p-0">
            {g.items.map((item) => (
              <li key={item} className={`flex gap-2.5 text-[15px] leading-normal ${dark ? 'text-[#E8EDF7]' : 'text-[var(--mecf-ink)]'}`}>
                <Check
                  aria-hidden="true"
                  className={`mt-1 h-3.5 w-3.5 flex-none ${dark ? 'text-[var(--mecf-amber)]' : 'text-[var(--mecf-emerald)]'}`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function EnquireButton({ stage, onEnquire }: { stage: StageMeta; onEnquire: (note: string) => void }) {
  return (
    <button
      type="button"
      onClick={() => onEnquire(stage.enquiryNote)}
      className="mt-9 inline-flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-[2px] bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110"
    >
      {stage.enquiryLabel}
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}

const H2 = 'font-display font-extrabold tracking-tight text-[var(--mecf-ink)] text-[31px] leading-[1.08] md:text-[38px] lg:text-[52px]';
const OPERATED = 'mt-5 text-[15px]';

/** Stage 01: bright and technical, asymmetric two-column, overlapping PCB photo. */
function StageDesign({ stage, onEnquire }: { stage: StageMeta; onEnquire: (note: string) => void }) {
  const ref = useReveal<HTMLDivElement>({ y: 16 });
  return (
    <section id={stage.sectionId} className="scroll-mt-24 bg-white">
      <div className={`${FIELD} py-16 md:py-[88px] lg:py-28`}>
        <StageHead stage={stage} />
        <div ref={ref} className="grid gap-11 lg:grid-cols-[5fr_7fr] lg:gap-[72px]">
          <div>
            <h2 className={`${H2} max-w-[560px]`}>{stage.title}</h2>
            <p className="mt-5 max-w-[520px] text-base leading-relaxed text-[var(--mecf-muted)] md:text-[17px] lg:text-lg">{stage.lead}</p>
            <p className={`${OPERATED} text-[var(--mecf-ink)]`}>
              Operated with <strong>{stage.operator}</strong>.
            </p>
            <EnquireButton stage={stage} onEnquire={onEnquire} />
          </div>
          <div>
            <div className="relative">
              <ResilientImage
                src={ASSETS.designPrototype}
                alt="MECF Design and Prototype Centre with the 3D Engineering and Ansys signage"
                loading="lazy"
                className="block h-[240px] w-full object-cover object-[50%_40%] md:h-[360px] lg:h-[440px]"
              />
              <span className="absolute left-[4%] top-[8%] hidden border border-[var(--mecf-amber)] bg-white px-2 py-1 font-mono text-[11px] text-[var(--mecf-ink)] sm:block">
                Design Centre
              </span>
            </div>
            <div className="relative ml-6 mt-[-40px] border-[6px] border-white bg-white shadow-[0_12px_32px_rgba(11,22,44,0.18)] md:ml-16 md:mt-[-48px] lg:ml-[120px] lg:mt-[-56px]">
              <ResilientImage
                src="/assets/images/facility/vibration-test-rig-pcb.jpg"
                alt="Battery module PCBs mounted on a vibration fixture in the MECF Shock and Vibration Lab"
                loading="lazy"
                className="block h-[150px] w-full object-cover object-[30%_50%] md:h-[200px] lg:h-[260px]"
              />
              <div className="absolute bottom-0 left-0">
                <Caption>PCB assembly on test fixture</Caption>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-11 md:mt-14 lg:mt-[72px]">
          <Groups groups={STAGE_GROUPS['01']} cols="grid-cols-1 md:grid-cols-3" />
        </div>
      </div>
    </section>
  );
}

/** Stage 02: deep navy, RF instrumentation photo, editorial type. */
function StagePreCompliance({ stage, onEnquire }: { stage: StageMeta; onEnquire: (note: string) => void }) {
  const ref = useReveal<HTMLDivElement>({ y: 16 });
  return (
    <section id={stage.sectionId} className="scroll-mt-24 bg-[var(--mecf-navy-2)]">
      <div className={`${FIELD} py-16 md:py-[88px] lg:py-28`}>
        <StageHead stage={stage} dark />
        <div ref={ref} className="grid items-center gap-11 lg:grid-cols-[7fr_5fr] lg:gap-[72px]">
          <ResilientImage
            src={ASSETS.rfInstrumentation}
            alt="Cyronics Instruments test and measurement bench at MECF"
            loading="lazy"
            className="block h-[260px] w-full object-cover object-[50%_55%] md:h-[380px] lg:h-[480px]"
          />
          <div>
            <h2 className="font-display text-[33px] font-extrabold leading-[1.04] tracking-tight text-white md:text-[42px] lg:text-[58px]">
              {stage.title}
            </h2>
            <p className="mt-5 max-w-[520px] text-base italic leading-relaxed text-[rgba(232,237,247,0.78)] md:text-lg lg:text-xl">{stage.lead}</p>
            <p className={`${OPERATED} text-white`}>
              Operated with <strong>{stage.operator}</strong>.
            </p>
            <EnquireButton stage={stage} onEnquire={onEnquire} />
          </div>
        </div>
        <div className="mt-11 md:mt-14 lg:mt-[72px]">
          <Groups groups={STAGE_GROUPS['02']} dark cols="grid-cols-1 md:grid-cols-3" />
        </div>
      </div>
    </section>
  );
}

/** Stage 03: spacious and photographic, verified specification panel. */
function StageEnvironmental({ stage, onEnquire }: { stage: StageMeta; onEnquire: (note: string) => void }) {
  const ref = useReveal<HTMLDivElement>({ y: 16 });
  return (
    <section id={stage.sectionId} className="scroll-mt-24 bg-[var(--mecf-blueprint-warm)]">
      <div className={`${FIELD} py-16 md:py-[88px] lg:py-[136px]`}>
        <StageHead stage={stage} />
        <div className="relative">
          <div className="relative">
            <ResilientImage
              src={ASSETS.climaticChambers}
              alt="Walk-in climatic and environmental test chambers at MECF Pune"
              loading="lazy"
              className="block h-[260px] w-full object-cover object-[40%_50%] md:h-[420px] lg:h-[620px]"
            />
            <div className="absolute bottom-0 left-0">
              <Caption>Walk-in climatic chambers · MECF Pune</Caption>
            </div>
          </div>
          <div className="mt-5 border-t-4 border-[var(--mecf-emerald)] bg-white p-7 lg:absolute lg:-bottom-[72px] lg:right-12 lg:mt-0 lg:w-[420px] lg:shadow-[0_16px_40px_rgba(11,22,44,0.16)]">
            <p className="font-display text-[22px] font-extrabold text-[var(--mecf-ink)]">Three verified capabilities</p>
            <p className="mt-2 text-sm leading-normal text-[var(--mecf-muted)]">
              -70°C to +180°C thermal, 3.5 Ton force, IP68 ingress. Operated with {stage.operator}.
            </p>
          </div>
        </div>
        <div ref={ref} className="mt-14 grid gap-11 lg:mt-[120px] lg:grid-cols-[5fr_7fr] lg:gap-[72px]">
          <div>
            <h2 className={`${H2} max-w-[520px]`}>{stage.title}</h2>
            <p className="mt-5 max-w-[500px] text-base leading-relaxed text-[var(--mecf-muted)] md:text-[17px] lg:text-lg">{stage.lead}</p>
            <EnquireButton stage={stage} onEnquire={onEnquire} />
          </div>
          <div>
            <p className="mb-1.5 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">Specification</p>
            {STAGE_THREE_SPECS.map((spec) => (
              <dl
                key={spec.id}
                className="grid gap-1.5 border-t border-[var(--mecf-blueprint-border)] py-[18px] md:grid-cols-[5fr_4fr_5fr] md:items-baseline md:gap-6"
              >
                <dt className="font-display text-[17px] font-bold text-[var(--mecf-ink)]">{spec.name}</dt>
                <dd className="m-0 font-mono text-[13px] text-[var(--mecf-muted)]">
                  {spec.rangeLabel}: <strong className="text-[var(--mecf-ink)]">{spec.rangeValue}</strong>
                </dd>
                <dd className="m-0 font-mono text-[13px] text-[var(--mecf-muted)]">{spec.standards}</dd>
              </dl>
            ))}
            <div className="border-t border-[var(--mecf-blueprint-border)]" />
          </div>
        </div>
        <div className="mt-11 md:mt-14 lg:mt-[72px]">
          <Groups groups={STAGE_GROUPS['03']} cols="grid-cols-1 md:grid-cols-3" />
        </div>
      </div>
    </section>
  );
}

/** Stage 04: immersive and institutional; emissions and immunity kept apart. */
function StageEmc({ stage, onEnquire }: { stage: StageMeta; onEnquire: (note: string) => void }) {
  const ref = useReveal<HTMLDivElement>({ y: 16 });
  return (
    <section id={stage.sectionId} className="scroll-mt-24 bg-[var(--mecf-ink)]">
      <div className="relative bg-[var(--mecf-ink)]">
        <ResilientImage
          src={ASSETS.anechoicChamber}
          alt="Inside the 10m semi-anechoic EMI/EMC chamber at MECF"
          loading="lazy"
          className="block h-[420px] w-full object-cover opacity-55 md:h-[520px] lg:h-[720px]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,22,44,0.2),var(--mecf-ink)_96%)]" />
        <div className="absolute inset-x-5 bottom-7 text-white sm:inset-x-10 md:bottom-10 lg:inset-x-10 lg:bottom-14">
          <StageHead stage={stage} dark />
          <h2 className="max-w-[900px] font-display text-[34px] font-extrabold leading-none tracking-tighter md:text-[50px] lg:text-[72px]">
            {stage.title}
          </h2>
        </div>
      </div>
      <div className={`${FIELD} pb-16 pt-10 md:pb-[88px] md:pt-14 lg:pb-28 lg:pt-16`}>
        <div ref={ref} className="grid gap-10 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <p className="max-w-[560px] text-base leading-relaxed text-[rgba(232,237,247,0.78)] md:text-lg lg:text-xl">{stage.lead}</p>
            <p className={`${OPERATED} text-white`}>
              Operated with <strong>{stage.operator}</strong>.
            </p>
            <EnquireButton stage={stage} onEnquire={onEnquire} />
          </div>
          <dl className="grid grid-cols-2 gap-x-6">
            {STAGE_FOUR_SPECS.map((s) => (
              <div key={s.label} className="border-t border-white/15 py-4">
                <dt className="font-mono text-xs text-[var(--mecf-amber)]">{s.label}</dt>
                <dd className="m-0 mt-1.5 font-display text-xl font-extrabold text-white lg:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-11 md:mt-14 lg:mt-[72px]">
          <Groups groups={STAGE_GROUPS['04']} dark cols="grid-cols-1 md:grid-cols-2 md:gap-8 lg:gap-12" />
        </div>
      </div>
    </section>
  );
}

const STAGE_RENDERERS: Record<StageNumber, ComponentType<{ stage: StageMeta; onEnquire: (note: string) => void }>> = {
  '01': StageDesign,
  '02': StagePreCompliance,
  '03': StageEnvironmental,
  '04': StageEmc,
};

export function StageSections({ onEnquire }: StageSectionsProps) {
  return (
    <>
      {STAGES.map((stage) => {
        const Render = STAGE_RENDERERS[stage.n];
        return <Render key={stage.n} stage={stage} onEnquire={onEnquire} />;
      })}
    </>
  );
}
