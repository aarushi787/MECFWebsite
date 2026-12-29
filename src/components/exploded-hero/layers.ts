/** The device from top to bottom, with where each layer sits once the view is fully open. */
export type LayerId = 'lid' | 'shield' | 'components' | 'board' | 'base';

export interface Layer {
  readonly id: LayerId;
  /** Vertical travel in scene units when fully open. */
  readonly lift: number;
  /** Point on the assembled layer that its leader line starts from. */
  readonly anchor: readonly [number, number, number];
  readonly label?: string;
}

export const LAYERS: readonly Layer[] = [
  { id: 'lid', lift: 2.6, anchor: [2, 0.5, 0], label: 'Simulation' },
  { id: 'shield', lift: 1.2, anchor: [0.2, 0.42, 0.3], label: 'Testing' },
  { id: 'components', lift: 0.15, anchor: [1.6, 0.26, 0.2], label: 'Calibration' },
  { id: 'board', lift: -0.75, anchor: [1.85, 0.14, 0.6], label: 'Design' },
  { id: 'base', lift: -1.9, anchor: [2, 0, 0] },
];

export const LABELLED_LAYERS = LAYERS.filter((layer): layer is Layer & { label: string } => layer.label !== undefined);

/** Width kept free on the right of the stage for the label text. */
export const LABEL_COLUMN_PX = 168;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
/** 0 before `from`, 1 after `to`, eased between. */
const span = (progress: number, from: number, to: number) => smooth(clamp01((progress - from) / (to - from)));

/** The scroll timeline: tilt, separate, label, then hold. */
export const timeline = (progress: number) => ({
  tilt: span(progress, 0, 0.3),
  open: span(progress, 0.15, 0.62),
  callouts: span(progress, 0.6, 0.8),
});
