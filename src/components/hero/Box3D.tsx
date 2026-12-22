import type { CSSProperties, ReactNode } from 'react';

/** Background (any CSS `background` value) for each visible face of a box. */
export interface BoxSkin {
  top: string;
  front: string;
  side: string;
}

interface Box3DProps {
  /** Extent along x, y (height) and z, in scene px. */
  width: number;
  height: number;
  depth: number;
  /** Centre of the box on the floor plane. */
  x?: number;
  z?: number;
  /** Height of the box's underside above the floor (y is up). */
  bottom: number;
  skin: BoxSkin;
  /** Optional inset bevel applied to every face (skip on stretched boxes). */
  edge?: string;
  topChildren?: ReactNode;
  frontChildren?: ReactNode;
  sideChildren?: ReactNode;
}

const faceStyle = (w: number, h: number, transform: string, background: string, edge?: string): CSSProperties => ({
  position: 'absolute',
  left: 0,
  top: 0,
  width: w,
  height: h,
  marginLeft: -w / 2,
  marginTop: -h / 2,
  transform,
  background,
  boxShadow: edge,
  backfaceVisibility: 'hidden',
});

/**
 * A solid box built from five CSS-3D faces (no underside). Scene space: +x right, +z toward
 * the viewer, +y down in CSS, so `bottom` is converted to a negative translateY.
 */
export function Box3D({
  width: w,
  height: h,
  depth: d,
  x = 0,
  z = 0,
  bottom,
  skin,
  edge,
  topChildren,
  frontChildren,
  sideChildren,
}: Box3DProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 0,
        height: 0,
        transformStyle: 'preserve-3d',
        transform: `translate3d(${x}px, ${-(bottom + h / 2)}px, ${z}px)`,
      }}
    >
      <div style={faceStyle(w, h, `translateZ(${d / 2}px)`, skin.front, edge)}>{frontChildren}</div>
      <div style={faceStyle(w, h, `translateZ(${-d / 2}px) rotateY(180deg)`, skin.side, edge)} />
      <div style={faceStyle(d, h, `translateX(${w / 2}px) rotateY(90deg)`, skin.side, edge)}>{sideChildren}</div>
      <div style={faceStyle(d, h, `translateX(${-w / 2}px) rotateY(-90deg)`, skin.side, edge)} />
      <div style={faceStyle(w, d, `translateY(${-h / 2}px) rotateX(90deg)`, skin.top, edge)}>{topChildren}</div>
    </div>
  );
}
