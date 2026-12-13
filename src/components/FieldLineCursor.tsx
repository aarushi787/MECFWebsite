import { useEffect, useRef } from 'react';
import { prefersReducedMotion, isTouch } from '../engine/env';

interface FieldLineCursorProps {
  /** CSS color for lines left of center (kept faint via opacity, not this value). */
  leftColor?: string;
  /** CSS color for lines right of center. */
  rightColor?: string;
  rows?: number;
  cols?: number;
}

interface NodeState {
  xPct: number;
  yPct: number;
  angle: number;
}

/**
 * Near-field probe cursor: a calm grid of short lines that bend around the
 * pointer, as if tracing field strength. Split saffron/green down the
 * middle, echoing the logo's left (pre-compliance) and right (pass) PCB
 * traces. Pointer-only — never engages on touch or under
 * prefers-reduced-motion, so it never costs those viewports a frame budget
 * or a layout shift (it renders nothing there).
 */
export function FieldLineCursor({
  leftColor = 'var(--color-accent)',
  rightColor = 'var(--color-success)',
  rows = 7,
  cols = 12,
}: FieldLineCursorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<Array<HTMLDivElement | null>>([]);
  const nodes = useRef<NodeState[]>([]);
  const pointer = useRef({ xPx: -9999, yPx: -9999, active: false });
  const rafId = useRef<number | null>(null);
  const enabled = useRef(false);

  useEffect(() => {
    enabled.current = !prefersReducedMotion() && !isTouch();
    if (!enabled.current) return;

    const host = hostRef.current;
    if (!host) return;

    const built: NodeState[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        built.push({ xPct: ((c + 0.5) / cols) * 100, yPct: ((r + 0.5) / rows) * 100, angle: 0 });
      }
    }
    nodes.current = built;

    const handleMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.current.xPx = e.clientX - rect.left;
      pointer.current.yPx = e.clientY - rect.top;
      pointer.current.active = true;
    };
    const handleLeave = () => {
      pointer.current.active = false;
    };

    host.addEventListener('pointermove', handleMove);
    host.addEventListener('pointerleave', handleLeave);

    const FALLOFF_PX = 240;

    const tick = () => {
      const rect = host.getBoundingClientRect();
      const list = nodes.current;
      for (let i = 0; i < list.length; i++) {
        const node = list[i];
        const el = lineRefs.current[i];
        if (!el) continue;

        const nodeXPx = (node.xPct / 100) * rect.width;
        const nodeYPx = (node.yPct / 100) * rect.height;

        let target = 0;
        let influence = 0;
        if (pointer.current.active) {
          const dx = nodeXPx - pointer.current.xPx;
          const dy = nodeYPx - pointer.current.yPx;
          const dist = Math.hypot(dx, dy) || 1;
          influence = Math.max(0, 1 - dist / FALLOFF_PX);
          target = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        }

        const lerp = 0.1 + influence * 0.08;
        let delta = target - node.angle;
        delta = ((delta + 180) % 360 + 360) % 360 - 180;
        node.angle += delta * lerp * influence + (0 - node.angle) * 0.04 * (1 - influence);

        const scale = 1 + influence * 0.6;
        el.style.transform = `translate(${nodeXPx}px, ${nodeYPx}px) rotate(${node.angle.toFixed(1)}deg) scaleX(${scale.toFixed(2)})`;
        el.style.opacity = (0.16 + influence * 0.55).toFixed(2);
      }
      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);

    return () => {
      host.removeEventListener('pointermove', handleMove);
      host.removeEventListener('pointerleave', handleLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [rows, cols]);

  if (prefersReducedMotion() || isTouch()) return null;

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-auto absolute inset-0 z-0 overflow-hidden">
      {Array.from({ length: rows * cols }).map((_, i) => {
        const col = i % cols;
        const colorForLine = (col + 0.5) / cols < 0.5 ? leftColor : rightColor;
        return (
          <div
            key={i}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            className="absolute top-0 left-0 h-px w-5 will-change-transform"
            style={{ backgroundColor: colorForLine, opacity: 0.16, transformOrigin: 'center' }}
          />
        );
      })}
    </div>
  );
}
