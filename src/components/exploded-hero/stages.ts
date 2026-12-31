/** One product, four labs: what the home hero shows at each point of the scroll. */
export type LabSlug = 'design' | 'diagnostics' | 'environmental' | 'emi-emc';

export interface LabStage {
  readonly slug: LabSlug;
  /** What the lab does to the device; restated from the lab pages' key figures. */
  readonly line: string;
  /** Scroll progress at which this stage takes over. */
  readonly from: number;
}

export const LAB_STAGES: readonly LabStage[] = [
  { slug: 'design', line: '3D electromagnetic simulation and PCB design.', from: 0 },
  { slug: 'diagnostics', line: 'Diagnostic probing and pre-compliance checks.', from: 0.3 },
  { slug: 'environmental', line: 'Climate from -70°C to +180°C, vibration and ingress.', from: 0.52 },
  { slug: 'emi-emc', line: 'Emissions and immunity in a 10 m semi-anechoic chamber.', from: 0.76 },
];

export const stageAt = (progress: number): number =>
  LAB_STAGES.reduce((current, stage, index) => (progress >= stage.from ? index : current), 0);

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
/** 0 before `from`, 1 after `to`, eased between. */
const span = (progress: number, from: number, to: number) => smooth(clamp01((progress - from) / (to - from)));
/** Rises over [a, b], holds at 1, falls back over [c, d]. */
const window4 = (progress: number, a: number, b: number, c: number, d: number) =>
  span(progress, a, b) * (1 - span(progress, c, d));

export const sceneAt = (progress: number) => ({
  /** Every layer pulled apart, for the design stage. */
  open: window4(progress, 0.05, 0.16, 0.26, 0.34),
  /** Lid and shield lifted away from the board, for probing. */
  lidOff: window4(progress, 0.26, 0.34, 0.48, 0.56),
  probes: window4(progress, 0.33, 0.4, 0.47, 0.52),
  climate: window4(progress, 0.54, 0.6, 0.73, 0.78),
  /** 0 is frost, 1 is heat. */
  heat: span(progress, 0.62, 0.68),
  emc: span(progress, 0.77, 0.86),
});
