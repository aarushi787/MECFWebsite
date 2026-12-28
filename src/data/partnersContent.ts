// Content for the Operating Partners page. Names, roles and descriptions come from
// konkData.ts (PARTNER_PROFILES, OPERATED_AND_SUPPORTED_BY) and the floor directory sign
// at the MECF entrance. Nothing here asserts an accreditation, certification, client or
// capability that is not already in the source data.
import { ASSETS, PARTNER_PROFILES } from './konkData';
import type { StageNumber } from './servicesContent';

export type PartnerId = 'mccia' | 'meity' | 'tuv' | 'cyronics' | 'd3';

export interface ConsortiumPartner {
  readonly id: PartnerId;
  readonly number: '01' | '02' | '03' | '04' | '05';
  /** Short name used in the directory, tabs and the diagram. */
  readonly name: string;
  /** Full legal or formal name used on the profile. */
  readonly fullName: string;
  readonly role: string;
  readonly logo: string;
  /** Source PNGs carry different transparent padding; this evens out their visual size. */
  readonly logoScale: number;
  readonly photo: string;
  readonly photoPosition: string;
  readonly photoCaption: string;
  readonly description: string;
  readonly contributions: readonly string[];
  readonly stages: readonly StageNumber[];
}

export const PARTNERS: readonly ConsortiumPartner[] = [
  {
    id: 'tuv',
    number: '01',
    name: 'TÜV Rheinland India',
    fullName: 'TÜV Rheinland (India) Pvt. Ltd.',
    role: 'Primary TIC Operating Partner · Testing & Certification',
    logo: ASSETS.partnerTuv,
    logoScale: 1.5,
    photo: ASSETS.climaticChambers,
    photoPosition: '40% 50%',
    photoCaption: 'Walk-in climatic chambers, MECF Pune',
    description:
      'Global testing, inspection and certification organisation. Operates MECF’s 10m Semi-Anechoic Chamber and the Electrical Safety & Environmental Testing Laboratories.',
    contributions: [
      '10m Semi-Anechoic EMI/EMC Chamber (9 kHz – 40 GHz)',
      'Walk-in climatic chambers (-70°C to +180°C) & IP68 ingress tanks',
      '3.5-Ton electrodynamic vibration & mechanical shock testing',
      'Product safety testing (IEC 60601, 62368, 60335)',
    ],
    stages: ['03', '04'],
  },
  {
    id: 'cyronics',
    number: '02',
    name: 'Cyronics Instruments',
    fullName: 'Cyronics Instruments Pvt. Ltd.',
    role: 'Test & Measurement Equipment, Debugging & Rental Partner',
    logo: ASSETS.partnerCyronics,
    logoScale: 1.35,
    photo: ASSETS.rfInstrumentation,
    photoPosition: '60% 50%',
    photoCaption: 'Test & measurement bench, MECF Pune',
    description:
      'Powers MECF’s pre-compliance and diagnostic bench, giving hardware teams access to measurement instruments and rental fixtures.',
    contributions: [
      'Pre-compliance EMI/RF troubleshooting',
      'Near-field probe diagnostic workstations',
      'Precision test & measurement bench rentals',
      'PCB, SMT and BGA soldering & rework',
    ],
    stages: ['02'],
  },
  {
    id: 'd3',
    number: '03',
    name: '3D Engineering Automation',
    fullName: '3D Engineering Automation LLP',
    role: 'Design, CAE Simulation, CAD/CAM & PLM Operating Partner',
    logo: ASSETS.partner3D,
    logoScale: 1.7,
    photo: ASSETS.designPrototype,
    photoPosition: '50% 20%',
    photoCaption: 'Design Centre, Ground floor',
    description:
      'Bridges physical testing with virtual simulation: electromagnetic fields, thermal dissipation and structural stress modelled before fabrication.',
    contributions: [
      '3D electromagnetic field & RF simulation',
      'PCB signal & power integrity modelling',
      'Multiphysics thermal analysis & CFD',
      'Ansys Electronics Enterprise suite',
    ],
    stages: ['01'],
  },
  {
    id: 'mccia',
    number: '04',
    name: 'MCCIA',
    fullName: 'Mahratta Chamber of Commerce, Industries and Agriculture',
    role: 'Founding Promoter, Industry Custodian & Section 8 SPV',
    logo: ASSETS.institutionalMccia,
    logoScale: 1.3,
    photo: ASSETS.facilityEntrance,
    photoPosition: '30% 30%',
    photoCaption: 'MECF entrance signage',
    description:
      'MCCIA incorporated MECF as a Section 8 organisation. It is the promoter and provides strategic governance of the SPV.',
    contributions: [
      'Promoter & strategic governance of the MECF SPV',
      'Land grant & founding capital contribution',
      'Industry-academia interface & cluster development',
    ],
    stages: [],
  },
  {
    id: 'meity',
    number: '05',
    name: 'MeitY & Government of Maharashtra',
    fullName: 'Ministry of Electronics & IT and the Government of Maharashtra',
    role: 'Government Sponsor & National Cluster Scheme Authority',
    logo: ASSETS.institutionalMeity,
    logoScale: 1,
    photo: ASSETS.facilityExterior,
    photoPosition: '12% 35%',
    photoCaption: 'MECF building, MIDC Bhosari, Pune',
    description:
      'MECF is a designated Common Facility Centre supported under the Electronics Manufacturing Cluster (EMC) Scheme by the Ministry of Electronics & IT, along with the Directorate of Industries, Government of Maharashtra.',
    contributions: [
      'EMC Scheme grant & infrastructure capital funding',
      'Designation as a regional Common Facility Centre',
      'Public-private partnership framework',
    ],
    stages: [],
  },
];

export const PARTNER_BY_ID: Readonly<Record<PartnerId, ConsortiumPartner>> = Object.fromEntries(
  PARTNERS.map((p) => [p.id, p]),
) as Record<PartnerId, ConsortiumPartner>;

/** Consortium partner id -> id of the same organisation in PARTNER_PROFILES (konkData.ts). */
const PROFILE_ID: Readonly<Record<PartnerId, string>> = {
  tuv: 'tuv',
  cyronics: 'cyronics',
  d3: '3d-eng',
  mccia: 'mccia',
  meity: 'meity-gom',
};

/** Areas of expertise and scope for a partner, from its detailed profile. Empty if no profile exists. */
export function competenciesOf(partner: ConsortiumPartner): readonly string[] {
  return PARTNER_PROFILES.find((p) => p.id === PROFILE_ID[partner.id])?.scope ?? [];
}

export interface JourneyStage {
  readonly n: StageNumber;
  readonly title: string;
  /** Short label for the ecosystem diagram. */
  readonly shortTitle: string;
  readonly description: string;
  readonly capabilities: readonly string[];
  readonly partnerIds: readonly PartnerId[];
  readonly where: string;
}

export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    n: '01',
    title: 'Virtual Prototyping & Design',
    shortTitle: 'Design & CAE Simulation',
    description:
      'Simulation and design tools resolve electromagnetic, thermal and signal-integrity risk before copper is etched.',
    capabilities: [
      'Ansys Electronics Enterprise suite',
      'PCB, FPGA & EDA design tools',
      'Signal integrity verification',
    ],
    partnerIds: ['d3'],
    where: 'Design Centre · Ground floor',
  },
  {
    n: '02',
    title: 'Pre-Compliance & RF Testing',
    shortTitle: 'Pre-Compliance & Debugging',
    description: 'Find and fix the EMI peak on the bench first, so the paid chamber slot confirms rather than debugs.',
    capabilities: ['Pre-compliance EMI testing', 'On-demand equipment rental', 'PCB, SMT and BGA soldering'],
    partnerIds: ['cyronics'],
    where: 'Test and Measurement Lab · Ground floor',
  },
  {
    n: '03',
    title: 'Environmental & Mechanical Testing',
    shortTitle: 'Safety & Environmental Testing',
    description: 'Thermal, ingress and vibration screening shows failures that only surface under real-world stress.',
    capabilities: [
      'Climatic chambers, -70°C to +180°C',
      '3.5-Ton shaker, 5 Hz – 3000 Hz',
      'IPX1–IPX8 and IP5X–IP6X ingress',
    ],
    partnerIds: ['tuv'],
    where: 'Shock and Vibration Lab · Lower Ground; Test & Certification · First floor',
  },
  {
    n: '04',
    title: 'EMI/EMC Testing & Validation',
    shortTitle: '10m Semi-Anechoic EMI/EMC Chamber',
    description: 'A 10-metre semi-anechoic chamber for radiated and conducted emissions and immunity.',
    capabilities: ['9 kHz – 40 GHz', '3 m turntable, 3,000 kg load', 'Emissions and immunity testing'],
    partnerIds: ['tuv'],
    where: 'EMI EMC Lab · Second floor',
  },
];

/** "03 Environmental & Mechanical Testing" style label for a service stage number. */
export function stageLabel(stageNumber: StageNumber): string {
  const stage = JOURNEY_STAGES.find((s) => s.n === stageNumber);
  return stage ? `${stage.n} ${stage.title}` : stageNumber;
}
