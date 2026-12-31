/** The device from top to bottom, with how far each layer travels. */
export type LayerId = 'lid' | 'shield' | 'components' | 'board' | 'base';

export interface Layer {
  readonly id: LayerId;
  /** Vertical travel in scene units when fully open. */
  readonly lift: number;
  /** How far it is lifted away (out of frame) while the board is probed. */
  readonly clear: number;
}

export const LAYERS: readonly Layer[] = [
  { id: 'lid', lift: 2.6, clear: 6.5 },
  { id: 'shield', lift: 1.2, clear: 5.6 },
  { id: 'components', lift: 0.15, clear: 0 },
  { id: 'board', lift: -0.75, clear: 0 },
  { id: 'base', lift: -1.9, clear: 0 },
];

/** Where a layer sits, given how far the device is opened and how far the covers are lifted off. */
export const layerHeight = (layer: Layer, open: number, lidOff: number): number => layer.lift * open + layer.clear * lidOff;
