import type { ReactNode } from 'react';
import { Box3D, type BoxSkin } from './Box3D';
import {
  ALUMINUM_SKIN,
  BLACK_SKIN,
  BOARD_SKIN,
  CANVAS,
  EDGE_LIGHT,
  GOLD,
  INK,
  STRONG,
  mix,
  seededRandom,
} from './materials';

export const BOARD_W = 2000;
export const BOARD_D = 700;
const BOARD_THICKNESS = 8;

type PartKind = 'sink' | 'cap' | 'ic' | 'slot' | 'smd';

interface Part {
  readonly kind: PartKind;
  readonly x: number;
  readonly z: number;
  readonly w: number;
  readonly d: number;
  readonly h: number;
}

const SOCKET_HALF = 118;

/** Mirrored left/right so the composition stays symmetrical, plus a seeded scatter of SMD parts. */
function buildParts(): readonly Part[] {
  const rng = seededRandom(7);
  const parts: Part[] = [];
  for (const sx of [-1, 1]) {
    parts.push({ kind: 'sink', x: sx * 215, z: -64, w: 70, d: 92, h: 34 });
    parts.push({ kind: 'sink', x: sx * 215, z: 74, w: 70, d: 70, h: 26 });
    for (let i = 0; i < 5; i += 1) {
      parts.push({ kind: 'cap', x: sx * (310 + i * 30), z: -112, w: 20, d: 20, h: 24 });
      parts.push({ kind: 'cap', x: sx * (310 + i * 30), z: -74, w: 20, d: 20, h: 24 });
    }
    parts.push({ kind: 'ic', x: sx * 430, z: 66, w: 84, d: 58, h: 8 });
    parts.push({ kind: 'ic', x: sx * 610, z: -130, w: 72, d: 48, h: 8 });
    parts.push({ kind: 'ic', x: sx * 770, z: 70, w: 92, d: 62, h: 8 });
    parts.push({ kind: 'slot', x: sx * 520, z: 214, w: 380, d: 14, h: 12 });
    for (let i = 0; i < 18; i += 1) {
      const x = sx * (150 + rng() * 760);
      const z = -300 + rng() * 600;
      const isInSocket = Math.abs(x) < SOCKET_HALF + 40 && Math.abs(z) < SOCKET_HALF + 40;
      if (isInSocket) continue;
      parts.push({ kind: 'smd', x, z, w: 10 + rng() * 6, d: 5 + rng() * 3, h: 5 + rng() * 3 });
    }
  }
  for (let i = 0; i < 10; i += 1) {
    parts.push({ kind: 'smd', x: -140 + i * 31, z: -210 - (i % 3) * 18, w: 12, d: 6, h: 6 });
  }
  return parts;
}

const PARTS = buildParts();

const CAP_SKIN: BoxSkin = {
  top: `radial-gradient(circle at 50% 50%, ${mix(CANVAS, 70, STRONG)} 0 38%, ${mix(INK, 70, STRONG)} 40% 62%, ${STRONG} 64%)`,
  front: `linear-gradient(90deg, ${STRONG}, ${mix(CANVAS, 50, STRONG)} 45%, ${mix(INK, 40, STRONG)})`,
  side: `linear-gradient(90deg, ${STRONG}, ${mix(CANVAS, 50, STRONG)} 45%, ${mix(INK, 40, STRONG)})`,
};

const SLOT_SKIN: BoxSkin = {
  top: `linear-gradient(90deg, ${mix(INK, 80, 'black')}, ${mix(INK, 70, STRONG)} 50%, ${mix(INK, 80, 'black')})`,
  front: mix(INK, 60, 'black'),
  side: mix(INK, 50, 'black'),
};

const SMD_SKIN: BoxSkin = {
  top: `linear-gradient(90deg, ${mix(STRONG, 60, CANVAS)} 0 18%, ${mix(INK, 82, 'black')} 18% 82%, ${mix(STRONG, 60, CANVAS)} 82%)`,
  front: mix(INK, 70, 'black'),
  side: mix(STRONG, 50, INK),
};

const skinFor = (kind: PartKind): BoxSkin => {
  switch (kind) {
    case 'sink':
      return ALUMINUM_SKIN;
    case 'cap':
      return CAP_SKIN;
    case 'ic':
      return BLACK_SKIN;
    case 'slot':
      return SLOT_SKIN;
    case 'smd':
      return SMD_SKIN;
  }
};

/** Fine pin rows along the long edges of ICs. */
const icPins = (): ReactNode => (
  <span
    style={{
      position: 'absolute',
      inset: '3px 0',
      background: `repeating-linear-gradient(90deg, ${mix(GOLD, 70, 'transparent')} 0 1px, transparent 1px 5px)`,
    }}
  />
);

/** Routed buses radiating from the socket out to the board edges, with via nodes at each end. */
function buildTracePaths(): { readonly d: string; readonly node: { x: number; z: number } }[] {
  const rng = seededRandom(23);
  const out: { d: string; node: { x: number; z: number } }[] = [];
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 12; i += 1) {
      const z0 = -165 + i * 30;
      const x0 = sx * 126;
      const run = 260 + rng() * 560;
      const jog = i % 2 === 0 ? 24 : -24;
      const xA = x0 + sx * run * 0.45;
      const xB = xA + sx * 24;
      const xEnd = x0 + sx * run;
      out.push({
        d: `M${x0} ${z0} H${xA} L${xB} ${z0 + jog} H${xEnd}`,
        node: { x: xEnd, z: z0 + jog },
      });
    }
  }
  for (const sz of [-1, 1]) {
    for (let j = 0; j < 9; j += 1) {
      const x0 = -120 + j * 30;
      const run = 90 + rng() * 120;
      out.push({
        d: `M${x0} ${sz * 126} V${sz * (126 + run * 0.5)} L${x0 + 18} ${sz * (126 + run * 0.5 + 18)} V${sz * (126 + run)}`,
        node: { x: x0 + 18, z: sz * (126 + run) },
      });
    }
  }
  return out;
}

const TRACES = buildTracePaths();
const TRACE_STROKE = mix(STRONG, 60, CANVAS);

function BoardTraces() {
  return (
    <svg
      viewBox={`${-BOARD_W / 2} ${-BOARD_D / 2} ${BOARD_W} ${BOARD_D}`}
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ opacity: 0.5 }}
    >
      <g fill="none" stroke={TRACE_STROKE} strokeWidth="1.6" strokeLinejoin="round">
        {TRACES.map((t, i) => (
          <path key={i} d={t.d} />
        ))}
        <rect x={-SOCKET_HALF - 16} y={-SOCKET_HALF - 16} width={(SOCKET_HALF + 16) * 2} height={(SOCKET_HALF + 16) * 2} />
      </g>
      <g fill={TRACE_STROKE}>
        {TRACES.map((t, i) => (
          <circle key={i} cx={t.node.x} cy={t.node.z} r="3.2" />
        ))}
      </g>
    </svg>
  );
}

/** Heatsink fin lines on top, so the VRM blocks read as machined aluminium. */
const finLines = (
  <span
    style={{
      position: 'absolute',
      inset: 4,
      background: `repeating-linear-gradient(90deg, ${mix(INK, 40, 'transparent')} 0 1px, transparent 1px 5px)`,
    }}
  />
);

/** The motherboard: a slab wider than the viewport, populated with parts and routed copper. */
export function PcbBoard() {
  return (
    <>
      <Box3D
        width={BOARD_W}
        height={BOARD_THICKNESS}
        depth={BOARD_D}
        bottom={-BOARD_THICKNESS}
        skin={BOARD_SKIN}
        topChildren={<BoardTraces />}
      />
      {PARTS.map((p, i) => (
        <Box3D
          key={i}
          x={p.x}
          z={p.z}
          width={p.w}
          height={p.h}
          depth={p.d}
          bottom={0}
          skin={skinFor(p.kind)}
          edge={p.kind === 'sink' || p.kind === 'ic' ? EDGE_LIGHT : undefined}
          topChildren={p.kind === 'sink' ? finLines : p.kind === 'ic' ? icPins() : undefined}
        />
      ))}
    </>
  );
}
