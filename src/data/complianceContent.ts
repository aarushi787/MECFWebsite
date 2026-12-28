import { ASSETS, COMPLIANCE_STANDARDS, INDUSTRY_SECTORS, type ComplianceStandard, type SectorItem } from './konkData';

/**
 * Compliance & Standards content layer. Raw standards and sectors stay in konkData.ts; this file only
 * holds the curated relations between them (family -> standard, sector -> standard, standard -> stage).
 * A relation exists here only when konkData.ts or the former FACILITY_MAP documents it. Anything else is
 * deliberately left unmapped and rendered as "No verified facility mapping".
 *
 * Set to false before release to hide review-only markers ([CLAIM TO VERIFY], [DOCUMENT FILE REQUIRED]).
 */
export const SHOW_REVIEW_MARKERS = false;

export const REGULATORY_NOTE =
  'Applicability depends on product specifications, intended use, market and current regulatory requirements. Confirm the final testing scope with the appropriate technical or regulatory authority.';

export const REGULATORY_DISCLAIMER =
  'The standards and directives shown are provided as a reference to help identify potential testing requirements. Applicability depends on the product, its specifications and target market. Listing a standard does not imply that MECF certifies, grants or administers that standard. Accreditation and recognised testing scope should be confirmed against current official documentation.';

const codeStartingWith = (prefix: string): string => {
  const found = COMPLIANCE_STANDARDS.find((s) => s.code.startsWith(prefix));
  if (!found) throw new Error(`complianceContent: no standard starts with "${prefix}"`);
  return found.code;
};

export const CODES = {
  bis: codeStartingWith('BIS CRS'),
  cispr: codeStartingWith('CISPR 25'),
  iso: codeStartingWith('ISO 16750'),
  medical: codeStartingWith('IEC 60601'),
  mil810: codeStartingWith('MIL-STD-810'),
  mil461: codeStartingWith('MIL-STD-461'),
  it: codeStartingWith('IEC 62368'),
  household: codeStartingWith('IEC 60335'),
  ip: codeStartingWith('IEC 60529'),
  ce: codeStartingWith('CE Marking'),
  fcc: codeStartingWith('FCC Part 15'),
} as const;

export const SHORT_CODE: Readonly<Record<string, string>> = {
  [CODES.bis]: 'BIS CRS',
  [CODES.cispr]: 'CISPR 25',
  [CODES.iso]: 'ISO 16750',
  [CODES.medical]: 'IEC 60601',
  [CODES.mil810]: 'MIL-STD-810',
  [CODES.mil461]: 'MIL-STD-461',
  [CODES.it]: 'IEC 62368-1',
  [CODES.household]: 'IEC 60335',
  [CODES.ip]: 'IEC 60529',
  [CODES.ce]: 'CE Marking',
  [CODES.fcc]: 'FCC Part 15',
};

export const STANDARDS: readonly ComplianceStandard[] = COMPLIANCE_STANDARDS;
export const CATEGORIES: readonly string[] = Array.from(new Set(COMPLIANCE_STANDARDS.map((s) => s.category)));
export const SECTORS: readonly SectorItem[] = INDUSTRY_SECTORS;

export const standardByCode = (code: string): ComplianceStandard | undefined =>
  COMPLIANCE_STANDARDS.find((s) => s.code === code);

/** URL slug for /standards/<slug>: the short code, lower-cased (e.g. "iec-62368-1"). */
export const standardSlug = (code: string): string =>
  (SHORT_CODE[code] ?? code)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const standardBySlug = (slug: string): ComplianceStandard | undefined =>
  COMPLIANCE_STANDARDS.find((s) => standardSlug(s.code) === slug);

export const standardAnchor = (code: string): string => `std-${COMPLIANCE_STANDARDS.findIndex((s) => s.code === code)}`;

/** True when a deliverable string makes an accreditation or certification claim that needs verifying. */
export const makesUnverifiedClaim = (text: string): boolean => /accredited|certificate|certification/i.test(text);

export type StageId = '03' | '04';

export interface LabStage {
  readonly id: StageId;
  readonly title: string;
  readonly where: string;
  readonly capabilities: readonly string[];
  readonly operator: string;
}

export const LAB_STAGES: Readonly<Record<StageId, LabStage>> = {
  '03': {
    id: '03',
    title: 'Environmental & Mechanical Testing',
    where: 'Shock and Vibration Lab · Lower Ground; Test & Certification · First floor',
    capabilities: [
      'Climatic chambers, -70°C to +180°C',
      '3.5-Ton shaker, 5 Hz – 3000 Hz',
      'IPX1–IPX8 and IP5X–IP6X ingress',
    ],
    operator: 'TÜV Rheinland India',
  },
  '04': {
    id: '04',
    title: 'EMI/EMC Testing & Validation',
    where: 'EMI EMC Lab · Second floor',
    capabilities: [
      '10m semi-anechoic chamber, 9 kHz – 40 GHz',
      '3 m turntable, 3,000 kg load',
      'Emissions and immunity testing',
    ],
    operator: 'TÜV Rheinland India',
  },
};

/** BIS CRS, CE Marking and IEC 60601 are deliberately absent: no documented facility match. */
export const STAGE_OF: Readonly<Record<string, StageId>> = {
  [CODES.it]: '03',
  [CODES.household]: '03',
  [CODES.ip]: '03',
  [CODES.iso]: '03',
  [CODES.mil810]: '03',
  [CODES.cispr]: '04',
  [CODES.mil461]: '04',
  [CODES.fcc]: '04',
};

/** Kind of testing each standard calls for, as described in its entry in konkData.ts. */
export const TEST_TYPES: Readonly<Record<string, readonly string[]>> = {
  [CODES.bis]: ['Safety'],
  [CODES.cispr]: ['Emissions', 'Immunity'],
  [CODES.iso]: ['Environmental'],
  [CODES.medical]: ['Safety', 'Immunity'],
  [CODES.mil810]: ['Environmental'],
  [CODES.mil461]: ['Emissions', 'Immunity'],
  [CODES.it]: ['Safety'],
  [CODES.household]: ['Safety'],
  [CODES.ip]: ['Ingress'],
  [CODES.ce]: ['Emissions', 'Immunity', 'Safety'],
  [CODES.fcc]: ['Emissions'],
};

export const SHORT_LAB: Readonly<Record<StageId, string>> = { '03': 'Environmental lab', '04': 'EMI/EMC lab' };

/**
 * Standards confirmed as inside MECF's accredited scope. Empty until the NABL scope document is on file;
 * add a code here only after checking it against that document.
 */
export const ACCREDITED_CODES: ReadonlySet<string> = new Set<string>();

export interface ProductFamily {
  readonly name: string;
  readonly codes: readonly string[];
  readonly limitedMapping?: boolean;
}

export const PRODUCT_FAMILIES: readonly ProductFamily[] = [
  { name: 'Consumer Electronics', codes: [CODES.bis, CODES.it, CODES.fcc, CODES.ce] },
  { name: 'IT and Audio-Visual Equipment', codes: [CODES.it, CODES.bis, CODES.fcc, CODES.ce] },
  { name: 'Automotive and EV Electronics', codes: [CODES.cispr, CODES.iso] },
  { name: 'Medical and Healthcare Electronics', codes: [CODES.medical] },
  { name: 'Military and Aerospace Equipment', codes: [CODES.mil810, CODES.mil461] },
  { name: 'Household and Industrial Appliances', codes: [CODES.household, CODES.ip] },
  { name: 'Electronic Components and Subassemblies', codes: [CODES.cispr], limitedMapping: true },
];

export const DEFAULT_FAMILY = 2;

/** Sector id -> standards. Sectors absent here have no standard mapping. */
export const SECTOR_STANDARDS: Readonly<Record<string, readonly string[]>> = {
  'electronic-manufacturers': [CODES.bis, CODES.ce, CODES.fcc],
  'automotive-ev': [CODES.cispr, CODES.iso],
  'medical-healthcare': [CODES.medical],
  'military-aerospace': [CODES.mil810, CODES.mil461],
  'it-audio-video': [CODES.it],
  'household-appliances': [CODES.household, CODES.ip],
};

export const DEFAULT_SECTOR = 'automotive-ev';

export interface JourneyStage {
  readonly num: string;
  readonly title: string;
  readonly description: string;
  readonly capabilities: readonly string[];
  readonly partnerName: string;
  readonly partnerLogo: string;
  readonly codes: readonly string[];
}

export const JOURNEY: readonly JourneyStage[] = [
  {
    num: '01',
    title: 'Virtual Prototyping & Design',
    description:
      'Simulation and design tools resolve electromagnetic, thermal and signal-integrity risk before copper is etched.',
    capabilities: [
      'Ansys Electronics Enterprise suite',
      'PCB, FPGA & EDA design tools',
      'Signal integrity verification',
    ],
    partnerName: '3D Engineering Automation',
    partnerLogo: ASSETS.partner3D,
    codes: [],
  },
  {
    num: '02',
    title: 'Pre-Compliance & RF Testing',
    description: 'Find and fix the EMI peak on the bench first, so the chamber slot confirms rather than debugs.',
    capabilities: ['Pre-compliance EMI testing', 'On-demand equipment rental', 'PCB, SMT and BGA soldering'],
    partnerName: 'Cyronics Instruments',
    partnerLogo: ASSETS.partnerCyronics,
    codes: [],
  },
  {
    num: '03',
    title: LAB_STAGES['03'].title,
    description: 'Thermal, ingress and vibration screening shows failures that only surface under real-world stress.',
    capabilities: LAB_STAGES['03'].capabilities,
    partnerName: LAB_STAGES['03'].operator,
    partnerLogo: ASSETS.partnerTuv,
    codes: [CODES.it, CODES.household, CODES.ip, CODES.iso, CODES.mil810],
  },
  {
    num: '04',
    title: LAB_STAGES['04'].title,
    description: 'A 10-metre semi-anechoic chamber for radiated and conducted emissions and immunity.',
    capabilities: LAB_STAGES['04'].capabilities,
    partnerName: LAB_STAGES['04'].operator,
    partnerLogo: ASSETS.partnerTuv,
    codes: [CODES.cispr, CODES.mil461, CODES.fcc],
  },
];

export interface InstitutionalDocument {
  readonly title: string;
  readonly description: string;
  readonly issuer: string;
  readonly type: string;
  readonly dateOrVersion: string;
  /** Linked file. The files currently in public/assets/docs are empty placeholders, so none is available. */
  readonly href: string;
  readonly isAvailable: boolean;
}

export const DOCUMENTS: readonly InstitutionalDocument[] = [
  {
    title: 'NABL Accreditation Certificate',
    description:
      'Covers electrical safety, climatic stress chambers, ingress protection and EMI/EMC 10m SAC testing scopes.',
    issuer: 'Issuing body to be confirmed',
    type: 'Accreditation certificate · PDF',
    dateOrVersion: 'Scope and validity: confirm with MECF',
    href: '/assets/docs/nabl-certificate.pdf',
    isAvailable: false,
  },
  {
    title: 'MeitY EMC Scheme Approval',
    description: 'Official approval letter under the Electronics Manufacturing Cluster (EMC) Scheme.',
    issuer: 'Ministry of Electronics & IT, New Delhi',
    type: 'Approval letter · PDF',
    dateOrVersion: 'Central Sanction · Dec 2017',
    href: '/assets/docs/meity-emc-approval.pdf',
    isAvailable: false,
  },
  {
    title: 'Certificate of Incorporation',
    description: 'Incorporation of MCCIA Electronic Cluster Foundation as a non-profit company.',
    issuer: 'Ministry of Corporate Affairs',
    type: 'Incorporation certificate · PDF',
    dateOrVersion: 'SPV · Oct 2017',
    href: '/assets/docs/section-8-incorporation.pdf',
    isAvailable: false,
  },
  {
    title: 'Statutory Disclosures Report',
    description: 'Annual statutory and compliance disclosures, open-access tariffs and environmental safety protocols.',
    issuer: 'Issuing body to be confirmed',
    type: 'Annual report · PDF',
    dateOrVersion: 'Governance & audit; period: confirm with MECF',
    href: '/assets/docs/statutory-compliance-report.pdf',
    isAvailable: false,
  },
];

export const HERO_STATS = {
  standards: COMPLIANCE_STANDARDS.length,
  categories: CATEGORIES.length,
  industries: INDUSTRY_SECTORS.length,
} as const;

/** Other standards in the same sector, then those used by the same product family. */
export function relatedStandards(code: string): readonly ComplianceStandard[] {
  const own = standardByCode(code);
  const sameSector = COMPLIANCE_STANDARDS.filter((s) => s.category === own?.category);
  const sameFamily = PRODUCT_FAMILIES.filter((f) => f.codes.includes(code))
    .flatMap((f) => f.codes)
    .map(standardByCode)
    .filter((s): s is ComplianceStandard => s !== undefined);
  return Array.from(new Set([...sameSector, ...sameFamily]))
    .filter((s) => s.code !== code)
    .slice(0, 4);
}

export interface Applicability {
  readonly families: readonly string[];
  readonly industries: readonly string[];
}

/** Product families and industries that the project data links to a standard. Empty lists mean no verified link. */
export function applicabilityOf(code: string): Applicability {
  return {
    families: PRODUCT_FAMILIES.filter((f) => f.codes.includes(code)).map((f) => f.name),
    industries: INDUSTRY_SECTORS.filter((s) => SECTOR_STANDARDS[s.id]?.includes(code)).map((s) => s.title),
  };
}
