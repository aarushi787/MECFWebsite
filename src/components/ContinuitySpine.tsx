import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';

export interface SpineNode {
  /** 0 to 1, where this node sits along the wrapper's total height. */
  progress: number;
  label: string;
}

interface ContinuitySpineProps {
  nodes: SpineNode[];
  /** Ref to the element the spine should span (its full scrollHeight). */
  targetRef: React.RefObject<HTMLElement | null>;
}

const TRIGGER_ID = 'continuity-spine';
const VIEW_W = 48;

/**
 * Continuity — the page's signature: one copper trace run down a slim rail
 * behind the content, scrubbed by scroll across the whole home page. Each
 * node lights as the visitor reaches its section; the last node (the
 * closing CTA) switches to the soldermask-green "PASS" state. Desktop only
 * (lg+) and off entirely under reduced motion, so the page never ships with
 * a half-drawn line.
 */
export function ContinuitySpine({ nodes, targetRef }: ContinuitySpineProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [height, setHeight] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [progress, setProgress] = useState(prefersReducedMotion() ? 1 : 0);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const update = () => setEnabled(mql.matches && !prefersReducedMotion());
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;
    const ro = new ResizeObserver(() => setHeight(target.scrollHeight));
    ro.observe(target);
    setHeight(target.scrollHeight);
    return () => ro.disconnect();
  }, [targetRef]);

  useEffect(() => {
    const target = targetRef.current;
    const path = pathRef.current;
    if (!enabled || !target || !path || height === 0) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            id: TRIGGER_ID,
            trigger: target,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.4,
            onUpdate: (self) => setProgress(self.progress),
          },
        },
      );
    });

    return () => {
      ScrollTrigger.getById(TRIGGER_ID)?.kill();
      ctx.revert();
    };
  }, [enabled, height, targetRef]);

  if (!enabled || height === 0) return null;

  // A gentle zig-zag down a narrow rail, so the line reads as routed, not ruled.
  const amp = VIEW_W * 0.32;
  const mid = VIEW_W / 2;
  const points = [0, 0.08, 0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92, 1].map((t, i) => ({
    x: i === 0 || i === 9 ? mid : mid + (i % 2 === 0 ? -amp : amp),
    y: t * height,
  }));
  const d = points.reduce(
    (acc, p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`),
    '',
  );

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-0 hidden w-12 lg:block"
      style={{ height }}
    >
      <svg
        viewBox={`0 0 ${VIEW_W} ${height}`}
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <path d={d} fill="none" stroke="var(--color-rule)" strokeWidth={1.5} />
        <path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth={2}
          strokeLinecap="round"
        />
        {nodes.map((node) => {
          const idx = Math.max(0, Math.min(points.length - 1, Math.round(node.progress * (points.length - 1))));
          const p = points[idx];
          const isLast = node === nodes[nodes.length - 1];
          const lit = progress >= node.progress - 0.015;
          return (
            <circle
              key={node.label}
              cx={p.x}
              cy={node.progress * height}
              r={lit ? 5 : 3.5}
              fill={lit ? (isLast ? 'var(--color-success)' : 'var(--color-accent)') : 'var(--color-paper-3)'}
              stroke={lit ? 'transparent' : 'var(--color-rule)'}
              style={{ transition: 'fill 320ms var(--ease-out), r 320ms var(--ease-out)' }}
            />
          );
        })}
      </svg>
    </div>
  );
}

export default ContinuitySpine;
