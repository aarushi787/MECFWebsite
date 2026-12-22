import { motion } from 'framer-motion';

interface CircuitTracesProps {
  readonly isReduced: boolean;
}

const VIEW_W = 1440;
const VIEW_H = 720;
const DRAW_S = 1.8;
const STAGGER_S = 0.12;

/** Angular PCB routing entering from the left edge; mirrored for the right so the scene stays symmetrical. */
const PATHS: readonly string[] = [
  'M0 200 H100 L140 240 H190',
  'M0 250 H70 L110 290 H210 L250 330 H300',
  'M0 310 H40 L80 350 H150 L190 390 V430',
  'M0 380 H90 L130 420 H240',
  'M0 450 H60 L100 490 H200 L240 530 H320',
  'M0 520 H120 L160 560 H260',
];

const NODES: readonly (readonly [number, number])[] = [
  [190, 240],
  [300, 330],
  [190, 430],
  [240, 420],
  [320, 530],
  [260, 560],
  [140, 240],
  [110, 290],
];

function Side({ isReduced }: CircuitTracesProps) {
  return (
    <g>
      {PATHS.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="var(--brand-green)"
          strokeWidth="1.2"
          strokeLinejoin="round"
          opacity="0.38"
          initial={isReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: DRAW_S, delay: i * STAGGER_S, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
      {NODES.map(([x, y]) => (
        <circle key={`${x}:${y}`} cx={x} cy={y} r="4" fill="var(--canvas-hero)" stroke="var(--brand-green)" strokeWidth="1.2" opacity="0.5" />
      ))}
    </g>
  );
}

/** Delicate green board routing behind the headline, entering from both edges. Decorative only. */
export function CircuitTraces({ isReduced }: CircuitTracesProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
    >
      <Side isReduced={isReduced} />
      <g transform={`translate(${VIEW_W} 0) scale(-1 1)`}>
        <Side isReduced={isReduced} />
      </g>
    </svg>
  );
}
