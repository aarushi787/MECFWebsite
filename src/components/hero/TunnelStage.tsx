import { useRef, type PointerEvent } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { LAB_DOSSIERS } from '../../data/labDossiers';

const FRAME_COUNT = 16;
const GAP = 130;
const LOOP = FRAME_COUNT * GAP;
const PERSPECTIVE = 900;
/** How far in front of the vanishing plane the nearest frame sits. */
const NEAR = 260;
const DRIFT_PX_PER_S = 60;
/** Extra travel added while the hero scrolls out of view. */
const SCROLL_TRAVEL = 1100;
const PARALLAX_PCT = 28;
/** One lab gate every few frames: 16 frames across 4 labs. */
const GATE_EVERY = FRAME_COUNT / LAB_DOSSIERS.length;

const smooth = (t: number): number => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** Distance from the camera to a frame, wrapping so the tunnel never ends. */
const distanceAhead = (index: number, camera: number): number => (((index * GAP - camera) % LOOP) + LOOP) % LOOP;

interface TunnelFrameProps {
  index: number;
  camera: MotionValue<number>;
}

function TunnelFrame({ index, camera }: TunnelFrameProps) {
  const z = useTransform(camera, (c) => NEAR - distanceAhead(index, c));
  // Fade in just past the camera and out toward the vanishing point, so frames never pop.
  const opacity = useTransform(camera, (c) => {
    const d = distanceAhead(index, c);
    return smooth(d / (GAP * 0.9)) * (1 - smooth((d - LOOP * 0.5) / (LOOP * 0.5)));
  });
  const gate = index % GATE_EVERY === 0 ? LAB_DOSSIERS[index / GATE_EVERY] : undefined;
  const isChamber = gate?.slug === 'emi-emc';

  return (
    <motion.div
      aria-hidden="true"
      style={{ z, opacity }}
      className={`absolute inset-0 m-auto h-[470px] w-[740px] rounded-md border ${
        isChamber ? 'border-[var(--accent-copper)]' : gate ? 'border-[var(--ink-primary)]/55' : 'border-[var(--ink-primary)]/25'
      }`}
    >
      {gate && (
        <span
          className={`absolute left-4 top-3 font-mono text-xs uppercase tracking-[0.14em] ${
            isChamber ? 'text-[var(--accent-copper-ink)]' : 'text-[var(--ink-muted)]'
          }`}
        >
          {gate.n} · {gate.pill}
        </span>
      )}
    </motion.div>
  );
}

interface TunnelStageProps {
  /** 0 to 1 as the hero scrolls away; pushes the camera deeper into the tunnel. */
  scroll: MotionValue<number>;
  isReduced: boolean;
}

/**
 * CSS-3D tunnel of hairline frames receding to a vanishing point. The camera drifts forward on its own,
 * moves faster as the page scrolls, and the vanishing point follows the pointer. The four labelled gates are
 * the four labs, ending in the copper EMI/EMC chamber. Reduced motion freezes it at rest.
 */
export function TunnelStage({ scroll, isReduced }: TunnelStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const drift = useRef(0);
  const camera = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (isReduced || !isInView) return;
    drift.current += (delta / 1000) * DRIFT_PX_PER_S;
    camera.set(drift.current + scroll.get() * SCROLL_TRAVEL);
  });

  const pointerX = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 90, damping: 20 });
  const originX = useTransform(pointerX, (v) => 50 + v * PARALLAX_PCT);
  const originY = useTransform(pointerY, (v) => 50 + v * PARALLAX_PCT);
  const perspectiveOrigin = useMotionTemplate`${originX}% ${originY}%`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (isReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="flex w-full flex-col items-center">
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative h-[520px] w-full overflow-hidden"
        style={{ perspective: PERSPECTIVE, perspectiveOrigin }}
      >
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          {Array.from({ length: FRAME_COUNT }, (_, i) => (
            <TunnelFrame key={i} index={i} camera={camera} />
          ))}
        </div>
      </motion.div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
        {LAB_DOSSIERS.map((d) => `${d.n} ${d.pill}`).join(' → ')}
      </p>
    </div>
  );
}
