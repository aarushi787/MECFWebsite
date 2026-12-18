import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { jumpWhenReady } from '../engine/scroll';

interface CinematicHeroProps {
  onNavigate: (pageId: string) => void;
}

/* ---------- Isometric drawing helpers (2:1 projection, no external assets) ---------- */

const HALF_W = 110;
const HALF_H = 52;
const CX = 300;

/** Point on a layer's top face; u and v run from -1 to 1 along the two iso axes. */
const pt = (cy: number, u: number, v: number): [number, number] => [
  CX + (u - v) * (HALF_W / 2),
  cy + (u + v) * (HALF_H / 2),
];
const poly = (points: readonly (readonly [number, number])[]): string => points.map((p) => p.join(',')).join(' ');

const TOP = (cy: number) => poly([[CX, cy - HALF_H], [CX + HALF_W, cy], [CX, cy + HALF_H], [CX - HALF_W, cy]]);
const LEFT = (cy: number, t: number) =>
  poly([[CX - HALF_W, cy], [CX, cy + HALF_H], [CX, cy + HALF_H + t], [CX - HALF_W, cy + t]]);
const RIGHT = (cy: number, t: number) =>
  poly([[CX, cy + HALF_H], [CX + HALF_W, cy], [CX + HALF_W, cy + t], [CX, cy + HALF_H + t]]);

const INK = '#0B162C';
const AMBER = '#D88A45';
const SAGE = '#2F6F52';
const STROKE = '#94A3B8';

interface SlabProps {
  cy: number;
  t: number;
  top: string;
  left: string;
  right: string;
  stroke?: string;
}

function Slab({ cy, t, top, left, right, stroke = STROKE }: SlabProps) {
  return (
    <g strokeLinejoin="round" stroke={stroke} strokeWidth="1">
      <polygon points={LEFT(cy, t)} fill={left} />
      <polygon points={RIGHT(cy, t)} fill={right} />
      <polygon points={TOP(cy)} fill={top} />
    </g>
  );
}

const GRID = [-0.6, -0.3, 0, 0.3, 0.6] as const;

const LID_Y = 100;
const PCB_Y = 225;
const SINK_Y = 360;
const BASE_Y = 480;

/** Top: perforated RF shield lid. */
function Lid() {
  return (
    <g>
      <Slab cy={LID_Y} t={10} top="#E2E8F0" left="#CBD5E1" right="#B4C0D0" />
      {GRID.flatMap((u) =>
        GRID.map((v) => {
          const [x, y] = pt(LID_Y, u, v);
          return <ellipse key={`${u}-${v}`} cx={x} cy={y} rx="4.2" ry="2.1" fill="#8FA0B5" />;
        }),
      )}
      <circle cx={pt(LID_Y, 0.85, 0.85)[0]} cy={pt(LID_Y, 0.85, 0.85)[1]} r="3.2" fill={AMBER} />
    </g>
  );
}

function Chip({ cy, u, v, w = 22, h = 9, accent = false }: { cy: number; u: number; v: number; w?: number; h?: number; accent?: boolean }) {
  const [x, y] = pt(cy, u, v);
  const hw = w / 2;
  const hh = w / 4;
  return (
    <g strokeLinejoin="round" stroke={accent ? AMBER : '#334155'} strokeWidth="1">
      <polygon points={poly([[x - hw, y], [x, y + hh], [x, y + hh + h], [x - hw, y + h]])} fill="#334155" />
      <polygon points={poly([[x, y + hh], [x + hw, y], [x + hw, y + h], [x, y + hh + h]])} fill="#1E293B" />
      <polygon points={poly([[x, y - hh], [x + hw, y], [x, y + hh], [x - hw, y]])} fill={accent ? '#F3D9BE' : '#475569'} />
    </g>
  );
}

/** Upper-mid: populated PCB with sage traces and amber pads. */
function Pcb() {
  const a = pt(PCB_Y, -0.8, -0.2);
  const b = pt(PCB_Y, -0.2, -0.2);
  const c = pt(PCB_Y, -0.2, 0.5);
  const d = pt(PCB_Y, 0.55, 0.5);
  const e = pt(PCB_Y, 0.55, -0.6);
  const f = pt(PCB_Y, 0.9, -0.6);
  const g = pt(PCB_Y, -0.7, 0.6);
  const h = pt(PCB_Y, 0.1, 0.6);
  return (
    <g>
      <Slab cy={PCB_Y} t={8} top="#DCEBE3" left="#A9C7B6" right="#8FB5A0" stroke={SAGE} />
      <g fill="none" stroke={SAGE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points={poly([a, b, c, d])} />
        <polyline points={poly([d, e, f])} />
        <polyline points={poly([g, h])} />
      </g>
      {[a, f, g, h].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={AMBER} />
      ))}
      <Chip cy={PCB_Y} u={-0.1} v={0.05} w={34} h={10} accent />
      <Chip cy={PCB_Y} u={0.55} v={0.1} />
      <Chip cy={PCB_Y} u={-0.55} v={-0.45} w={18} h={7} />
    </g>
  );
}

const FIN_V = [-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7] as const;
const FIN_H = 24;

/** Lower-mid: finned thermal heatsink. */
function Heatsink() {
  return (
    <g>
      <Slab cy={SINK_Y} t={12} top="#CBD5E1" left="#94A3B8" right="#7C8CA3" stroke="#64748B" />
      {FIN_V.map((v) => {
        const [x1, y1] = pt(SINK_Y, -0.85, v);
        const [x2, y2] = pt(SINK_Y, 0.85, v);
        return (
          <g key={v} stroke="#64748B" strokeWidth="1" strokeLinejoin="round">
            <polygon points={poly([[x1, y1], [x2, y2], [x2, y2 - FIN_H], [x1, y1 - FIN_H]])} fill="#B8C4D4" />
            <line x1={x1} y1={y1 - FIN_H} x2={x2} y2={y2 - FIN_H} stroke="#E2E8F0" strokeWidth="1.6" />
          </g>
        );
      })}
    </g>
  );
}

/** Base: machined aluminium enclosure. */
function Enclosure() {
  const inner = poly([pt(BASE_Y, -0.78, -0.78), pt(BASE_Y, 0.78, -0.78), pt(BASE_Y, 0.78, 0.78), pt(BASE_Y, -0.78, 0.78)]);
  return (
    <g>
      <Slab cy={BASE_Y} t={44} top="#D5DDE8" left="#A3B1C4" right="#8896AB" stroke="#64748B" />
      <polygon points={inner} fill="#94A3B8" stroke="#64748B" strokeWidth="1" strokeLinejoin="round" />
      {[pt(BASE_Y, -0.88, -0.88), pt(BASE_Y, 0.88, -0.88), pt(BASE_Y, 0.88, 0.88), pt(BASE_Y, -0.88, 0.88)].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#64748B" />
      ))}
      <polyline
        points={poly([[CX - HALF_W, BASE_Y + 20], [CX, BASE_Y + HALF_H + 20]])}
        fill="none"
        stroke={AMBER}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/* ---------- Motion ---------- */

const SEPARATION_PX = { lid: -48, pcb: -16, sink: 18, base: 48 } as const;
/** Mouse parallax depth in px (±6 to 10). */
const TILT_PX = { lid: 10, pcb: 8, sink: 7, base: 6 } as const;
/** Share of the hero's scroll-out distance over which the layers finish separating. */
const SEPARATE_BY = 0.8;
const SPRING = { stiffness: 90, damping: 20, mass: 0.6 } as const;

interface LayerMotion {
  x: MotionValue<number>;
  y: MotionValue<number>;
}

function useLayerMotion(
  progress: MotionValue<number>,
  mouseX: MotionValue<number>,
  mouseY: MotionValue<number>,
  offset: number,
  depth: number,
  enabled: boolean,
): LayerMotion {
  const x = useTransform(mouseX, (m) => (enabled ? m * depth : 0));
  const y = useTransform([progress, mouseY], ([p, m]: number[]) => (enabled ? p * offset + m * depth * 0.6 : 0));
  return { x, y };
}

/* ---------- Callouts ---------- */

interface Callout {
  label: string;
  /** Section the pill routes to. */
  page: 'services' | 'compliance';
  targetId?: string;
  /** Pill's top-left in viewBox units. */
  px: number;
  py: number;
  /** Leader line from the layer anchor to the pill edge, in viewBox units. */
  from: readonly [number, number];
  to: readonly [number, number];
}

const CALLOUTS: readonly Callout[] = [
  { label: 'EMI/EMC · 10\u00A0m SAC', page: 'services', targetId: 'stage-emc', px: 372, py: 22, from: [pt(LID_Y, 1, 0)[0], pt(LID_Y, 1, 0)[1]], to: [440, 58] },
  { label: 'Stress · 3.5-Ton Shaker', page: 'services', targetId: 'stage-environmental', px: 4, py: 262, from: [pt(SINK_Y, -0.2, 1)[0], pt(SINK_Y, -0.2, 1)[1]], to: [96, 300] },
  { label: 'NABL ISO/IEC\u00A017025', page: 'compliance', px: 384, py: 598, from: [pt(BASE_Y, 0.4, 0.9)[0] + 52, pt(BASE_Y, 0.4, 0.9)[1] + 20], to: [440, 598] },
];

const VIEW_W = 600;
const VIEW_H = 640;
/** Below lg the pills sit under the diagram, so the viewBox crops to the assembly itself. */
const FULL_VIEWBOX = `0 0 ${VIEW_W} ${VIEW_H}`;
const CROPPED_VIEWBOX = `150 20 300 ${VIEW_H - 20}`;
const DESKTOP_QUERY = '(min-width: 1024px)';

function useIsDesktop(): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(DESKTOP_QUERY);
      mq.addEventListener('change', notify);
      return () => mq.removeEventListener('change', notify);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true,
  );
}

interface PillProps {
  callout: Callout;
  onGo: (c: Callout) => void;
  className: string;
  style?: React.CSSProperties;
}

function CalloutPill({ callout, onGo, className, style }: PillProps) {
  return (
    <button
      type="button"
      onClick={() => onGo(callout)}
      style={style}
      className={`cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#E2E8F0] bg-white/90 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wide text-[#0B162C] shadow-sm backdrop-blur transition-colors hover:bg-white ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 flex-none rounded-full bg-[#D88A45]" />
      {callout.label}
      <ArrowRight aria-hidden="true" className="h-3 w-3 flex-none text-[#8A4F16]" />
    </button>
  );
}

/** Bright split hero: copy on the lab canvas, an exploded isometric hardware assembly on the right. */
export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const enabled = !reduceMotion;
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const progress = useTransform(scrollYProgress, [0, SEPARATE_BY], [0, 1]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, SPRING);
  const mouseY = useSpring(rawY, SPRING);

  // Mouse parallax: desktop with a fine pointer only.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || !enabled) return;
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const onMove = (e: PointerEvent) => {
      if (!mq.matches) return;
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, rawX, rawY]);

  const lid = useLayerMotion(progress, mouseX, mouseY, SEPARATION_PX.lid, TILT_PX.lid, enabled);
  const pcb = useLayerMotion(progress, mouseX, mouseY, SEPARATION_PX.pcb, TILT_PX.pcb, enabled);
  const sink = useLayerMotion(progress, mouseX, mouseY, SEPARATION_PX.sink, TILT_PX.sink, enabled);
  const base = useLayerMotion(progress, mouseX, mouseY, SEPARATION_PX.base, TILT_PX.base, enabled);

  const go = (c: Callout) => {
    onNavigate(c.page);
    if (c.targetId) jumpWhenReady(c.targetId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="top"
        ref={heroRef}
        aria-label="MECF — Where hardware earns certification"
        className="lab-canvas w-full"
      >
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-10 lg:grid-cols-[48%_52%] lg:px-10">
          <div>
            <span className="inline-flex rounded-full bg-[#ECFDF3] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F6F52]">
              MIDC Bhosari, Pune · MeitY CFC
            </span>
            <h1
              className="mt-5 font-sans font-extrabold text-[#0B162C] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)', lineHeight: 1.02, letterSpacing: '-0.03em' }}
            >
              Where hardware earns certification.
            </h1>
            <p className="mt-6 max-w-[520px] text-base leading-relaxed text-[#475569] md:text-lg">
              Specialised design, EMI/EMC, environmental and ISO/IEC&nbsp;17025 testing on one campus: a 10&nbsp;m
              semi-anechoic chamber, climatic and vibration labs, open to industry, MSMEs and startups.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110"
              >
                Book a test slot <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[48px] cursor-pointer items-center rounded-lg border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#0B162C] shadow-sm transition-colors hover:bg-[#F1F5F9]"
              >
                Explore labs
              </button>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569]">
              NABL Accredited · MeitY Supported · Open Access
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <div className="mx-auto max-w-[260px] lg:max-w-none">
            <svg
              viewBox={isDesktop ? FULL_VIEWBOX : CROPPED_VIEWBOX}
              role="img"
              aria-label="Exploded isometric view of an electronics assembly: RF shield lid, populated PCB, heatsink and aluminium enclosure"
              className="block h-auto w-full overflow-visible"
            >
              <motion.g style={{ x: base.x, y: base.y }}>
                <Enclosure />
              </motion.g>
              <motion.g style={{ x: sink.x, y: sink.y }}>
                <Heatsink />
              </motion.g>
              <motion.g style={{ x: pcb.x, y: pcb.y }}>
                <Pcb />
              </motion.g>
              <motion.g style={{ x: lid.x, y: lid.y }}>
                <Lid />
              </motion.g>
              <g className="hidden lg:inline" aria-hidden="true">
                {CALLOUTS.map((c) => (
                  <g key={c.label}>
                    <line
                      x1={c.from[0]}
                      y1={c.from[1]}
                      x2={c.to[0]}
                      y2={c.to[1]}
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    <circle cx={c.from[0]} cy={c.from[1]} r="3" fill="#FFFFFF" stroke={AMBER} strokeWidth="1.6" />
                  </g>
                ))}
              </g>
            </svg>
            </div>

            {CALLOUTS.map((c) => (
              <CalloutPill
                key={c.label}
                callout={c}
                onGo={go}
                className="absolute hidden lg:inline-flex"
                style={{ left: `${(c.px / VIEW_W) * 100}%`, top: `${(c.py / VIEW_H) * 100}%` }}
              />
            ))}
            <div className="mt-4 flex flex-wrap justify-center gap-2 lg:hidden">
              {CALLOUTS.map((c) => (
                <CalloutPill key={c.label} callout={c} onGo={go} className="inline-flex" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
