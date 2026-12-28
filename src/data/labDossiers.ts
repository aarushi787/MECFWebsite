// Content for the Lab Dossier cards on the Services page: the single source of truth
// for the four labs. Nothing is authored here. Every title, operator, photo, equipment
// item and standard is read from servicesContent.ts, complianceContent.ts or
// konkData.ts. No lead times, hours or prices appear by design.
import { ASSETS } from './konkData';
import { STANDARDS, STAGE_OF, SHORT_CODE } from './complianceContent';
import {
  STAGES,
  STAGE_GROUPS,
  STAGE_THREE_SPECS,
  STAGE_FOUR_SPECS,
  type StageNumber,
} from './servicesContent';

export interface LabDossier {
  readonly n: StageNumber;
  readonly sectionId: string;
  /** URL-safe name used in #compliance?lab=<slug>. */
  readonly slug: 'design' | 'diagnostics' | 'environmental' | 'emi-emc';
  /** Short word for the mobile pill bar. */
  readonly pill: string;
  /** Short lab name used in the photo caption. */
  readonly lab: string;
  /** Floor as written on the entrance directory sign. */
  readonly floor: string;
  /** Rail shorthand for that floor. */
  readonly floorCode: 'LG' | 'GF' | '1F' | '2F';
  readonly title: string;
  readonly summary: string;
  readonly operator: string;
  readonly photo: string;
  readonly photoAlt: string;
  /** Tailwind object-position class, written out in full so the scanner finds it. */
  readonly photoPosition: string;
  readonly equipment: readonly string[];
  /** Short standard names mapped to this lab in complianceContent. Empty when none are mapped. */
  readonly standards: readonly string[];
  readonly enquiryNote: string;
}

const NBSP = '\u00A0';

/** Keeps a number and its unit on one line: "10 m", "3,000 kg", "9 kHz". */
export function nb(text: string): string {
  return text.replace(/(\d) (m|kg|kHz|GHz|MHz|Hz|Ton)(?![A-Za-z])/g, `$1${NBSP}$2`);
}

type LabFacts = Pick<
  LabDossier,
  'slug' | 'pill' | 'lab' | 'floor' | 'floorCode' | 'photo' | 'photoAlt' | 'photoPosition'
>;

const LAB_FACTS: Readonly<Record<StageNumber, LabFacts>> = {
  '01': {
    slug: 'design',
    pill: 'Design',
    lab: 'Design Centre',
    floor: 'Ground floor',
    floorCode: 'GF',
    photo: ASSETS.designPrototype,
    photoAlt: 'Workstations running 3D electromagnetic and PCB layout tools in the Design Centre at MECF Pune',
    photoPosition: 'object-[50%_40%]',
  },
  '02': {
    slug: 'diagnostics',
    pill: 'Diagnostics',
    lab: 'Test & Measurement Lab',
    floor: 'Ground floor',
    floorCode: 'GF',
    photo: ASSETS.rfInstrumentation,
    photoAlt: 'The Test and Measurement Lab at MECF Pune',
    photoPosition: 'object-[60%_50%]',
  },
  '03': {
    slug: 'environmental',
    pill: 'Stress',
    lab: 'Environmental Labs',
    floor: 'Lower Ground',
    floorCode: 'LG',
    photo: ASSETS.climaticChambers,
    photoAlt: 'Walk-in climatic chambers at MECF Pune',
    photoPosition: 'object-[40%_50%]',
  },
  '04': {
    slug: 'emi-emc',
    pill: 'EMI/EMC',
    lab: 'EMI/EMC Chamber',
    floor: 'Second floor',
    floorCode: '2F',
    photo: ASSETS.anechoicChamber,
    photoAlt: 'The 10 m semi-anechoic chamber at MECF Pune',
    photoPosition: 'object-[95%_50%]',
  },
};

/** Verified figures, appended to the equipment list for the two stages that have them. */
const EXTRA_FACTS: Readonly<Partial<Record<StageNumber, readonly string[]>>> = {
  '03': STAGE_THREE_SPECS.map((s) => `${s.rangeLabel}: ${s.rangeValue}`),
  '04': STAGE_FOUR_SPECS.map((s) => `${s.label}: ${s.value}`),
};

const standardsFor = (n: StageNumber): readonly string[] =>
  STANDARDS.filter((s) => STAGE_OF[s.code] === n).map((s) => SHORT_CODE[s.code] ?? s.code);

const equipmentFor = (n: StageNumber): readonly string[] =>
  [...STAGE_GROUPS[n].flatMap((g) => g.items), ...(EXTRA_FACTS[n] ?? [])].map(nb);

export const LAB_DOSSIERS: readonly LabDossier[] = STAGES.map((stage) => ({
  ...LAB_FACTS[stage.n],
  n: stage.n,
  sectionId: stage.sectionId,
  title: stage.title,
  summary: nb(stage.lead),
  operator: stage.operator,
  equipment: equipmentFor(stage.n),
  standards: standardsFor(stage.n),
  enquiryNote: stage.enquiryNote,
}));

/** The lab dossier that covers a standard, or undefined when no facility mapping is documented. */
export function labFor(code: string): LabDossier | undefined {
  const stageId = STAGE_OF[code];
  return stageId ? LAB_DOSSIERS.find((d) => d.n === stageId) : undefined;
}
