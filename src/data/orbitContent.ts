// Content for the Hardware Test & Certification Orbit on the Services page.
// Nothing is authored here: every title, partner, photo, specification, equipment
// list and standard is read from servicesContent.ts, complianceContent.ts or
// konkData.ts. Only the lifecycle word and the short lab name are new wording, and
// each is a rename of something already in that data.
import { ASSETS } from './konkData';
import { STANDARDS, STAGE_OF, SHORT_CODE } from './complianceContent';
import {
  STAGES,
  STAGE_GROUPS,
  STAGE_THREE_SPECS,
  STAGE_FOUR_SPECS,
  type CapabilityGroup,
  type StageNumber,
} from './servicesContent';

export interface OrbitSpec {
  readonly label: string;
  readonly value: string;
}

export interface OrbitStage {
  readonly n: StageNumber;
  /** Outer dial label. */
  readonly lifecycle: 'DESIGN' | 'PROTOTYPE' | 'STRESS' | 'CERTIFY';
  /** Short lab name used in the "Explore ..." call to action. */
  readonly lab: string;
  readonly title: string;
  readonly lead: string;
  readonly operator: string;
  readonly location: string;
  readonly sectionId: string;
  readonly photo: string;
  readonly photoAlt: string;
  /** Tailwind object-position class, written out in full so the scanner finds it. */
  readonly photoPosition: string;
  readonly specs: readonly OrbitSpec[];
  readonly groups: readonly CapabilityGroup[];
  /** Short standard names mapped to this stage in complianceContent. Empty when none are mapped. */
  readonly standards: readonly string[];
}

const NBSP = ' ';

/** Keeps a number and its unit on one line: "10 m", "3,000 kg", "9 kHz". */
export function nb(text: string): string {
  return text.replace(/(\d) (m|kg|kHz|GHz|MHz|Hz|Ton)(?![A-Za-z])/g, `$1${NBSP}$2`);
}

const itemOf = (n: StageNumber, group: number, item: number): string => STAGE_GROUPS[n][group].items[item];

type StageFacts = Pick<OrbitStage, 'lifecycle' | 'lab' | 'photo' | 'photoAlt' | 'photoPosition' | 'specs'>;

const STAGE_FACTS: Readonly<Record<StageNumber, StageFacts>> = {
  '01': {
    lifecycle: 'DESIGN',
    lab: 'Design Centre',
    photo: ASSETS.designPrototype,
    photoAlt: 'The Design Centre at MECF Pune',
    photoPosition: 'object-[50%_20%]',
    specs: [
      { label: 'Simulation', value: itemOf('01', 0, 0) },
      { label: 'Analysis', value: itemOf('01', 0, 1) },
      { label: 'Verification', value: itemOf('01', 0, 2) },
      { label: 'Bench hardware', value: itemOf('01', 2, 0) },
    ],
  },
  '02': {
    lifecycle: 'PROTOTYPE',
    lab: 'Test & Measurement Lab',
    photo: ASSETS.rfInstrumentation,
    photoAlt: 'The Test and Measurement Lab at MECF Pune',
    photoPosition: 'object-[60%_50%]',
    specs: [
      { label: 'Pre-compliance', value: itemOf('02', 0, 0) },
      { label: 'Diagnostics', value: itemOf('02', 0, 1) },
      { label: 'Equipment', value: itemOf('02', 1, 1) },
      { label: 'Rework', value: itemOf('02', 2, 2) },
    ],
  },
  '03': {
    lifecycle: 'STRESS',
    lab: 'Environmental Labs',
    photo: ASSETS.climaticChambers,
    photoAlt: 'Walk-in climatic chambers at MECF Pune',
    photoPosition: 'object-[40%_50%]',
    specs: [
      ...STAGE_THREE_SPECS.map((s) => ({ label: s.rangeLabel, value: s.rangeValue })),
      // The shaker's frequency band is stated in the stage 03 equipment list.
      { label: 'Shaker band', value: itemOf('03', 2, 0).replace(/^3\.5-Ton shaker, /, '') },
    ],
  },
  '04': {
    lifecycle: 'CERTIFY',
    lab: 'EMI/EMC Chamber',
    photo: ASSETS.anechoicChamber,
    photoAlt: 'The 10 m semi-anechoic chamber at MECF Pune',
    photoPosition: 'object-[95%_50%]',
    specs: STAGE_FOUR_SPECS,
  },
};

const standardsFor = (n: StageNumber): readonly string[] =>
  STANDARDS.filter((s) => STAGE_OF[s.code] === n).map((s) => SHORT_CODE[s.code] ?? s.code);

export const ORBIT_STAGES: readonly OrbitStage[] = STAGES.map((stage) => {
  const facts = STAGE_FACTS[stage.n];
  return {
    n: stage.n,
    lifecycle: facts.lifecycle,
    lab: facts.lab,
    title: stage.title,
    lead: nb(stage.lead),
    operator: stage.operator,
    location: stage.location,
    sectionId: stage.sectionId,
    photo: facts.photo,
    photoAlt: facts.photoAlt,
    photoPosition: facts.photoPosition,
    specs: facts.specs.map((s) => ({ label: s.label, value: nb(s.value) })),
    groups: STAGE_GROUPS[stage.n].map((g) => ({ label: g.label, items: g.items.map(nb) })),
    standards: standardsFor(stage.n),
  };
});
