import type { CSSProperties, ReactNode } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { Box3D } from './Box3D';
import {
  BLACK_SKIN,
  CANVAS,
  CASING_SKIN,
  CYAN,
  EDGE_LIGHT,
  GOLD,
  GREEN,
  ORIGIN,
  STRONG,
  flatRect,
  mix,
} from './materials';

const SOCKET = 236;
const SOCKET_H = 6;
const SUBSTRATE = 196;
const SUBSTRATE_H = 5;
const GLASS = 184;
const CASING = 176;
const CASING_H = 16;
const PIN_LENGTH = 30;
const PIN_PITCH = 7;
const CORNER_LINE_H = 170;
const BOB_PX = 4;

interface LayerSpec {
  /** Resting height above the board, scaled up as the hero scrolls away ("explode"). */
  readonly base: number;
  /** Seconds for one float cycle. */
  readonly cycle: number;
}

const SUBSTRATE_LAYER: LayerSpec = { base: 46, cycle: 5.2 };
const GLASS_A_LAYER: LayerSpec = { base: 84, cycle: 4.6 };
const GLASS_B_LAYER: LayerSpec = { base: 118, cycle: 5.8 };
const CASING_LAYER: LayerSpec = { base: 156, cycle: 4.2 };

interface FloatingProps {
  readonly spec: LayerSpec;
  readonly explode: MotionValue<number>;
  readonly isReduced: boolean;
  readonly children: ReactNode;
}

/** One exploded layer: scroll sets its height, a slow bob keeps it alive. */
function Floating({ spec, explode, isReduced, children }: FloatingProps) {
  const lift = useTransform(explode, (e) => -spec.base * e);
  return (
    <motion.div style={{ ...ORIGIN, y: lift }}>
      <motion.div
        style={ORIGIN}
        animate={isReduced ? undefined : { y: [0, -BOB_PX, 0] }}
        transition={{ duration: spec.cycle, repeat: Infinity, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const lgaDots = (
  <span
    style={{
      position: 'absolute',
      inset: 26,
      border: `1px solid ${mix(STRONG, 70, 'transparent')}`,
      background: `radial-gradient(circle, ${mix(GOLD, 85, 'transparent')} 1.1px, transparent 1.6px) 0 0 / 7px 7px`,
    }}
  />
);

const pinRow = (transform: string): CSSProperties => ({
  position: 'absolute',
  left: 0,
  top: 0,
  width: SUBSTRATE,
  height: PIN_LENGTH,
  marginLeft: -SUBSTRATE / 2,
  marginTop: -PIN_LENGTH / 2,
  background: `repeating-linear-gradient(90deg, ${GOLD} 0 2px, transparent 2px ${PIN_PITCH}px)`,
  transform,
});

/** Gold pins hanging under the substrate, as four planes so each side reads from any tilt. */
function Pins() {
  const y = PIN_LENGTH / 2;
  const half = SUBSTRATE / 2;
  return (
    <>
      <div style={pinRow(`translate3d(0, ${y}px, ${half}px)`)} />
      <div style={pinRow(`translate3d(0, ${y}px, ${-half}px) rotateY(180deg)`)} />
      <div style={pinRow(`translate3d(${half}px, ${y}px, 0) rotateY(90deg)`)} />
      <div style={pinRow(`translate3d(${-half}px, ${y}px, 0) rotateY(-90deg)`)} />
    </>
  );
}

const glassFill = (opacity: number): string =>
  `linear-gradient(135deg, ${mix(CANVAS, opacity + 10, 'transparent')}, ${mix(CYAN, opacity, 'transparent')} 60%, ${mix(CANVAS, opacity, 'transparent')})`;

const glassPlane = (opacity: number): CSSProperties => ({
  ...flatRect(GLASS, GLASS, 0, glassFill(opacity)),
  boxShadow: `inset 0 0 0 1px ${mix(CANVAS, 70, 'transparent')}, 0 0 0 1px ${mix(STRONG, 30, 'transparent')}`,
});

/** Green routing etched into a translucent layer. */
function GlassTraces({ variant }: { variant: 'bus' | 'grid' }) {
  return (
    <svg viewBox="-92 -92 184 184" width="100%" height="100%" aria-hidden="true">
      {variant === 'bus' ? (
        <g fill="none" stroke={GREEN} strokeWidth="1.4" opacity="0.75">
          <path d="M-90 -40 H-50 L-30 -20 H-10" />
          <path d="M90 -40 H50 L30 -20 H10" />
          <path d="M-90 40 H-50 L-30 20 H-10" />
          <path d="M90 40 H50 L30 20 H10" />
          <path d="M-40 -90 V-50 L-20 -30 V-10" />
          <path d="M40 90 V50 L20 30 V10" />
          <rect x="-34" y="-34" width="68" height="68" />
        </g>
      ) : (
        <g fill="none" stroke={GREEN} strokeWidth="1" opacity="0.6">
          <rect x="-60" y="-60" width="120" height="120" />
          <rect x="-36" y="-36" width="72" height="72" />
          <path d="M-60 0 H-36 M36 0 H60 M0 -60 V-36 M0 36 V60" />
        </g>
      )}
      <g fill={GREEN} opacity="0.85">
        {variant === 'bus' ? (
          <>
            <circle cx="-10" cy="-20" r="2.6" />
            <circle cx="10" cy="-20" r="2.6" />
            <circle cx="-10" cy="20" r="2.6" />
            <circle cx="10" cy="20" r="2.6" />
            <circle cx="-20" cy="-10" r="2.6" />
            <circle cx="20" cy="10" r="2.6" />
          </>
        ) : (
          <>
            <circle cx="-60" cy="-60" r="2.6" />
            <circle cx="60" cy="-60" r="2.6" />
            <circle cx="-60" cy="60" r="2.6" />
            <circle cx="60" cy="60" r="2.6" />
          </>
        )}
      </g>
    </svg>
  );
}

/** The MECF emblem geometry redrawn in green, lit from within, for the processor lid. */
function MecfGlyph() {
  const trace = mix(GREEN, 100, 'transparent');
  const body = mix(GREEN, 52, CANVAS);
  return (
    <svg
      viewBox="0 0 160 132"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ filter: `drop-shadow(0 0 5px ${mix(GREEN, 65, 'transparent')})` }}
    >
      <g fill="none" stroke={trace} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 44 106 L 44 74 L 35 65 L 35 34" />
        <path d="M 55 104 L 55 68 L 46 59 L 46 21" />
        <path d="M 66 102 L 66 61 L 57 52 L 57 9" />
        <path d="M 116 106 L 116 74 L 125 65 L 125 34" />
        <path d="M 105 104 L 105 68 L 114 59 L 114 21" />
        <path d="M 94 102 L 94 61 L 103 52 L 103 9" />
      </g>
      <g fill={trace}>
        <circle cx="35" cy="34" r="4.5" />
        <circle cx="46" cy="21" r="4.5" />
        <circle cx="57" cy="9" r="4.5" />
        <circle cx="125" cy="34" r="4.5" />
        <circle cx="114" cy="21" r="4.5" />
        <circle cx="103" cy="9" r="4.5" />
      </g>
      <circle cx="80" cy="25" r="14" fill="none" stroke={body} strokeWidth="7.5" />
      <line x1="80" y1="39" x2="80" y2="101" stroke={body} strokeWidth="4.5" />
      <path d="M 14 114 Q 80 91 146 114 Q 80 101 14 114 Z" fill={body} />
    </svg>
  );
}

const CORNERS: readonly (readonly [number, number])[] = [
  [-SUBSTRATE / 2, -SUBSTRATE / 2],
  [SUBSTRATE / 2, -SUBSTRATE / 2],
  [-SUBSTRATE / 2, SUBSTRATE / 2],
  [SUBSTRATE / 2, SUBSTRATE / 2],
];

/** Fine dashed pathways joining the layers back to the socket; they lengthen as the stack explodes. */
function ConnectorLines({ explode }: { explode: MotionValue<number> }) {
  return (
    <>
      {CORNERS.map(([x, z]) => (
        <motion.div
          key={`${x}:${z}`}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 1,
            height: CORNER_LINE_H,
            marginLeft: -0.5,
            marginTop: -CORNER_LINE_H,
            x,
            y: -SOCKET_H,
            z,
            scaleY: explode,
            originY: 1,
            background: `repeating-linear-gradient(180deg, ${mix(GREEN, 70, 'transparent')} 0 4px, transparent 4px 8px)`,
          }}
        />
      ))}
    </>
  );
}

interface ProcessorStackProps {
  readonly explode: MotionValue<number>;
  readonly isReduced: boolean;
}

/** Socket plus four floating layers: pinned substrate, two translucent routing layers, and the lidded die. */
export function ProcessorStack({ explode, isReduced }: ProcessorStackProps) {
  return (
    <>
      <Box3D
        width={SOCKET}
        height={SOCKET_H}
        depth={SOCKET}
        bottom={0}
        skin={BLACK_SKIN}
        edge={EDGE_LIGHT}
        topChildren={lgaDots}
      />
      <div
        style={flatRect(
          SOCKET * 1.5,
          SOCKET * 1.5,
          SOCKET_H + 1,
          `radial-gradient(closest-side, ${mix(CANVAS, 70, 'transparent')} 0%, ${mix(CYAN, 55, 'transparent')} 38%, transparent 100%)`,
        )}
      />
      <ConnectorLines explode={explode} />

      <Floating spec={SUBSTRATE_LAYER} explode={explode} isReduced={isReduced}>
        <Pins />
        <Box3D
          width={SUBSTRATE}
          height={SUBSTRATE_H}
          depth={SUBSTRATE}
          bottom={0}
          skin={BLACK_SKIN}
          edge={`inset 0 0 0 1px ${mix(GOLD, 55, 'transparent')}`}
        />
      </Floating>

      <Floating spec={GLASS_A_LAYER} explode={explode} isReduced={isReduced}>
        <div style={glassPlane(20)}>
          <GlassTraces variant="bus" />
        </div>
      </Floating>

      <Floating spec={GLASS_B_LAYER} explode={explode} isReduced={isReduced}>
        <div style={glassPlane(14)}>
          <GlassTraces variant="grid" />
        </div>
      </Floating>

      <Floating spec={CASING_LAYER} explode={explode} isReduced={isReduced}>
        <Box3D
          width={CASING}
          height={CASING_H}
          depth={CASING}
          bottom={0}
          skin={CASING_SKIN}
          edge={EDGE_LIGHT}
          topChildren={
            <span
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 96,
                height: 80,
                marginLeft: -48,
                marginTop: -40,
              }}
            >
              <MecfGlyph />
            </span>
          }
        />
      </Floating>
    </>
  );
}

