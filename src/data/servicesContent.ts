// Content for the Services page. Every value is taken from konkData.ts
// (TESTING_VERTICALS, CHAMBER_SPECS, COMPLIANCE_STANDARDS) or from the floor
// directory sign at the MECF entrance. No turnaround times, prices or booking
// promises appear here by design.
import { CHAMBER_SPECS, COMPLIANCE_STANDARDS, type ChamberSpec } from './konkData';

export type StageNumber = '01' | '02' | '03' | '04';

export interface CapabilityGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface StageMeta {
  readonly n: StageNumber;
  readonly sectionId: string;
  readonly title: string;
  readonly operator: string;
  readonly location: string;
  readonly lead: string;
  readonly enquiryLabel: string;
  readonly enquiryNote: string;
}

export const STAGES: readonly StageMeta[] = [
  {
    n: '01',
    sectionId: 'stage-design',
    title: 'Virtual Prototyping & Design',
    operator: '3D Engineering Automation LLP',
    location: 'Design Centre · Ground floor',
    lead: 'Resolve electromagnetic, thermal and signal-integrity risk in simulation, before a layer of copper is etched.',
    enquiryLabel: 'Enquire about design support',
    enquiryNote: 'Testing enquiry for: Design Centre Vertical',
  },
  {
    n: '02',
    sectionId: 'stage-measurement',
    title: 'Pre-Compliance & RF Testing',
    operator: 'Cyronics Instruments Pvt Ltd',
    location: 'Test & Measurement Lab · Ground floor',
    lead: 'Find and fix the EMI peak on the bench first, so the paid chamber slot is spent on confirmation, not debugging.',
    enquiryLabel: 'Enquire about pre-compliance',
    enquiryNote: 'Testing enquiry for: Test & Measurement Vertical',
  },
  {
    n: '03',
    sectionId: 'stage-environmental',
    title: 'Environmental & Mechanical Testing',
    operator: 'TÜV Rheinland India',
    location: 'Shock & Vibration Lab · Lower Ground; Test & Certification · First floor',
    lead: 'Thermal, ingress and vibration screening shows the failures that only surface under real-world stress, while a bench fix is still cheap.',
    enquiryLabel: 'Enquire about environmental testing',
    enquiryNote: 'Testing enquiry for: Test & Certification Vertical',
  },
  {
    n: '04',
    sectionId: 'stage-emc',
    title: 'EMI/EMC Testing & Validation',
    operator: 'EMI / EMC Facility (TÜV Rheinland)',
    location: 'EMI EMC Lab · Anechoic Chamber · Second floor',
    lead: 'A 10-metre semi-anechoic chamber for radiated and conducted emissions and immunity, close to where the product was designed.',
    enquiryLabel: 'Enquire about EMI/EMC testing',
    enquiryNote: 'Testing enquiry for: EMI / EMC 10m Anechoic Chamber',
  },
];

export const STAGE_GROUPS: Record<StageNumber, readonly CapabilityGroup[]> = {
  '01': [
    { label: 'Simulation', items: ['Ansys Electronic Enterprises suite', '3D electromagnetic simulation', 'Signal integrity verification'] },
    { label: 'Design tools', items: ['PCB design tools', 'FPGA design tools & EDA toolchains', 'Embedded development tools'] },
    { label: 'Bench hardware', items: ['DMM, DSO, benchtop DMM', 'Programmable power supplies', 'Soldering stations & prototype verification'] },
  ],
  '02': [
    { label: 'Pre-compliance', items: ['Pre-compliance EMI testing', 'Diagnostic probing', 'Customised R&D bench test solutions'] },
    { label: 'Instrumentation', items: ['Advanced measurement instrumentation', 'On-demand equipment rental', 'Solar simulation & environmental monitoring'] },
    { label: 'Build & rework', items: ['PCB soldering', 'SMT soldering', 'BGA soldering & rework'] },
  ],
  '03': [
    { label: 'Environmental', items: ['Climatic chambers, 10%–98% RH', 'Environmental stress screening'] },
    { label: 'Ingress & safety', items: ['IPX1–IPX8 water, IP5X–IP6X dust', 'Product safety: IEC 60950-1, 61010-1, 62368-1, 60335-1', 'Photometry testing'] },
    { label: 'Mechanical', items: ['3.5-Ton shaker, 5 Hz – 3000 Hz', 'Mechanical shock'] },
  ],
  '04': [
    { label: 'Emissions', items: ['Radiated emissions', 'Conducted emissions', 'Harmonic current emissions', 'Flicker emissions'] },
    {
      label: 'Immunity',
      items: ['Radiated immunity', 'ESD', 'EFT & surge immunity', 'Magnetic field immunity', '3-phase voltage dips & interruptions', 'Automotive transient system'],
    },
  ],
};

/** Verified specification rows for stage 03, straight from CHAMBER_SPECS. */
const STAGE_THREE_SPEC_IDS = ['climatic', 'shaker', 'ip68'] as const;
export const STAGE_THREE_SPECS: readonly ChamberSpec[] = STAGE_THREE_SPEC_IDS.flatMap((id) => {
  const spec = CHAMBER_SPECS.find((c) => c.id === id);
  return spec ? [spec] : [];
});

/** Verified headline figures for stage 04 (10m chamber details in TESTING_VERTICALS). */
export const STAGE_FOUR_SPECS: readonly { label: string; value: string }[] = [
  { label: 'Frequency range', value: '9 kHz – 40 GHz' },
  { label: 'Turntable', value: '3 m, 3,000 kg load' },
  { label: 'Antenna mast', value: '1 m – 4 m' },
  { label: 'Chamber', value: 'Ferrite tiles & hybrid absorbers' },
];

/** Standards shown on Services: codes only, sourced from the compliance data. */
export const STANDARD_CODES: readonly string[] = COMPLIANCE_STANDARDS.map((s) => s.code);

export interface FloorEntry {
  readonly name: string;
  readonly rooms: readonly string[];
  /** Marker position over mecf-entrance.jpg, in percent. */
  readonly topPct: number;
}

/** Exactly as listed on the entrance directory sign. */
export const FLOORS: readonly FloorEntry[] = [
  { name: 'Lower Ground', rooms: ['Reception', 'Parking', 'Shock and Vibration Lab'], topPct: 53.5 },
  { name: 'Ground', rooms: ['MECF Office', 'Test and Measurement Lab', 'Design Center'], topPct: 61 },
  { name: 'First', rooms: ['Test and Certification'], topPct: 69 },
  { name: 'Second', rooms: ['EMI EMC Lab', 'Anechoic Chamber', 'Training Rooms'], topPct: 75.5 },
];
