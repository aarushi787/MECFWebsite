import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** How far the photo drifts while its frame scrolls out of view. */
const DRIFT_PX = 12;
/** Enlarges the photo enough that the drift never exposes an edge of the frame. */
const COVER_SCALE = 1.12;

/**
 * Restrained hero parallax. Fill a clipping frame (overflow-hidden) with it.
 * Under reduced motion the child renders untouched: no scale, no drift.
 */
export function ParallaxFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, DRIFT_PX]);

  return (
    <div ref={ref} className="h-full w-full">
      <motion.div className="h-full w-full" style={isReduced ? undefined : { y, scale: COVER_SCALE }}>
        {children}
      </motion.div>
    </div>
  );
}
