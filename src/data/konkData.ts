export interface TunnelPlane {
  id: string;
  image: string;
  caption: string;
  xVw: number;
  yVh: number;
  zStart: number;
  ryDeg: number;
  rxDeg: number;
  scale: number;
  fromPct: number;
  toPct: number;
}

export interface TunnelMark {
  id: string;
  kicker: string;
  title: string;
  description: string;
  fromPct: number;
  toPct: number;
}

export interface TunnelValue {
  num: string;
  title: string;
  body: string;
  side: 'left' | 'right';
  fromPct: number;
  toPct: number;
}

export interface SectorItem {
  id: string;
  index: string;
  title: string;
  standards: string;
  category: string;
  image: string;
  summary: string;
  scope: string[];
  riskNote: string;
}

export interface TestingVertical {
  id: 'safety' | 'emc' | 'measurement' | 'simulation';
  index: string;
  title: string;
  partner: string;
  blurb: string;
  image: string;
  imageAlt: string;
  platforms: string[];
  details: string[];
  riskNote: string;
  expertContact: 'ketan' | 'vardhaman';
}

export interface FacilityHighlight {
  id: string;
  title: string;
  floor: string;
  metric: string;
  orientation: 'portrait' | 'landscape';
  image: string;
  summary: string;
}

export interface AdvantageCard {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
}

export interface ChamberSpec {
  id: string;
  name: string;
  rangeLabel: string;
  rangeValue: string;
  standards: string;
  turnaround: string;
  partner: string;
  description: string;
}

export const ASSETS = {
  logo: '/assets/images/icons/MECFLOGO.png',
  anechoicChamber: '/assets/images/facility/anechoic-chamber.jpg',
  emiEmcLab: '/assets/images/facility/emi-emc-lab.jpg',
  vibrationShaker: '/assets/images/facility/shock-vibration-lab.jpg',
  climaticChambers: '/assets/images/facility/environmental-chambers.jpg',
  rfInstrumentation: '/assets/images/facility/smt-line.jpg',
  designPrototype: '/assets/images/facility/design-prototype-center.jpg',
  facilityExterior: '/assets/images/facility/mecf-building-exterior.jpg',
  facilityEntrance: '/assets/images/facility/mecf-entrance.jpg',
  tuvRheinland: '/assets/images/facility/TUV-Rheinland.jpg',
  floorDirectory: '/assets/images/facility/mecf-floor-directory.jpg',
  signboard: '/assets/images/facility/mecf-signboard.jpg',
  teamMeet: '/assets/images/clients/team-meet.jpg',
  teamDiscussion: '/assets/images/clients/team-discussion.jpg',
  partnerTuv: '/assets/images/partners/tuv-rheinland-logo.png',
  partnerCyronics: '/assets/images/partners/cyronics-logo.png',
  partner3D: '/assets/images/partners/3d-engineering-logo.png',
  institutionalMeity: '/assets/images/institutional/meity-emblem.png',
  institutionalMaharashtra: '/assets/images/institutional/maharashtra-emblem.png',
  institutionalMccia: '/assets/images/institutional/mccia-logo.png',
};

export const TUNNEL_PLANES: TunnelPlane[] = [
  {
    id: 'p1',
    image: ASSETS.anechoicChamber,
    caption: '10m Semi-Anechoic Chamber for 9 kHz to 40 GHz radiated EMI/EMC testing',
    xVw: -36,
    yVh: -12,
    zStart: -1200,
    ryDeg: 22,
    rxDeg: -4,
    scale: 1.15,
    fromPct: 0,
    toPct: 16,
  },
  {
    id: 'p2',
    image: ASSETS.vibrationShaker,
    caption: '3.5-Ton electrodynamic vibration shaker and shock test lab',
    xVw: 35,
    yVh: 13,
    zStart: -2200,
    ryDeg: -24,
    rxDeg: 4,
    scale: 1.08,
    fromPct: 2,
    toPct: 22,
  },
  {
    id: 'p3',
    image: ASSETS.climaticChambers,
    caption: 'Walk-in environmental and climatic test chambers (-70°C to +180°C)',
    xVw: -34,
    yVh: 14,
    zStart: -3400,
    ryDeg: 24,
    rxDeg: 3,
    scale: 1.04,
    fromPct: 8,
    toPct: 30,
  },
  {
    id: 'p4',
    image: ASSETS.rfInstrumentation,
    caption: 'High-frequency spectrum analyzers and pre-compliance RF debugging',
    xVw: 34,
    yVh: -12,
    zStart: -4600,
    ryDeg: -22,
    rxDeg: -3,
    scale: 1.12,
    fromPct: 16,
    toPct: 40,
  },
  {
    id: 'p5',
    image: ASSETS.facilityExterior,
    caption: 'MECF Common Facility Centre at MIDC Bhosari, Pune',
    xVw: -36,
    yVh: -14,
    zStart: -5800,
    ryDeg: 25,
    rxDeg: 4,
    scale: 1.15,
    fromPct: 26,
    toPct: 52,
  },
  {
    id: 'p6',
    image: ASSETS.anechoicChamber,
    caption: 'NABL-accredited EMI/EMC compliance per IEC, CISPR, MIL-STD and BIS',
    xVw: 35,
    yVh: 14,
    zStart: -7000,
    ryDeg: -24,
    rxDeg: 3,
    scale: 1.05,
    fromPct: 36,
    toPct: 62,
  },
  {
    id: 'p7',
    image: ASSETS.vibrationShaker,
    caption: 'Automotive, EV, Defence and Aerospace mechanical stress validation',
    xVw: -34,
    yVh: 13,
    zStart: -8200,
    ryDeg: 22,
    rxDeg: -3,
    scale: 1.12,
    fromPct: 48,
    toPct: 74,
  },
  {
    id: 'p8',
    image: ASSETS.climaticChambers,
    caption: 'Thermal cycling, humidity, IP68 immersion and ingress verification',
    xVw: 34,
    yVh: -13,
    zStart: -9400,
    ryDeg: -25,
    rxDeg: 4,
    scale: 1.16,
    fromPct: 60,
    toPct: 86,
  },
  {
    id: 'p9',
    image: ASSETS.rfInstrumentation,
    caption: 'Cyronics Instruments & 3D Engineering Automation test capabilities',
    xVw: -34,
    yVh: -10,
    zStart: -10600,
    ryDeg: 20,
    rxDeg: -3,
    scale: 1.1,
    fromPct: 72,
    toPct: 95,
  },
];

export const TUNNEL_MARKS: TunnelMark[] = [
  {
    id: 'm',
    kicker: 'Pillar M · Core Acronym Framework',
    title: 'Maximising Potential',
    description:
      'Maximising the growth potential of the regional electronics ecosystem.',
    fromPct: 9,
    toPct: 23,
  },
  {
    id: 'e',
    kicker: 'Pillar E · World-Class Infrastructure',
    title: 'Enabling Innovation',
    description:
      'Enabling innovations through comprehensive, world-class testing and certification services.',
    fromPct: 28,
    toPct: 43,
  },
  {
    id: 'c',
    kicker: 'Pillar C · Under One Roof',
    title: 'Competitive & Faster',
    description:
      'Competitive and faster testing & certification services under one roof at MIDC Bhosari, Pune.',
    fromPct: 48,
    toPct: 63,
  },
  {
    id: 'f',
    kicker: 'Pillar F · MSME & Startup Empowerment',
    title: 'Facilitating Industry',
    description:
      'Helping MSMEs, startups and OEMs reduce product development cost and time.',
    fromPct: 67,
    toPct: 82,
  },
];

export const TUNNEL_VALUES: TunnelValue[] = [
  {
    num: '01',
    title: '10m SAC · 40 GHz',
    body: 'Up to 40 GHz radiated & conducted EMI/EMC testing operated with TÜV Rheinland.',
    side: 'left',
    fromPct: 18,
    toPct: 30,
  },
  {
    num: '02',
    title: 'IP68 & Climatic',
    body: 'Walk-in climatic chambers (-70°C to +180°C) and ingress protection testing.',
    side: 'right',
    fromPct: 37,
    toPct: 49,
  },
  {
    num: '03',
    title: '3.5T Vibration',
    body: '3.5-Ton electrodynamic vibration shaker tables for shock and ruggedization.',
    side: 'left',
    fromPct: 56,
    toPct: 68,
  },
  {
    num: '04',
    title: 'Pay-Per-Use',
    body: 'Non-profit pricing, open to every industry on a pay-per-use basis. No membership required.',
    side: 'right',
    fromPct: 73,
    toPct: 85,
  },
];

export const INDUSTRY_SECTORS: SectorItem[] = [
  {
    id: 'electronic-manufacturers',
    index: '01 / 10',
    title: 'Electronic Manufacturers',
    standards: 'BIS CRS · CE · FCC',
    category: 'OEMs & ODMs',
    image: ASSETS.anechoicChamber,
    summary:
      'Tier-1 OEMs and ODMs requiring fast-track BIS CRS, CE, and FCC regulatory testing with NABL-accredited export validity.',
    scope: ['10m SAC Radiated', 'Safety Verification'],
    riskNote: 'Shipment holds or customs rejection when BIS CRS, CE, or FCC paperwork is incomplete at export.',
  },
  {
    id: 'rd-teams',
    index: '02 / 10',
    title: 'R&D Teams & Labs',
    standards: 'Pre-Compliance · Thermal',
    category: 'Engineering Verification',
    image: ASSETS.rfInstrumentation,
    summary:
      'Design verification, thermal stress debugging, and pre-compliance testing during prototype phases before formal type approval.',
    scope: ['Pre-Compliance Debugging', 'Thermal Profiling', 'On-Site Support', 'Pay-Per-Use'],
    riskNote: 'Discovering a radiated-emissions or thermal failure only after enclosure tooling is already cut.',
  },
  {
    id: 'automotive-ev',
    index: '03 / 10',
    title: 'Automotive & EV',
    standards: 'CISPR 25 · ISO 16750',
    category: 'Mobility Electronics',
    image: ASSETS.vibrationShaker,
    summary:
      'Automotive electronics, Battery Management Systems (BMS), dashboard clusters, and motor controllers tested to CISPR 25 and ISO 16750.',
    scope: ['BMS Validation', '3.5T Vibration'],
    riskNote: 'HV inverter switching noise coupling into CAN/LIN buses, or failing homologation on vibration.',
  },
  {
    id: 'medical-healthcare',
    index: '04 / 10',
    title: 'Medical & Healthcare',
    standards: 'IEC 60601-1',
    category: 'Clinical & Diagnostic',
    image: ASSETS.climaticChambers,
    summary:
      'IEC 60601-1 safety and EMC certification for patient monitoring, diagnostic devices, and clinical instrumentation.',
    scope: ['Medical EMC', 'Leakage & Isolation', 'NABL Reports'],
    riskNote: 'RF interference disrupting life-critical sensor accuracy in a clinical environment.',
  },
  {
    id: 'military-aerospace',
    index: '05 / 10',
    title: 'Military & Aerospace',
    standards: 'MIL-STD-810G · 461 · JSS 55555',
    category: 'Defence Ruggedization',
    image: ASSETS.vibrationShaker,
    summary:
      'High-reliability ruggedization per MIL-STD-810G, MIL-STD-461, and JSS 55555 environmental and EMI standards.',
    scope: ['Shock & Extreme Temp'],
    riskNote: 'High-frequency susceptibility or mechanical resonance failure discovered under mission shock.',
  },
  {
    id: 'startups-incubators',
    index: '06 / 10',
    title: 'Startups & Incubators',
    standards: 'Pay-Per-Use · Zero Capex',
    category: 'Hardware Founders',
    image: ASSETS.facilityExterior,
    summary:
      'Cost-effective pay-per-use testing access without massive capital investment in proprietary lab chambers.',
    scope: ['Chamber Hour Booking', 'Open to All Industry', 'Fast Turnaround'],
    riskNote: 'Burning seed runway on overseas shipping and repeated third-party re-test fees.',
  },
  {
    id: 'academic-research',
    index: '07 / 10',
    title: 'Academic & Research Institutes',
    standards: 'Applied R&D · PhD',
    category: 'Indigenous Innovation',
    image: ASSETS.rfInstrumentation,
    summary:
      'Support for applied research, PhD investigations, and indigenous product development programs.',
    scope: ['RF Measurement', 'CAE Simulation', 'Prototype Verification', 'Research Grants'],
    riskNote: 'Lack of calibrated anechoic validation delaying grant milestones or publication deadlines.',
  },
  {
    id: 'it-audio-video',
    index: '08 / 10',
    title: 'IT & Audio-Video',
    standards: 'IEC 62368-1',
    category: 'Consumer & Networking',
    image: ASSETS.anechoicChamber,
    summary:
      'IEC 62368-1 compliance for consumer electronics, networking gear, computing peripherals, and displays.',
    scope: ['Conducted Emissions', 'ESD & Surge', 'Safety Testing'],
    riskNote: 'High-speed bus clock harmonics exceeding Class B residential conducted-emission limits.',
  },
  {
    id: 'household-appliances',
    index: '09 / 10',
    title: 'Household Appliances',
    standards: 'IEC 60335 · IP68',
    category: 'Consumer White Goods',
    image: ASSETS.climaticChambers,
    summary:
      'IEC 60335 compliance covering safety, ingress protection, and power efficiency for consumer white goods.',
    scope: ['Thermal Cycling', 'Power Efficiency'],
    riskNote: 'Inverter-motor harmonics or power-line flicker failing Indian and export grid norms.',
  },
  {
    id: 'lab-test-measurement',
    index: '10 / 10',
    title: 'Lab Test & Measurement',
    standards: 'Calibration · Rental',
    category: 'Cyronics Partner',
    image: ASSETS.rfInstrumentation,
    summary:
      'Rental instrumentation and calibration services to elevate lab testing precision and accelerate debugging.',
    scope: ['Solar Simulation', 'Pre-Compliance'],
    riskNote: 'Measurement drift from uncalibrated bench instruments masking a real design fault.',
  },
];

export const TESTING_VERTICALS: TestingVertical[] = [
  {
    id: 'safety',
    index: '01',
    title: 'Test & Certification Vertical',
    partner: 'Partner: TÜV Rheinland India',
    blurb:
      'Comprehensive electrical product safety testing, IP rating (IPX1-IPX8 water & IP5X-IP6X dust), environmental stress screening, photometry, and 3.5-Ton electrodynamic shaker vibration testing.',
    image: ASSETS.climaticChambers,
    imageAlt: 'Row of environmental and climatic test chambers operated with TÜV Rheinland India',
    platforms: ['IEC 60950 / 61010 / 62368 / 60335', 'IPX1–IPX8 & IP5X–IP6X', '3.5T Vibration Shaker', 'Photometry Lab'],
    details: [
      'Product Safety (IEC 60950-1, IEC 61010-1, IEC 62368-1, IEC 60335-1)',
      'Climatic Environmental Chambers (-70°C to +180°C, 10%–98% RH)',
      'Ingress Protection IPX1–IPX8 (Water Drip/Spray/Immersion) and IP5X/IP6X (Dust Chamber)',
      '3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz) & Mechanical Shock',
      'Photometry Testing & Electrical Safety & Reliability Lab',
    ],
    riskNote:
      'Skipping climatic and vibration screening lets thermal-cycle solder fatigue or resonance failures surface only after tooling is locked — forcing a field recall instead of a bench fix.',
    expertContact: 'ketan',
  },
  {
    id: 'emc',
    index: '02',
    title: 'EMI / EMC 10m Anechoic Chamber',
    partner: 'Partner: EMI / EMC Facility (TÜV Rheinland)',
    blurb:
      'World-class 10-Metre Semi-Anechoic Chamber for radiated emissions, radiated immunity, 3-phase voltage dips & interruptions, harmonics, flicker, ESD, and automotive transient systems.',
    image: ASSETS.anechoicChamber,
    imageAlt: 'Inside the MECF 10m Semi-Anechoic EMI/EMC Chamber',
    platforms: ['9 kHz to 40 GHz', 'Ferrite Tiles & Hybrid Absorbers', '3m / 3,000 kg Turntable', 'Automotive Transients'],
    details: [
      '10-Metre Semi-Anechoic Chamber with ferrite tiles and hybrid absorbers (9 kHz to 40 GHz)',
      'Automated 3-metre heavy-duty turntable (3,000 kg load capacity) & 1m–4m antenna mast',
      '3 PH Voltage Dips & Interruptions, Harmonic Current Emissions, Flicker Emissions',
      'Electrostatic Discharge (ESD), Magnetic Field Immunity, EFT & Surge Immunity',
      'Automotive Transient System & Radiated / Conducted Susceptibility',
    ],
    riskNote:
      'Shipping a design that has never seen a chamber risks a CE/FCC/BIS CRS failure after certification is booked overseas — a 4–6 month re-test queue instead of a same-week local retest.',
    expertContact: 'ketan',
  },
  {
    id: 'measurement',
    index: '03',
    title: 'Test & Measurement Vertical',
    partner: 'Partner: Cyronics Instruments Private Limited',
    blurb:
      'High-performance RF instrument access, pre-compliance EMI testing, customized test solutions, solar simulation & monitoring, and PCB, SMT & BGA soldering.',
    image: ASSETS.rfInstrumentation,
    imageAlt: 'Test & Measurement bench and precision RF instrumentation operated with Cyronics Instruments',
    platforms: ['RF Instrument Rental', 'Pre-Compliance EMI Probing', 'Solar Simulation', 'SMT & BGA Rework'],
    details: [
      'Advanced Measurement Instrumentation & On-Demand Equipment Rental',
      'Pre-Compliance Testing for EMI & Diagnostic Probing',
      'Customized Test Solutions for R&D Bench Setups',
      'Solar Simulation and Environmental Monitoring',
      'PCB Soldering, SMT Soldering & BGA Soldering / Rework Capabilities',
    ],
    riskNote:
      'Paying for a formal chamber slot before pre-compliance debugging means every board respin to fix an EMI peak burns a second paid booking — find and fix the peak on the bench first.',
    expertContact: 'vardhaman',
  },
  {
    id: 'simulation',
    index: '04',
    title: 'Design Centre Vertical',
    partner: 'Partner: 3D Engineering Automation LLP',
    blurb:
      'Advanced Ansys Electronics Enterprise suite simulation, 3D EM analysis, PCB & FPGA design tools, EDA tools, embedded development tools, and benchtop hardware instruments.',
    image: ASSETS.facilityExterior,
    imageAlt: 'MECF Common Facility Centre housing the Design & Simulation Centre',
    platforms: ['Ansys Electronics Enterprise', '3D EM Simulation', 'PCB / FPGA / EDA Tools', 'Hardware Bench Instruments'],
    details: [
      'Ansys Electronics Enterprise Suite & 3D Electromagnetic Simulation',
      'PCB Design Tools, FPGA Design Tools & EDA Toolchains',
      'Embedded Development Tools & Signal Integrity Verification',
      'Hardware Tools & Equipment: DMM, DSO, Benchtop DMM, Programmable Power Supplies',
      'Soldering Stations & Prototype Design Verification',
    ],
    riskNote:
      'Committing to a board layout without EM/thermal simulation risks discovering a current-loop or hotspot issue only after copper is etched — a far costlier fix than a simulation pass.',
    expertContact: 'vardhaman',
  },
];

export const FACILITY_HIGHLIGHTS: FacilityHighlight[] = [
  {
    id: 'floor-1',
    title: 'Shock & Vibration Lab',
    floor: 'Lower Ground · MECF Pune',
    metric: '3.5T Shaker',
    orientation: 'landscape',
    image: ASSETS.vibrationShaker,
    summary: 'Electrodynamic vibration shaker and climatic test infrastructure testing ruggedization to MIL-STD-810G, ISO 16750, and JSS 55555.',
  },
  {
    id: 'floor-2',
    title: 'Environmental Test Chambers',
    floor: 'Testing Floor · -70°C to +180°C',
    metric: 'IP68 & Thermal',
    orientation: 'portrait',
    image: ASSETS.climaticChambers,
    summary: 'Row of walk-in climatic chambers, humidity cycling, and IP68 immersion tanks verifying long-term hardware reliability.',
  },
  {
    id: 'floor-3',
    title: '10m Semi-Anechoic Chamber',
    floor: 'Second Floor · EMI/EMC',
    metric: '9 kHz – 40 GHz',
    orientation: 'landscape',
    image: ASSETS.anechoicChamber,
    summary: 'World-class 10m SAC operated with TÜV Rheinland for radiated and conducted emissions and immunity across BIS, CE, and FCC standards.',
  },
  {
    id: 'floor-4',
    title: 'Test & Measurement Workbench',
    floor: 'Pre-Compliance · Cyronics',
    metric: 'Calibration & Rental',
    orientation: 'portrait',
    image: ASSETS.rfInstrumentation,
    summary: 'Pre-compliance RF debugging, spectrum analysis, solar simulation, and precision instrument rental for fast prototype iteration.',
  },
  {
    id: 'floor-5',
    title: 'Pune Common Facility Centre',
    floor: 'MIDC Bhosari · Four Floors',
    metric: 'MeitY EMC CFC',
    orientation: 'portrait',
    image: ASSETS.facilityExterior,
    summary: 'Four floors of unified electronics testing and simulation infrastructure at J/P-8, MIDC Bhosari, Telco Road, Pune.',
  },
];

export const CORE_ADVANTAGES: AdvantageCard[] = [
  {
    id: 'adv-1',
    title: 'Cutting-Edge Testing',
    tag: 'Infrastructure',
    caption: '10m Semi-Anechoic Chamber up to 40 GHz, Walk-in Climatic (-70°C to +180°C), IP68 tanks, and 3.5-Ton shaker.',
    image: ASSETS.anechoicChamber,
  },
  {
    id: 'adv-2',
    title: 'Timely & Turnaround-Focused',
    tag: 'Express Scheduling',
    caption: 'Eliminate 6-month overseas lab queues with rapid local scheduling and on-site engineering debugging.',
    image: ASSETS.vibrationShaker,
  },
  {
    id: 'adv-3',
    title: 'Market-Competitive Rates',
    tag: 'Non-Profit',
    caption: 'Not-for-profit pricing on hardware R&D testing, open to every MSME, startup and industry user on a pay-per-use basis.',
    image: ASSETS.climaticChambers,
  },
  {
    id: 'adv-4',
    title: 'Pay-Per-Use Flexibility',
    tag: 'Zero Capex',
    caption: 'Zero annual commitment; book exactly the chamber hours and compliance tests your product needs.',
    image: ASSETS.rfInstrumentation,
  },
  {
    id: 'adv-5',
    title: 'Global Export Validity',
    tag: 'NABL Accredited',
    caption: 'Test reports accepted globally for BIS CRS, CE, FCC, CISPR, IEC, and MIL-STD approvals.',
    image: ASSETS.facilityExterior,
  },
  {
    id: 'adv-6',
    title: 'Four Floors Under One Roof',
    tag: 'MIDC Bhosari, Pune',
    caption: 'From lower-ground shock & vibration to second-floor EMI/EMC chamber and CAD/CAE simulation.',
    image: ASSETS.anechoicChamber,
  },
];

export const GOVERNANCE_TIMELINE = [
  {
    yr: 'SPV',
    note: 'Incorporated as a non-profit organisation by the Mahratta Chamber of Commerce, Industries and Agriculture (MCCIA).',
  },
  {
    yr: 'MeitY',
    note: "Approved Common Facility Centre (CFC) under the Electronics Manufacturing Cluster (EMC) scheme, Ministry of Electronics & IT (MeitY) and the Government of Maharashtra.",
  },
  {
    yr: 'Partners',
    note: 'Operated with global TIC leader TÜV Rheinland India, Cyronics Instruments Private Limited, and 3D Engineering Automation LLP.',
  },
  {
    yr: 'Access',
    note: 'Open to all industry, MSMEs, startups and institutions on a uniform pay-per-use basis, with no membership required.',
  },
  {
    yr: 'Facility',
    note: 'Four floors of testing labs at MECF, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026.',
  },
];

export const CHAMBER_SPECS: ChamberSpec[] = [
  {
    id: 'sac',
    name: '10m Semi-Anechoic Chamber',
    rangeLabel: 'Frequency Range',
    rangeValue: '9 kHz – 40 GHz',
    standards: 'CISPR 25 / 32 / MIL-STD-461',
    turnaround: 'Express Slot Booking',
    partner: 'TÜV Rheinland India',
    description: 'Full 10m radiated emissions, radiated immunity, conducted emissions, ESD, and automotive EMC chamber.',
  },
  {
    id: 'climatic',
    name: 'Walk-In Climatic Chambers',
    rangeLabel: 'Thermal Range',
    rangeValue: '-70°C to +180°C',
    standards: 'IEC 60068 / ISO 16750',
    turnaround: '24–72h Thermal Cycles',
    partner: 'TÜV Rheinland India',
    description: 'Rapid thermal shock, damp heat, humidity cycling, and environmental stress screening for electronics.',
  },
  {
    id: 'shaker',
    name: '3.5T Vibration Shaker',
    rangeLabel: 'Force Rating',
    rangeValue: '3.5 Ton',
    standards: 'MIL-STD-810G / JSS 55555',
    turnaround: 'Multi-Axis Fixtures',
    partner: 'Shock & Vibration Lab',
    description: 'Electrodynamic vibration and mechanical shock verification for EV packs, defence, and industrial enclosures.',
  },
  {
    id: 'ip68',
    name: 'IP68 & Electrical Safety',
    rangeLabel: 'Ingress Rating',
    rangeValue: 'Up to IP68',
    standards: 'IEC 60601 / 62368 / 60335',
    turnaround: 'NABL Certified Reports',
    partner: 'Test & Certification Lab',
    description: 'Dust, pressurized water jet, continuous immersion testing, and electrical safety compliance for BIS/CE/FCC.',
  },
];

export interface BoardMember {
  name: string;
  role: string;
  organization: string;
  image?: string;
  /** Portrait is pre-cropped on a white matte; blend it into the card background. */
  hasWhiteMatte?: boolean;
}

export interface CommitteeMember {
  sr: number;
  name: string;
  role: string;
  organization: string;
}

export interface TeamContact {
  initial: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  image?: string;
}

export interface FundingRow {
  source: string;
  amount: string;
  share: string;
  allocation: string;
}

export const EXECUTIVE_BOARD: BoardMember[] = [
  {
    name: 'Shri D. G. Karandikar',
    role: 'President',
    organization: 'MCCIA',
    image: '/assets/images/team/karandikar.jpg',
  },
  {
    name: 'Shri Prashant Girbane',
    role: 'Director General',
    organization: 'MCCIA',
    image: '/assets/images/team/girbane.jpg',
  },
  {
    name: 'Shri Pradeep Bhargava',
    role: 'Director & Chairman',
    organization: 'MECF',
    image: '/assets/images/team/bhargava.jpg',
  },
  {
    name: 'Shri Anup Sable',
    role: 'Director',
    organization: 'KPIT Technologies Ltd.',
    image: '/assets/images/team/sable.jpg',
  },
  {
    name: 'Shri Aditya Paranjpe',
    role: 'Director',
    organization: 'Kloudq Technologies',
    image: '/assets/images/team/paranjpe.jpg',
  },
  {
    name: 'Shri Narayan Bedarkar',
    role: 'Director',
    organization: 'SBEM Pvt. Ltd.',
  },
  {
    name: 'Shri Girish Ranade',
    role: 'Director',
    organization: 'Futuras Apsol Pvt. Ltd.',
    image: '/assets/images/team/ranade.jpg',
  },
  {
    name: 'Shri Sunil Sapre',
    role: 'Director',
    organization: 'Persistent Systems',
    image: '/assets/images/team/sapre.jpg',
  },
  {
    name: 'Ms. Manasi Bidkar',
    role: 'Director',
    organization: 'Melux Control Gears Pvt. Ltd.',
  },
  {
    name: 'Shri Ajay Bhagwat',
    role: 'Director',
    organization: 'Renu Electronics Pvt. Ltd.',
    image: '/assets/images/team/bhagwat.jpg',
    hasWhiteMatte: true,
  },
  {
    name: 'Nikhil Jain',
    role: 'Chief Executive Officer (CEO)',
    organization: 'MECF',
    image: '/assets/images/team/nikhil-jain.jpg',
  },
  {
    name: 'Shri Sadashiv Survase',
    role: 'Joint Director of Industries',
    organization: 'DIC, Government of Maharashtra',
    image: '/assets/images/team/survase.jpg',
  },
];

export const EXECUTIVE_COMMITTEE: CommitteeMember[] = [
  { sr: 1, name: 'Shri Prashant Girbane', role: 'Director General', organization: 'MCCIA' },
  { sr: 2, name: 'Shri Sunil Sapre', role: 'Director', organization: 'Persistent Systems' },
  { sr: 3, name: 'Shri Narayan Bedarkar', role: 'Director', organization: 'SBEM Pvt. Ltd.' },
  { sr: 4, name: 'Nikhil Jain', role: 'Chief Executive Officer (CEO)', organization: 'MECF' },
];

export const OPERATIONS_TEAM: TeamContact[] = [
  {
    initial: 'J',
    name: 'Nikhil Jain',
    role: 'Chief Executive Officer (CEO)',
    department: 'Executive Leadership & General Administration',
    email: 'ceo@mecf.in',
    phone: '+91 90211 95528',
    image: '/assets/images/team/nikhil-jain.jpg',
  },
  {
    initial: 'V',
    name: 'Vardhaman Jain',
    role: 'Executive Contact & Business Support',
    department: 'MCCIA Liaison & Operations Support',
    email: 'gm@mecf.in',
    phone: '+91 99756 06686',
  },
  {
    initial: 'K',
    name: 'Ketan Patil',
    role: 'Maintenance & Project In-charge',
    department: 'Facility Operations & Engineering Maintenance',
    email: 'project@mecf.in',
    phone: '+91 95119 42801',
  },
];

export const PROJECT_FUNDING_BREAKDOWN: FundingRow[] = [
  {
    source: 'MeitY Grant-in-Aid (Govt. of India)',
    amount: '₹50.00 Cr',
    share: '74.6%',
    allocation: 'Approved under EMC Scheme for capital equipment & anechoic chamber',
  },
  {
    source: 'Government of Maharashtra Assistance',
    amount: '₹6.70 Cr',
    share: '10.0%',
    allocation: 'State Electronics Policy 2016 incentive support',
  },
  {
    source: 'Industry Contributing Members & MCCIA SPV',
    amount: '₹10.30 Cr',
    share: '15.4%',
    allocation: 'Direct private sector equity & user-industry participation',
  },
  {
    source: 'MCCIA Land Grant',
    amount: '2,500 sq. m.',
    share: 'In-Kind',
    allocation: 'Prime industrial plot J/P-8, MIDC Bhosari, Pune',
  },
];

export const MECF_ACRONYM = [
  {
    letter: 'M',
    title: 'Maximising Potential',
    desc: 'Maximising the growth potential of the regional electronics ecosystem.',
  },
  {
    letter: 'E',
    title: 'Enabling Innovations',
    desc: 'Enabling innovations through comprehensive, high-precision technical services.',
  },
  {
    letter: 'C',
    title: 'Competitive & Faster',
    desc: 'Competitive and faster testing & certification services under one roof.',
  },
  {
    letter: 'F',
    title: 'Facilitating Industry',
    desc: 'Helping MSMEs, startups and OEMs reduce product development cost and time.',
  },
];

export interface DetailedPartner {
  id: string;
  name: string;
  role: string;
  badge: string;
  description: string;
  scope: string[];
  capabilities: string[];
  image: string;
}

export const PARTNER_PROFILES: DetailedPartner[] = [
  {
    id: 'tuv',
    name: 'TÜV Rheinland (India) Pvt. Ltd.',
    role: 'Primary TIC Operating Partner · Testing & Certification',
    badge: 'Global TIC Leader',
    description:
      'Global testing, inspection, and certification powerhouse TÜV Rheinland operates MECF’s flagship 10m Semi-Anechoic Chamber and the Electrical Safety & Environmental Testing Laboratories, delivering NABL-accredited test reports with worldwide export recognition.',
    scope: [
      '10m Semi-Anechoic EMI/EMC Chamber (9 kHz – 40 GHz)',
      'Radiated & Conducted Immunity and Emissions',
      'Automotive EMC (CISPR 25) & Component Type Approvals',
      'Walk-in Climatic Chambers (-70°C to +180°C) & IP68 Ingress Tanks',
      '3.5-Ton Electrodynamic Vibration & Mechanical Shock Testing',
      'Product Safety Certification (IEC 60601, IEC 62368, IEC 60335)',
    ],
    capabilities: [
      'NABL Accreditation (ISO/IEC 17025:2017)',
      'Direct BIS CRS Recognition',
      'CE Marking (EMC & LVD Directives)',
      'FCC Certification Support (USA Market)',
      'Full Technical Support from On-Site Senior Compliance Engineers',
    ],
    image: '/assets/images/facility/TUV-Rheinland.jpg',
  },
  {
    id: 'cyronics',
    name: 'Cyronics Instruments Private Limited',
    role: 'Test & Measurement Equipment, Debugging & Rental Partner',
    badge: 'Precision Instrumentation',
    description:
      'Cyronics Instruments powers MECF’s pre-compliance and precision diagnostic bench. Providing hardware innovators with direct access to high-end spectrum analyzers, oscilloscopes, signal generators, and rental measurement fixtures, Cyronics eliminates early-stage capex barriers.',
    scope: [
      'Pre-Compliance EMI/RF Troubleshooting & Sniffing',
      'Near-Field Probe Diagnostic Workstations',
      'Solar & Power Electronics Simulation Systems',
      'Precision Test & Measurement Bench Rentals',
      'Instrument Calibration & Measurement Assurance',
    ],
    capabilities: [
      'Pay-Per-Day & Hourly Instrument Rental',
      'Dedicated Workstation for Hardware Founders & MSMEs',
      'Hands-on RF Diagnostic Assistance',
      'Power Quality, Harmonics & Flicker Analysis',
    ],
    image: '/assets/images/facility/bench-oscilloscope-engineer.jpg',
  },
  {
    id: '3d-eng',
    name: '3D Engineering Automation LLP',
    role: 'Design, CAE Simulation, CAD/CAM & PLM Operating Partner',
    badge: 'Virtual Engineering & CAE',
    description:
      '3D Engineering Automation bridges physical testing with virtual simulation. By modeling 3D electromagnetic fields, thermal dissipation, and structural stresses before silicon or metal is cut, they help engineering teams resolve compliance risks before fabrication.',
    scope: [
      '3D Electromagnetic (EM) Field & RF Simulation',
      'PCB Signal Integrity (SI) & Power Integrity (PI) Modeling',
      'Multiphysics Thermal Dissipation & CFD Analysis',
      'Vibration, Drop, Shock & Structural Finite Element Analysis (FEA)',
      'Siemens / Dassault CAD/CAM/PLM Workflow Integration',
    ],
    capabilities: [
      'High-Performance Simulation Compute Cluster',
      'Virtual Design Optimization & EMI Shielding Verification',
      'Rapid Prototype Iteration Consultation',
      'Digital Twin & Manufacturing Process Modeling',
    ],
    image: '/assets/images/facility/design-prototype-center.jpg',
  },
  {
    id: 'mccia',
    name: 'MCCIA (Mahratta Chamber of Commerce, Industries and Agriculture)',
    role: 'Founding Promoter, Industry Custodian & SPV',
    badge: 'Founding Chamber · 1934',
    description:
      'One of India’s most influential industrial chambers, MCCIA established MECF as an independent non-profit Special Purpose Vehicle (SPV) to furnish Pune and Western India’s burgeoning automotive, defence, and electronics manufacturing ecosystem with world-standard testing infrastructure.',
    scope: [
      'Promoter & Strategic Governance of MECF SPV',
      'Land Grant & Founding Capital Contribution',
      'Industry-Academia Interface & Cluster Development',
      'MSME Policy Advocacy',
    ],
    capabilities: [
      'Direct Representation to Central and State Ministries',
      'Regular Compliance Workshops & Industry Technical Clinics',
      'Established Industry Chamber Network Across Maharashtra', // placeholder: exact member count not yet confirmed
    ],
    image: '/assets/images/facility/mecf-building-exterior.jpg',
  },
  {
    id: 'meity-gom',
    name: 'MeitY & Government of Maharashtra',
    role: 'Government Sponsor & National Cluster Scheme Authority',
    badge: 'National Infrastructure Asset',
    description:
      'Supported under the Electronics Manufacturing Cluster (EMC) Scheme by the Ministry of Electronics & IT (MeitY), Government of India, along with the Directorate of Industries, Government of Maharashtra, MECF serves as a designated Common Facility Centre (CFC) to foster Atmanirbhar Bharat.',
    scope: [
      'EMC Scheme Grant & Infrastructure Capital Funding',
      'Designation as a Regional Common Facility Centre (CFC)',
      'National Roadmap Alignment for Electronic System Design & Manufacturing (ESDM)',
      'Standards Harmonization Support',
    ],
    capabilities: [
      'Public-Private Partnership Framework Guarantee',
      'Open-Access Common Infrastructure Mandate',
      'Empowerment of Indigenous Electronics & Deep-Tech Hardware',
    ],
    image: '/assets/images/facility/environmental-chambers.jpg',
  },
];

export interface OriginMilestone {
  year: string;
  stage: string;
  title: string;
  details: string;
}

export const ORIGIN_MILESTONES: OriginMilestone[] = [
  {
    year: 'December 2013',
    stage: 'Cluster Identification',
    title: 'Brownfield Cluster Identification',
    details:
      'Pune identified as a high-potential Brownfield Electronics Manufacturing Cluster under the National Policy on Electronics.',
  },
  {
    year: 'October 2017',
    stage: 'Section 8 SPV',
    title: 'Section 8 Organisation Incorporation',
    details:
      'MCCIA leads the incorporation of MCCIA Electronic Cluster Foundation as a dedicated non-profit Section 8 Organisation.',
  },
  {
    year: 'December 2017',
    stage: 'Sanction & Funding',
    title: 'Formal MeitY & State Approval',
    details:
      'Ministry of Electronics & IT (MeitY), Government of India formally sanctions the CFC with ₹50.00 Cr grant-in-aid alongside Maharashtra Government support.',
  },
  {
    year: 'Operational Phase',
    stage: 'Active Testing Hub',
    title: '₹71.00 Cr World-Class Testing CFC',
    details:
      'Installation of the 10 m Semi-Anechoic Chamber, 3.5-Ton vibration shaker and climatic chambers, with partner integration across TÜV Rheinland India, Cyronics Instruments and 3D Engineering Automation LLP.',
  },
];

export interface JourneyStage {
  id: string;
  num: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  fromPct: number;
  toPct: number;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'design',
    num: '01',
    title: 'Design & Simulation',
    body: '3D electromagnetic, signal integrity and thermal simulation at the Design Centre with 3D Engineering Automation, resolving compliance risk before a layer is etched.',
    image: ASSETS.designPrototype,
    imageAlt: 'Design and prototype simulation centre at MECF Pune',
    fromPct: 0,
    toPct: 20,
  },
  {
    id: 'smt',
    num: '02',
    title: 'SMT & Prototype Build',
    body: 'PCB, SMT and BGA soldering and rework with Cyronics Instruments bring the simulated board to physical copper and silicon.',
    image: ASSETS.rfInstrumentation,
    imageAlt: 'SMT soldering and prototype build line at MECF Pune',
    fromPct: 20,
    toPct: 40,
  },
  {
    id: 'test',
    num: '03',
    title: 'Test & Measurement',
    body: 'Pre-compliance RF probing, climatic cycling and the 3.5-Ton vibration shaker validate the board under real-world thermal and mechanical stress.',
    image: ASSETS.vibrationShaker,
    imageAlt: 'Vibration shaker and climatic test chambers at MECF Pune',
    fromPct: 40,
    toPct: 60,
  },
  {
    id: 'emc',
    num: '04',
    title: 'EMI / EMC Chamber',
    body: 'The 10m Semi-Anechoic Chamber verifies radiated and conducted emissions and immunity across 9 kHz to 40 GHz.',
    image: ASSETS.anechoicChamber,
    imageAlt: '10m Semi-Anechoic EMI/EMC Chamber at MECF Pune',
    fromPct: 60,
    toPct: 80,
  },
  {
    id: 'certification',
    num: '05',
    title: 'Certification',
    body: 'NABL-accredited reports clear BIS CRS, CE, FCC, CISPR and MIL-STD standards for immediate global market access.',
    image: ASSETS.tuvRheinland,
    imageAlt: 'TÜV Rheinland certification and reporting desk at MECF Pune',
    fromPct: 80,
    toPct: 100,
  },
];

export interface BoardStage {
  id: string;
  step: string;
  partner: string;
  floorTag: string;
  title: string;
  invisibleReveal: string;
  description: string;
  metrics: { label: string; value: string }[];
  accentColor: string;
  badgeText: string;
  /** Real facility photograph for the stage, when one exists. */
  photo?: string;
  photoAlt?: string;
}

export const BOARD_JOURNEY: BoardStage[] = [
  {
    id: 'simulation',
    step: '01',
    partner: '3D Engineering Automation LLP',
    floorTag: 'Design & Virtual Validation',
    title: '3D Electromagnetic & Thermal Simulation',
    invisibleReveal: 'Reveals current-loop bottlenecks & thermal hotspots before copper is etched.',
    description:
      'Before cutting a single prototype board, validate high-speed trace impedance, return-path discontinuities, and enclosure shielding effectiveness using the Ansys Electronics Enterprise suite and 3D EM modeling.',
    metrics: [
      { label: 'Toolchain', value: 'Ansys · PCB / FPGA / EDA' },
      { label: 'Outcome', value: 'Fewer board respins' },
    ],
    accentColor: 'var(--accent-copper)',
    badgeText: 'EM Field Mapping',
    photo: ASSETS.designPrototype,
    photoAlt: 'Simulation workstation at 3D Engineering Automation with Ansys software on screen and bench instruments beside it',
  },
  {
    id: 'pre-compliance',
    step: '02',
    partner: 'Cyronics Instruments Private Limited',
    floorTag: 'Pre-Compliance & Rework Bench',
    title: 'Near-Field Diagnostics & SMT / BGA Rework',
    invisibleReveal: 'Pinpoints radiating IC pins & filter gaps early — before formal chamber time is booked.',
    description:
      'Probe the populated PCB with RF spectrum analyzers and near-field scanners. Swap chokes, add shielding, or rework BGA/SMT components on-site at MIDC Bhosari the same day.',
    metrics: [
      { label: 'Capabilities', value: 'Pre-Compliance EMI · RF' },
      { label: 'Focus', value: 'Find problems early' },
    ],
    accentColor: 'var(--accent-copper)',
    badgeText: 'Probe Diagnostics',
    photo: ASSETS.rfInstrumentation,
    photoAlt: 'Cyronics pre-compliance bench with a spectrum analyser, oscilloscope and a populated circuit board under test',
  },
  {
    id: 'emc-chamber',
    step: '03',
    partner: 'TÜV Rheinland (India) Pvt. Ltd.',
    floorTag: '10m Semi-Anechoic Chamber',
    title: 'Full-Compliance EMI / EMC Validation',
    invisibleReveal: 'Measures radiated & conducted emissions across 9 kHz – 40 GHz in zero-reflection space.',
    description:
      'Execute accredited radiated/conducted emissions, RF immunity, ESD, EFT/surge, automotive transients, and 3-phase voltage dip testing inside the 10-metre semi-anechoic chamber.',
    metrics: [
      { label: 'Frequency span', value: '9 kHz – 40 GHz' },
      { label: 'Chamber class', value: '10m Semi-Anechoic' },
    ],
    accentColor: 'var(--accent-copper)',
    badgeText: '10m Chamber Active',
    photo: ASSETS.anechoicChamber,
    photoAlt: 'Inside the 10 m semi-anechoic chamber: absorber-lined walls, a biconical antenna on its mast and the turntable',
  },
  {
    id: 'environmental',
    step: '04',
    partner: 'MECF Environmental Labs',
    floorTag: 'Climatic, IP & Vibration Floors',
    title: 'Extreme Thermal, Ingress & 3.5T Shaker Stress',
    invisibleReveal: 'Exposes solder fatigue, seal leaks & mechanical resonance under real field loads.',
    description:
      'Subject hardware to rapid thermal cycling (-70°C to +180°C), IPX1–IPX8 water & IP5X–IP6X dust ingress, and 3.5-Ton electrodynamic vibration from 5 Hz to 3000 Hz.',
    metrics: [
      { label: 'Climatic / IP', value: '-70°C to +180°C · IP68' },
      { label: 'Vibration', value: '3.5-Ton · 5–3000 Hz' },
    ],
    accentColor: 'var(--color-accent)',
    badgeText: 'Stress Envelope',
    photo: ASSETS.vibrationShaker,
    photoAlt: 'The electrodynamic vibration shaker table beside a climatic chamber in the shock and vibration lab',
  },
  {
    id: 'certification',
    step: '05',
    partner: 'NABL ISO/IEC 17025 Accredited Output',
    floorTag: 'Global Market Access',
    title: 'Export-Ready Compliance Documentation',
    invisibleReveal: 'Turns validated test telemetry into globally accepted certification reports.',
    description:
      'Leave MIDC Bhosari with NABL-accredited test reports recognized for BIS CRS, CE marking, FCC, CISPR, IEC, and MIL-STD approvals — without shipping prototypes overseas.',
    metrics: [
      { label: 'Accreditation', value: 'NABL ISO/IEC 17025' },
      { label: 'Marks supported', value: 'BIS · CE · FCC · MIL-STD' },
    ],
    accentColor: 'var(--accent-copper)',
    badgeText: 'Certified Pass',
  },
];

export interface ParallaxLayer {
  id: string;
  depth: 'back' | 'mid' | 'front';
  image?: string;
  label?: string;
  value?: string;
  xPct: number;
  yPct: number;
}

export const PARALLAX_TOUR: ParallaxLayer[] = [
  { id: 'building', depth: 'back', image: ASSETS.facilityExterior, xPct: 0, yPct: 0 },
  { id: 'chamber', depth: 'mid', image: ASSETS.anechoicChamber, xPct: 8, yPct: 18 },
  { id: 'shaker', depth: 'mid', image: ASSETS.vibrationShaker, xPct: -14, yPct: 46 },
  { id: 'spec-1', depth: 'front', label: '9 kHz – 40 GHz', value: 'Radiated & Conducted EMI/EMC', xPct: 18, yPct: 12 },
  { id: 'spec-2', depth: 'front', label: '-70°C to +180°C', value: 'Walk-in Climatic Chambers', xPct: -22, yPct: 58 },
  { id: 'spec-3', depth: 'front', label: '3.5 Ton', value: 'Electrodynamic Vibration Shaker', xPct: 24, yPct: 72 },
];

export interface LabRoom {
  id: string;
  title: string;
  metric: string;
  summary: string;
  image: string;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

export const LAB_ROOMS: LabRoom[] = [
  {
    id: 'shock-vibration',
    title: 'Shock & Vibration Lab',
    metric: '3.5T Shaker',
    summary: 'Electrodynamic vibration shaker and shock test infrastructure to MIL-STD-810G, ISO 16750 and JSS 55555.',
    image: ASSETS.vibrationShaker,
    xPct: 4,
    yPct: 56,
    wPct: 42,
    hPct: 38,
  },
  {
    id: 'climatic',
    title: 'Environmental Test Chambers',
    metric: 'IP68 & Thermal',
    summary: 'Walk-in climatic chambers, humidity cycling and IP68 immersion tanks from -70°C to +180°C.',
    image: ASSETS.climaticChambers,
    xPct: 50,
    yPct: 56,
    wPct: 46,
    hPct: 38,
  },
  {
    id: 'anechoic',
    title: '10m Semi-Anechoic Chamber',
    metric: '9 kHz – 40 GHz',
    summary: 'World-class 10m SAC operated with TÜV Rheinland for radiated and conducted emissions and immunity.',
    image: ASSETS.anechoicChamber,
    xPct: 4,
    yPct: 6,
    wPct: 58,
    hPct: 44,
  },
  {
    id: 'measurement',
    title: 'Test & Measurement Workbench',
    metric: 'Calibration & Rental',
    summary: 'Pre-compliance RF debugging, spectrum analysis and precision instrument rental with Cyronics Instruments.',
    image: ASSETS.rfInstrumentation,
    xPct: 66,
    yPct: 6,
    wPct: 30,
    hPct: 44,
  },
];

export interface ComplianceStandard {
  code: string;
  category: string;
  scope: string;
  description: string;
  turnaround: string;
  deliverables: string;
}

export const COMPLIANCE_STANDARDS: ComplianceStandard[] = [
  {
    code: 'BIS CRS (IS 13252 / IS 616)',
    category: 'Consumer & IT Safety',
    scope: 'Mandatory Indian Market Access',
    description: 'Electrical safety testing for laptops, servers, power supplies, LED drivers, monitors, and consumer electronics under the BIS Compulsory Registration Scheme.',
    turnaround: '5–10 Business Days',
    deliverables: 'NABL Accredited Test Report for BIS Portal Submission',
  },
  {
    code: 'CISPR 25 / ISO 7637-2',
    category: 'Automotive & EV',
    scope: 'Component & Sub-assembly EMC',
    description: 'Limits and methods of measurement of radio disturbance characteristics for the protection of receivers used on board vehicles, boats, and internal combustion engines.',
    turnaround: '2–4 Business Days',
    deliverables: 'Conducted & Radiated Emissions Profiles, Immunity Verdict',
  },
  {
    code: 'ISO 16750-1 to 5',
    category: 'Automotive & EV',
    scope: 'Road Vehicle Environmental Stress',
    description: 'Environmental conditions and testing for electrical and electronic equipment in road vehicles including thermal shock, high temperature endurance, vibration, and fluid immersion.',
    turnaround: 'Multi-day Cycle (Custom)',
    deliverables: 'Temperature Profiling, Mechanical Integrity Validation',
  },
  {
    code: 'IEC 60601-1 / 60601-1-2',
    category: 'Medical Electronics',
    scope: 'Medical Electrical Equipment Safety & EMC',
    description: 'General requirements for basic safety and essential performance, collateral standard for electromagnetic disturbances covering diagnostic, therapeutic, and monitoring devices.',
    turnaround: '7–12 Business Days',
    deliverables: 'Comprehensive Medical Safety & Immunity Audit Report',
  },
  {
    code: 'MIL-STD-810G / 810H',
    category: 'Defence & Aerospace',
    scope: 'Environmental Engineering & Lab Tests',
    description: 'Challenging environmental tests including vibration (random/sine), mechanical shock, extreme operating temperatures, humidity, low pressure, and rapid decompression.',
    turnaround: '5–15 Business Days',
    deliverables: 'Military Standard Compliance Certificate & Test Log',
  },
  {
    code: 'MIL-STD-461G / JSS 55555',
    category: 'Defence & Aerospace',
    scope: 'Subsystem & Equipment EMI/EMC',
    description: 'Control of electromagnetic interference characteristics of subsystems and equipment for defence, aerospace, tactical radios, radar, and naval installations.',
    turnaround: '5–10 Business Days',
    deliverables: 'Full-Spectrum Radiated & Conducted EMI Evidence',
  },
  {
    code: 'IEC 62368-1',
    category: 'IT & Audio-Visual',
    scope: 'Hazard-Based Safety Engineering',
    description: 'Audio/video, information and communication technology equipment safety verification replacing older IEC 60950-1 and IEC 60065 standards with energy-hazard classifications.',
    turnaround: '5–8 Business Days',
    deliverables: 'Energy Hazard Classification & Safety Report',
  },
  {
    code: 'IEC 60335-1 & 2',
    category: 'Household & Industrial Appliances',
    scope: 'Appliance Electrical Safety',
    description: 'Household and similar electrical appliances safety testing covering heating appliances, motor-operated appliances, smart home hardware, and white goods.',
    turnaround: '5–8 Business Days',
    deliverables: 'Electrical Insulation, Leakage & Thermal Runaway Certification',
  },
  {
    code: 'IEC 60529 (IP54 to IP68)',
    category: 'Enclosure Ingress Protection',
    scope: 'Dust & Water Penetration',
    description: 'Degrees of protection provided by enclosures against ingress of solid foreign objects (dust chamber) and continuous immersion in water up to IP68.',
    turnaround: '2–4 Business Days',
    deliverables: 'IP Ingress Inspection Certificate with Photomicrographs',
  },
  {
    code: 'CE Marking (EMC 2014/30/EU & LVD 2014/35/EU)',
    category: 'European Export',
    scope: 'Conformity Declaration Evidence',
    description: 'European union conformity assessment ensuring products do not emit excessive electromagnetic interference and operate safely across specified voltage ranges.',
    turnaround: '5–10 Business Days',
    deliverables: 'CE Declaration Technical Construction File (TCF) Test Reports',
  },
  {
    code: 'FCC Part 15 Subpart B / C',
    category: 'USA & North America',
    scope: 'Unintentional & Intentional Radiators',
    description: 'Federal Communications Commission Title 47 testing for digital devices, computers, switching power supplies, and wireless hardware entering the United States.',
    turnaround: '5–8 Business Days',
    deliverables: 'FCC Accredited Radiated & Conducted Test Package',
  },
];

export interface PartnerCard {
  id: string;
  name: string;
  tagline: string;
  logo: string;
}

export const OPERATED_AND_SUPPORTED_BY: PartnerCard[] = [
  {
    id: 'tuv',
    name: 'TÜV Rheinland (India) Pvt. Ltd.',
    tagline: 'Global TIC Leader',
    logo: ASSETS.partnerTuv,
  },
  {
    id: 'cyronics',
    name: 'Cyronics Instruments Private Limited',
    tagline: 'Precision Instrumentation',
    logo: ASSETS.partnerCyronics,
  },
  {
    id: '3d-engineering',
    name: '3D Engineering Automation LLP',
    tagline: 'Virtual Engineering & CAE',
    logo: ASSETS.partner3D,
  },
  {
    id: 'mccia-card',
    name: 'MCCIA (Mahratta Chamber of Commerce, Industries and Agriculture)',
    tagline: 'Founding Chamber · 1934',
    logo: ASSETS.institutionalMccia,
  },
  {
    id: 'meity-maharashtra',
    name: 'MeitY & Government of Maharashtra',
    tagline: 'National Infrastructure Asset',
    logo: ASSETS.institutionalMeity,
  },
];

export interface FacilityShowcaseItem {
  id: string;
  index: string;
  title: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
}

export const FACILITY_SHOWCASE: FacilityShowcaseItem[] = [
  {
    id: 'emc-rf',
    index: '01',
    title: 'EMC & RF Testing',
    capabilities: ['Electromagnetic compatibility', 'RF testing capabilities', 'EMI/EMS testing'],
    image: ASSETS.anechoicChamber,
    imageAlt: '10m Semi-Anechoic EMI/EMC Chamber at MECF Pune',
  },
  {
    id: 'environmental-climatic',
    index: '02',
    title: 'Environmental & Climatic Testing',
    capabilities: ['Temperature testing', 'Humidity testing', 'Environmental simulation'],
    image: ASSETS.climaticChambers,
    imageAlt: 'Walk-in climatic and environmental test chambers at MECF Pune',
  },
  {
    id: 'vibration-safety',
    index: '03',
    title: 'Vibration & Electrical Safety',
    capabilities: ['Vibration testing', 'Mechanical reliability', 'Electrical safety evaluation'],
    image: ASSETS.vibrationShaker,
    imageAlt: '3.5-Ton electrodynamic vibration shaker and shock test rig at MECF Pune',
  },
  {
    id: 'design-simulation',
    index: '04',
    title: 'Engineering Design & Simulation',
    capabilities: ['Electromagnetic simulation', 'Thermal simulation', 'PCB and FPGA design support'],
    image: ASSETS.designPrototype,
    imageAlt: 'Design and prototype simulation centre at MECF Pune',
  },
];
