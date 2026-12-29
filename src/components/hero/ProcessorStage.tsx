import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type RefObject } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { PcbBoard } from './PcbBoard';
import { ProcessorStack } from './ProcessorStack';
import { ORIGIN } from './materials';

const FRAME_W = 1000;
const FRAME_H = 560;
const ROOT_X = FRAME_W / 2;
const ROOT_Y = 240;
const PERSPECTIVE = 1500;
const BASE_ROTATE_X = -48;
const MAX_TILT_X_DEG = 3;
const MAX_TILT_Y_DEG = 5;
const MIN_SCALE = 0.72;
const MAX_SCALE = 1.3;
const SCALE_DIVISOR = 1300;
const EXPLODE_AT_REST = 1;
const EXPLODE_AT_END = 1.45;
const SPRING = { stiffness: 90, damping: 24, mass: 0.6 } as const;
const TILT_SPRING = { stiffness: 60, damping: 18, mass: 0.7 } as const;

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

/** Fits the fixed-size scene to its figure's width. */
function useFitScale(figure: RefObject<HTMLElement | null>): number {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const node = figure.current;
    if (!node) return;
    const measure = (): void => setScale(Math.min(MAX_SCALE, Math.max(MIN_SCALE, node.clientWidth / SCALE_DIVISOR)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [figure]);
  return scale;
}

interface ProcessorStageProps {
  /** 0 → 1 as the hero scrolls out of view. */
  readonly scroll: MotionValue<number>;
  readonly isReduced: boolean;
}

/**
 * Bottom visual: an exploded processor floating over a full-width motherboard, in pure CSS 3D
 * (no WebGL). Pointer tilt and scroll "explode" are desktop-only; everywhere else it holds a still pose.
 */
export function ProcessorStage({ scroll, isReduced }: ProcessorStageProps) {
  const figureRef = useRef<HTMLElement>(null);
  const scale = useFitScale(figureRef);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const canScroll = isDesktop && !isReduced;
  const canTilt = hasFinePointer && !isReduced;

  const target = useMotionValue(0);
  const progress = useSpring(target, SPRING);
  useEffect(() => {
    if (!canScroll) {
      target.set(0);
      progress.jump(0);
      return;
    }
    target.set(scroll.get());
    return scroll.on('change', (v) => target.set(v));
  }, [canScroll, scroll, target, progress]);
  const explode = useTransform(progress, [0, 1], [EXPLODE_AT_REST, EXPLODE_AT_END]);

  const tiltX = useSpring(0, TILT_SPRING);
  const tiltY = useSpring(0, TILT_SPRING);
  const sceneRotateX = useTransform(tiltX, (v) => BASE_ROTATE_X + v);

  useEffect(() => {
    if (!canTilt) {
      tiltX.set(0);
      tiltY.set(0);
      return;
    }
    const onMove = (e: PointerEvent): void => {
      tiltY.set((e.clientX / window.innerWidth - 0.5) * 2 * MAX_TILT_Y_DEG);
      tiltX.set(-(e.clientY / window.innerHeight - 0.5) * 2 * MAX_TILT_X_DEG);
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
    top: 0,
    width: FRAME_W,
    height: FRAME_H,
    transform: `translateX(-50%) scale(${scale})`,
    transformOrigin: 'top center',
    perspective: PERSPECTIVE,
  } as CSSProperties;

  return (
    <figure
      ref={figureRef}
      aria-hidden="true"
      className="relative m-0 h-[clamp(320px,34vw,500px)] w-full select-none overflow-hidden"
    >
      <div style={frameStyle}>
        <motion.div style={{ ...ORIGIN, left: ROOT_X, top: ROOT_Y, rotateX: sceneRotateX, rotateY: tiltY }}>
          <PcbBoard />
          <ProcessorStack explode={explode} isReduced={isReduced} />
        </motion.div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,var(--canvas-hero),transparent)]"
      />
    </figure>
  );
}
