import type { CSSProperties } from 'react';
import type { BoxSkin } from './Box3D';

/** Shared token handles and material gradients for the processor / motherboard scene. */
export const INK = 'var(--ink-primary)';
export const CANVAS = 'var(--canvas)';
export const STRONG = 'var(--line-strong)';
export const GREEN = 'var(--brand-green)';
export const GOLD = 'var(--metal-gold)';
export const CYAN = 'var(--glow-cyan)';

export const mix = (a: string, pct: number, b: string): string => `color-mix(in srgb, ${a} ${pct}%, ${b})`;

const BRUSH = `repeating-linear-gradient(180deg, ${mix(CANVAS, 14, 'transparent')} 0 1px, transparent 1px 3px)`;

export const BOARD_SKIN: BoxSkin = {
  top: `linear-gradient(180deg, ${mix(CANVAS, 74, STRONG)} 0%, ${mix(CANVAS, 58, STRONG)} 100%)`,
  front: mix(CANVAS, 42, STRONG),
  side: mix(CANVAS, 34, STRONG),
};

export const ALUMINUM_SKIN: BoxSkin = {
  top: `${BRUSH}, linear-gradient(135deg, ${mix(CANVAS, 78, STRONG)}, ${mix(STRONG, 70, CANVAS)})`,
  front: `${BRUSH}, linear-gradient(180deg, ${mix(STRONG, 40, CANVAS)}, ${STRONG})`,
  side: `${BRUSH}, linear-gradient(180deg, ${mix(STRONG, 70, CANVAS)}, ${mix(STRONG, 80, INK)})`,
};

export const BLACK_SKIN: BoxSkin = {
  top: `linear-gradient(135deg, ${mix(INK, 88, STRONG)}, ${mix(INK, 80, 'black')})`,
  front: mix(INK, 66, 'black'),
  side: mix(INK, 55, 'black'),
};

export const CASING_SKIN: BoxSkin = {
  top: `${BRUSH}, linear-gradient(135deg, ${mix(CANVAS, 58, STRONG)} 0%, ${mix(INK, 88, 'black')} 58%, ${mix(INK, 76, STRONG)} 100%)`,
  front: `linear-gradient(180deg, ${mix(INK, 62, STRONG)}, ${mix(INK, 84, 'black')})`,
  side: `linear-gradient(180deg, ${mix(INK, 70, 'black')}, ${mix(INK, 50, 'black')})`,
};

export const EDGE_LIGHT = `inset 0 0 0 1px ${mix(CANVAS, 14, 'transparent')}, inset 0 1px 0 ${mix(CANVAS, 30, 'transparent')}`;

export const ORIGIN: CSSProperties = {
  position: 'absolute',
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  transformStyle: 'preserve-3d',
};

/** A flat rectangle lying on the board plane, `lift` px above it, centred on the origin. */
export const flatRect = (width: number, depth: number, lift: number, background: string): CSSProperties => ({
  position: 'absolute',
  left: 0,
  top: 0,
  width,
  height: depth,
  marginLeft: -width / 2,
  marginTop: -depth / 2,
  background,
  transform: `translateY(${-lift}px) rotateX(90deg)`,
});

/** Deterministic PRNG so the board layout is identical on every render and build. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
