import type { KeyboardEvent, RefObject } from 'react';
import { motion, type MotionValue } from 'framer-motion';
import { Cpu, PencilRuler, ShieldCheck, Thermometer, type LucideIcon } from 'lucide-react';
import { ORBIT_STAGES } from '../../data/orbitContent';
import { DURATION, EASE } from '../../motion/tokens';

// Geometry in a 400 x 400 viewBox, centred on (200, 200).
const C = 200;
const TICK_OUTER = 192;
const TICK_MINOR_INNER = 183;
const TICK_MAJOR_INNER = 176;
const TICK_STEP_DEG = 5;
const TICK_MAJOR_EVERY = 6;
const POINTER_INNER = 48;
const POINTER_OUTER = 172;
const ARC_SPAN_DEG = 70;
const ARROW_ANGLES = [-22, -46] as const;
const BUTTON_RADIUS_PCT = 29.5;

const SAGE = '#6FA085';
const ICONS: readonly LucideIcon[] = [PencilRuler, Cpu, Thermometer, ShieldCheck];
/** Compass position of each quadrant button, clockwise from the top. */
const BUTTON_POS: readonly { x: number; y: number }[] = [
  { x: 50, y: 50 - BUTTON_RADIUS_PCT },
  { x: 50 + BUTTON_RADIUS_PCT, y: 50 },
  { x: 50, y: 50 + BUTTON_RADIUS_PCT },
  { x: 50 - BUTTON_RADIUS_PCT, y: 50 },
];
const LABEL_CELL: readonly string[] = [
  'col-start-2 row-start-1 text-center',
  'col-start-3 row-start-2 text-left',
  'col-start-2 row-start-3 text-center',
  'col-start-1 row-start-2 text-right',
];

const polar = (angleDeg: number, r: number): { x: number; y: number } => {
  const a = (angleDeg * Math.PI) / 180;
  return { x: C + r * Math.sin(a), y: C - r * Math.cos(a) };
};

const ARC_START = polar(-ARC_SPAN_DEG, POINTER_OUTER);
const ARC_END = polar(0, POINTER_OUTER);
const ARC_PATH = `M ${ARC_START.x} ${ARC_START.y} A ${POINTER_OUTER} ${POINTER_OUTER} 0 0 1 ${ARC_END.x} ${ARC_END.y}`;

const TICKS = Array.from({ length: 360 / TICK_STEP_DEG }, (_, k) => {
  const isMajor = k % TICK_MAJOR_EVERY === 0;
  return { angle: k * TICK_STEP_DEG, isMajor };
});

interface OrbitDialProps {
  active: number;
  rotate: MotionValue<number>;
  onSelect: (index: number) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  buttonRefs: RefObject<(HTMLButtonElement | null)[]>;
}

/** Everything that turns with scroll: tick ring, glow arc, pointer and flow arrows. No text. */
function RotatingLayer({ rotate }: { rotate: MotionValue<number> }) {
  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ rotate }} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="h-full w-full">
        {TICKS.map((t) => (
          <line
            key={t.angle}
            x1={C}
            x2={C}
            y1={C - (t.isMajor ? TICK_MAJOR_INNER : TICK_MINOR_INNER)}
            y2={C - TICK_OUTER}
            transform={`rotate(${t.angle} ${C} ${C})`}
            stroke="white"
            strokeOpacity={t.isMajor ? 0.6 : 0.26}
            strokeWidth={t.isMajor ? 1.6 : 1}
          />
        ))}
        <path d={ARC_PATH} fill="none" stroke="#D88A45" strokeOpacity="0.22" strokeWidth="12" strokeLinecap="round" />
        <path d={ARC_PATH} fill="none" stroke="#D88A45" strokeWidth="3" strokeLinecap="round" />
        <line x1={C} x2={C} y1={C - POINTER_INNER} y2={C - POINTER_OUTER} stroke="#D88A45" strokeWidth="2" strokeLinecap="round" />
        <line x1={C} x2={C} y1={C - POINTER_INNER} y2={C - POINTER_OUTER} stroke="#D88A45" strokeOpacity="0.25" strokeWidth="8" strokeLinecap="round" />
        <polygon points={`${C},${C - 190} ${C - 8},${C - 170} ${C + 8},${C - 170}`} fill="#D88A45" />
        {ARROW_ANGLES.map((angle) => {
          const p = polar(angle, POINTER_OUTER);
          return (
            <path
              key={angle}
              d="M -5 -6 L 3 0 L -5 6"
              transform={`translate(${p.x} ${p.y}) rotate(${angle})`}
              fill="none"
              stroke="#D88A45"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </motion.div>
  );
}

/** Fixed rings and the hub-to-quadrant spokes. Spokes up to the active stage turn sage. */
function StaticLayer({ active }: { active: number }) {
  return (
    <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx={C} cy={C} r="150" fill="none" stroke="white" strokeOpacity="0.1" />
      <circle cx={C} cy={C} r="96" fill="none" stroke="white" strokeOpacity="0.1" strokeDasharray="2 6" />
      {BUTTON_POS.map((pos, i) => (
        <line
          key={i}
          x1={C}
          y1={C}
          x2={(pos.x / 100) * 400}
          y2={(pos.y / 100) * 400}
          stroke={i <= active ? SAGE : 'white'}
          strokeOpacity={i <= active ? 0.85 : 0.12}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

function QuadrantButton({
  index,
  active,
  onSelect,
  buttonRefs,
}: {
  index: number;
  active: number;
  onSelect: (index: number) => void;
  buttonRefs: RefObject<(HTMLButtonElement | null)[]>;
}) {
  const stage = ORBIT_STAGES[index];
  const Icon = ICONS[index];
  const pos = BUTTON_POS[index];
  const isActive = index === active;
  const isDone = index < active;
  const tone = isActive
    ? 'border-[var(--mecf-amber)] bg-[var(--mecf-amber)] text-[var(--mecf-ink)]'
    : isDone
      ? 'border-[#6FA085] bg-[#10241f] text-[#A9CDB8]'
      : 'border-white/30 bg-[var(--mecf-ink)] text-white/80 hover:border-white/70';
  return (
    <button
      ref={(el) => {
        buttonRefs.current[index] = el;
      }}
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-label={`Service ${stage.n}: ${stage.title}`}
      tabIndex={isActive ? 0 : -1}
      onClick={() => onSelect(index)}
      className={`absolute flex aspect-square w-[15%] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${tone}`}
      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
    >
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      <span className="font-mono text-[11px] font-bold leading-none">{stage.n}</span>
    </button>
  );
}

/** Radial dial: scroll turns the outer ring and pointer; hub, buttons and labels stay upright. */
export function OrbitDial({ active, rotate, onSelect, onKeyDown, buttonRefs }: OrbitDialProps) {
  return (
    <div
      className="mx-auto grid items-center gap-x-2 gap-y-3"
      style={{
        gridTemplateColumns: '84px var(--orbit-dial) 84px',
        gridTemplateRows: 'auto var(--orbit-dial) auto',
      }}
    >
      {ORBIT_STAGES.map((stage, i) => (
        <p
          key={stage.n}
          aria-hidden="true"
          className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-200 ${LABEL_CELL[i]} ${
            i === active ? 'text-[var(--mecf-amber)]' : i < active ? 'text-[#A9CDB8]' : 'text-white/55'
          }`}
        >
          {stage.lifecycle}
        </p>
      ))}

      <div
        role="tablist"
        aria-label="MECF services"
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className="relative col-start-2 row-start-2 h-full w-full"
      >
        <StaticLayer active={active} />
        <RotatingLayer rotate={rotate} />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          transition={{ duration: DURATION.base, ease: EASE }}
          className="absolute left-1/2 top-1/2 flex aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[var(--mecf-amber)]/45 bg-[var(--mecf-ink)]"
        >
          <span className="font-display text-[15px] font-extrabold leading-none tracking-tight text-white">MECF</span>
          <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/55">Pune</span>
        </motion.div>
        {ORBIT_STAGES.map((_, i) => (
          <QuadrantButton key={i} index={i} active={active} onSelect={onSelect} buttonRefs={buttonRefs} />
        ))}
      </div>
    </div>
  );
}
