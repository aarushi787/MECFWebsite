import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type RefObject } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Box3D, type BoxSkin } from './Box3D';

/* ---------- scene geometry (design px; the whole scene is scaled to fit its figure) ---------- */
const STAGE_W = 600;
const STAGE_H = 500;
const PERSPECTIVE = 1500;
const BASE_ROTATE_X = -24;
const BASE_ROTATE_Y = -30;
const MAX_TILT_DEG = 4;
const MAX_SCALE = 1.15;

const DISC_D = 360;
const DISC_THICKNESS = 22;
const SLICE_STEP = 2;
const SLICE_COUNT = DISC_THICKNESS / SLICE_STEP;
const TICK_STEP_DEG = 5;
const MAJOR_TICK_EVERY_DEG = 30;

const BOX_W = 190;
const BOX_D = 120;
const BOX_H = 60;
const BOX_TOP = DISC_THICKNESS + BOX_H;

const COLUMN_X = 262;
const ARM_Y = 150;
const ARM_THICKNESS = 14;
const PROBE_TIP_H = 10;
const PROBE_CLEARANCE = 5;
const PROBE_HOUSING_H = 26;
const PROBE_TIP_BOTTOM = BOX_TOP + PROBE_CLEARANCE;
const PROBE_HOUSING_BOTTOM = ARM_Y - PROBE_HOUSING_H / 2;
const PROBE_SHAFT_H = PROBE_HOUSING_BOTTOM - PROBE_TIP_BOTTOM - PROBE_TIP_H;

/* ---------- scroll choreography ---------- */
const TURN_DEG_AT_END = 24;
const PROBE_X_START = -52;
const PROBE_X_END = 52;
const REST_PROGRESS = 0.3;
const SPRING = { stiffness: 90, damping: 24, mass: 0.6 } as const;
const TILT_SPRING = { stiffness: 60, damping: 18, mass: 0.7 } as const;
const PULSE_S = 2.6;

/* ---------- materials: every colour is derived from the locked tokens ---------- */
const INK = 'var(--ink-primary)';
const CANVAS = 'var(--canvas)';
const INSET = 'var(--canvas-inset)';
const HAIRLINE = 'var(--border-hairline)';
const STRONG = 'var(--line-strong)';
const PASS = 'var(--status-pass)';
const mix = (a: string, pct: number, b: string): string => `color-mix(in srgb, ${a} ${pct}%, ${b})`;

const HIGHLIGHT = mix(CANVAS, 26, 'transparent');
const BRUSH = `repeating-linear-gradient(180deg, ${mix(CANVAS, 30, 'transparent')} 0 1px, transparent 1px 3px)`;

const ENCLOSURE_SKIN: BoxSkin = {
  top: `linear-gradient(135deg, ${mix(INK, 78, CANVAS)} 0%, var(--ink-raised) 42%, ${INK} 100%)`,
  front: `linear-gradient(180deg, ${mix(INK, 90, CANVAS)} 0%, ${INK} 38%, ${mix(INK, 88, 'black')} 100%)`,
  side: `linear-gradient(180deg, ${INK} 0%, ${mix(INK, 78, 'black')} 100%)`,
};
const ENCLOSURE_EDGE = `inset 0 0 0 1px ${mix(CANVAS, 10, 'transparent')}, inset 0 1px 0 ${HIGHLIGHT}`;

const ALUMINUM_SKIN: BoxSkin = {
  top: `${BRUSH}, linear-gradient(90deg, ${mix(STRONG, 30, CANVAS)}, ${mix(STRONG, 52, CANVAS)} 50%, ${mix(STRONG, 34, CANVAS)})`,
  front: `${BRUSH}, linear-gradient(180deg, ${mix(STRONG, 34, CANVAS)}, ${mix(STRONG, 78, CANVAS)})`,
  side: `${BRUSH}, linear-gradient(180deg, ${mix(STRONG, 70, CANVAS)}, ${STRONG})`,
};
const ALUMINUM_EDGE = `inset 0 0 0 1px ${mix(CANVAS, 40, 'transparent')}`;

const COPPER_SKIN: BoxSkin = {
  top: 'var(--accent-copper)',
  front: 'var(--accent-copper)',
  side: 'var(--accent-copper-ink)',
};

const ORIGIN: CSSProperties = { position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d' };

/** A flat disc lying on the floor plane at `lift` px above it. */
const flatDisc = (diameter: number, lift: number, background: string): CSSProperties => ({
  position: 'absolute',
  left: 0,
  top: 0,
  width: diameter,
  height: diameter,
  marginLeft: -diameter / 2,
  marginTop: -diameter / 2,
  borderRadius: '50%',
  background,
  transform: `translateY(${-lift}px) rotateX(90deg)`,
});

const MONO_LABEL: CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'calc(10.5px / var(--stage-scale, 1))',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--ink-muted)',
  whiteSpace: 'nowrap',
};

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Fits the fixed-size scene into whatever width its figure gets. */
function useFitScale(ref: RefObject<HTMLElement | null>): number {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = (): void => setScale(Math.min(MAX_SCALE, node.clientWidth / STAGE_W));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return scale;
}

const TICK_ANGLES = Array.from({ length: 360 / TICK_STEP_DEG }, (_, i) => i * TICK_STEP_DEG);

/** Faint degree ring printed on the turntable top face. */
function DegreeRing() {
  return (
    <svg viewBox="-180 -180 360 360" width="100%" height="100%" aria-hidden="true">
      <circle r="176" fill="none" stroke={HAIRLINE} strokeWidth="1" />
      <circle r="132" fill="none" stroke={HAIRLINE} strokeWidth="1" />
      {TICK_ANGLES.map((deg) => {
        const isMajor = deg % MAJOR_TICK_EVERY_DEG === 0;
        return (
          <line
            key={deg}
            x1="0"
            x2="0"
            y1="-170"
            y2={isMajor ? -154 : -161}
            stroke={HAIRLINE}
            strokeWidth={isMajor ? 1.6 : 1}
            transform={`rotate(${deg})`}
          />
        );
      })}
      <line x1="0" x2="0" y1="-170" y2="-148" stroke="var(--accent-copper)" strokeWidth="2" />
      <path d="M-6 0H6M0 -6V6" stroke={HAIRLINE} strokeWidth="1" />
    </svg>
  );
}

function Pedestal() {
  const slices = Array.from({ length: SLICE_COUNT }, (_, i) => i);
  return (
    <>
      {slices.map((i) => (
        <div
          key={i}
          style={flatDisc(DISC_D, i * SLICE_STEP, mix(STRONG, 8 + i * 3, HAIRLINE))}
        />
      ))}
      <div
        style={{
          ...flatDisc(DISC_D, DISC_THICKNESS, `radial-gradient(circle at 36% 30%, ${CANVAS} 0%, ${INSET} 55%, ${mix(HAIRLINE, 60, INSET)} 100%)`),
          boxShadow: `inset 0 0 0 1px ${HAIRLINE}`,
        }}
      >
        <DegreeRing />
      </div>
    </>
  );
}

const slotStyle: CSSProperties = {
  height: 2,
  borderRadius: 1,
  background: mix('black', 70, 'transparent'),
  boxShadow: `0 1px 0 ${mix(CANVAS, 10, 'transparent')}`,
};

function VentSlots({ count, width, style }: { count: number; width: number; style: CSSProperties }) {
  return (
    <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', gap: 5, ...style }}>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ ...slotStyle, width }} />
      ))}
    </div>
  );
}

const fastenerStyle = (corner: CSSProperties): CSSProperties => ({
  position: 'absolute',
  width: 7,
  height: 7,
  borderRadius: '50%',
  background: `radial-gradient(circle at 35% 30%, ${mix(CANVAS, 70, STRONG)}, ${STRONG} 70%, ${mix(INK, 60, STRONG)})`,
  boxShadow: `0 0 0 1px ${mix('black', 35, 'transparent')}`,
  ...corner,
});

const FASTENER_INSET = 9;
const FASTENER_CORNERS: readonly CSSProperties[] = [
  { left: FASTENER_INSET, top: FASTENER_INSET },
  { right: FASTENER_INSET, top: FASTENER_INSET },
  { left: FASTENER_INSET, bottom: FASTENER_INSET },
  { right: FASTENER_INSET, bottom: FASTENER_INSET },
];

function Enclosure() {
  return (
    <Box3D
      width={BOX_W}
      height={BOX_H}
      depth={BOX_D}
      bottom={DISC_THICKNESS}
      skin={ENCLOSURE_SKIN}
      edge={ENCLOSURE_EDGE}
      topChildren={FASTENER_CORNERS.map((corner, i) => (
        <span key={i} style={fastenerStyle(corner)} />
      ))}
      frontChildren={<VentSlots count={5} width={64} style={{ right: 16, top: 14 }} />}
      sideChildren={<VentSlots count={3} width={40} style={{ left: 16, top: 14 }} />}
    />
  );
}

const armFace: CSSProperties = {
  position: 'absolute',
  left: 0,
  top: 0,
  height: ARM_THICKNESS,
  marginTop: -ARM_THICKNESS / 2,
  backfaceVisibility: 'hidden',
};

interface ProbeArmProps {
  probeX: MotionValue<number>;
}

/** Brushed-aluminum gantry: fixed column + sleeve, a telescoping arm, and the probe that rides it. */
function ProbeArm({ probeX }: ProbeArmProps) {
  const armLength = useTransform(probeX, (x) => COLUMN_X - x);
  const armCenter = useTransform(probeX, (x) => (COLUMN_X + x) / 2);
  const armHalfNeg = useTransform(armLength, (l) => -l / 2);
  return (
    <>
      <Box3D width={78} height={8} depth={78} x={COLUMN_X} bottom={0} skin={ALUMINUM_SKIN} edge={ALUMINUM_EDGE} />
      <Box3D width={24} height={ARM_Y + 56} depth={24} x={COLUMN_X} bottom={8} skin={ALUMINUM_SKIN} edge={ALUMINUM_EDGE} />
      <Box3D
        width={34}
        height={34}
        depth={34}
        x={COLUMN_X}
        bottom={ARM_Y - 17}
        skin={ALUMINUM_SKIN}
        edge={ALUMINUM_EDGE}
        sideChildren={<PivotRing />}
        frontChildren={<PivotRing />}
      />

      {/* Telescoping arm: three long faces whose width follows the probe (end caps hide inside collar and housing). */}
      <motion.div style={{ ...ORIGIN, x: armCenter, y: -ARM_Y }}>
        <motion.div style={{ ...armFace, width: armLength, marginLeft: armHalfNeg, z: ARM_THICKNESS / 2, background: ALUMINUM_SKIN.front }} />
        <motion.div style={{ ...armFace, width: armLength, marginLeft: armHalfNeg, z: -ARM_THICKNESS / 2, rotateY: 180, background: ALUMINUM_SKIN.side }} />
        <motion.div style={{ ...armFace, width: armLength, marginLeft: armHalfNeg, y: -ARM_THICKNESS / 2, rotateX: 90, background: ALUMINUM_SKIN.top }} />
      </motion.div>

      <motion.div style={{ ...ORIGIN, x: probeX }}>
        <Box3D width={30} height={PROBE_HOUSING_H} depth={26} bottom={PROBE_HOUSING_BOTTOM} skin={ALUMINUM_SKIN} edge={ALUMINUM_EDGE} />
        <Box3D width={8} height={PROBE_SHAFT_H} depth={8} bottom={PROBE_TIP_BOTTOM + PROBE_TIP_H} skin={ALUMINUM_SKIN} edge={ALUMINUM_EDGE} />
        <Box3D width={4} height={PROBE_TIP_H} depth={4} bottom={PROBE_TIP_BOTTOM} skin={COPPER_SKIN} />
      </motion.div>
    </>
  );
}

function PivotRing() {
  return (
    <span
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 16,
        height: 16,
        marginLeft: -8,
        marginTop: -8,
        borderRadius: '50%',
        boxShadow: `inset 0 0 0 1px ${mix(INK, 35, 'transparent')}, 0 1px 0 ${HIGHLIGHT}`,
      }}
    />
  );
}

interface ScanMarkerProps {
  probeX: MotionValue<number>;
  isReduced: boolean;
}

const LEADER_RISE = 24;
const LEADER_RUN = 74;
const LABEL_GAP = 8;

/** Sage indicator on the enclosure top, tracking the probe tip, with an elbow leader to a screen-facing label. */
function ScanMarker({ probeX, isReduced }: ScanMarkerProps) {
  return (
    <motion.div style={{ ...ORIGIN, x: probeX, y: -BOX_TOP }}>
      <div style={flatDisc(26, 1, 'transparent')}>
        <motion.div
          style={{ width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(circle, ${mix(PASS, 55, 'transparent')} 0%, transparent 70%)` }}
          animate={isReduced ? undefined : { scale: [1, 1.5, 1], opacity: [0.9, 0.35, 0.9] }}
          transition={{ duration: PULSE_S, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div style={{ ...flatDisc(9, 1.5, PASS), boxShadow: `0 0 0 1.5px ${CANVAS}` }} />

      {/* Counter-rotated so the leader and label always face the viewer. */}
      <div style={{ ...ORIGIN, transformStyle: 'flat', transform: `translateY(-2px) rotateY(${-BASE_ROTATE_Y}deg) rotateX(${-BASE_ROTATE_X}deg)` }}>
        <svg width="1" height="1" style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} aria-hidden="true">
          <polyline
            points={`0,0 ${-LEADER_RISE},${-LEADER_RISE} ${-LEADER_RUN},${-LEADER_RISE}`}
            fill="none"
            stroke={INK}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span style={{ ...MONO_LABEL, position: 'absolute', right: LEADER_RUN + LABEL_GAP, top: -LEADER_RISE, transform: 'translateY(-50%)' }}>
          Scanning · Pass
        </span>
      </div>
    </motion.div>
  );
}

interface TurntableStageProps {
  /** 0 → 1 as the hero scrolls out of view. */
  scroll: MotionValue<number>;
  isReduced: boolean;
}

/**
 * Pure CSS-3D hero stage: a turntable carrying a machined navy enclosure, with a near-field
 * probe arm hovering over it. No WebGL; transform and opacity only.
 */
export function TurntableStage({ scroll, isReduced }: TurntableStageProps) {
  const figureRef = useRef<HTMLElement>(null);
  const scale = useFitScale(figureRef);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const canScrollGlide = isDesktop && !isReduced;
  const canTilt = hasFinePointer && !isReduced;

  // One spring-smoothed progress value drives turn + probe; at rest it parks on a composed pose.
  const target = useMotionValue(REST_PROGRESS);
  const progress = useSpring(target, SPRING);
  useEffect(() => {
    if (!canScrollGlide) {
      target.set(REST_PROGRESS);
      progress.jump(REST_PROGRESS);
      return;
    }
    target.set(scroll.get());
    return scroll.on('change', (v) => target.set(v));
  }, [canScrollGlide, scroll, target, progress]);

  const turn = useTransform(progress, [0, 1], [0, TURN_DEG_AT_END]);
  const probeX = useTransform(progress, [0, 1], [PROBE_X_START, PROBE_X_END]);

  const tiltX = useSpring(0, TILT_SPRING);
  const tiltY = useSpring(0, TILT_SPRING);
  const sceneRotateX = useTransform(tiltX, (v) => BASE_ROTATE_X + v);
  const sceneRotateY = useTransform(tiltY, (v) => BASE_ROTATE_Y + v);

  useEffect(() => {
    if (!canTilt) {
      tiltX.set(0);
      tiltY.set(0);
      return;
    }
    const onMove = (e: PointerEvent): void => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      tiltY.set(nx * MAX_TILT_DEG);
      tiltX.set(-ny * MAX_TILT_DEG);
    };
    const onLeave = (): void => {
      tiltX.set(0);
      tiltY.set(0);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [canTilt, tiltX, tiltY]);

  const frameStyle = {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: STAGE_W,
    height: STAGE_H,
    transform: `translate(-50%, -50%) scale(${scale})`,
    perspective: PERSPECTIVE,
    '--stage-scale': scale,
  } as CSSProperties;

  return (
    <figure
      ref={figureRef}
      aria-hidden="true"
      className="relative col-span-12 m-0 aspect-[6/5] min-w-0 select-none overflow-visible lg:col-span-6"
    >
      <div style={frameStyle}>
        <motion.div style={{ ...ORIGIN, left: STAGE_W / 2, top: STAGE_H * 0.64, rotateX: sceneRotateX, rotateY: sceneRotateY }}>
          {/* Ambient floor shadow, one pixel under the pedestal. */}
          <div
            style={flatDisc(
              DISC_D * 1.45,
              -1,
              `radial-gradient(closest-side, ${mix(INK, 22, 'transparent')} 0%, ${mix(INK, 9, 'transparent')} 58%, transparent 100%)`,
            )}
          />
          <motion.div style={{ ...ORIGIN, rotateY: turn }}>
            <Pedestal />
            <Enclosure />
          </motion.div>
          <ProbeArm probeX={probeX} />
          <ScanMarker probeX={probeX} isReduced={isReduced} />
        </motion.div>
      </div>
    </figure>
  );
}
