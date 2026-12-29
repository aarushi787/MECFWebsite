import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { ScreenPoint } from './DeviceScene';
import { LABEL_COLUMN_PX, LABELLED_LAYERS } from './layers';

export interface CalloutsHandle {
  place: (points: ScreenPoint[], reveal: number) => void;
}

/** Thin leader lines from each layer to its label. Moved directly, so scrolling never re-renders React. */
export const LayerCallouts = forwardRef<CalloutsHandle>(function LayerCallouts(_, ref) {
  const root = useRef<HTMLDivElement>(null);
  const lines = useRef<(SVGLineElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const labels = useRef<(HTMLLIElement | null)[]>([]);

  useImperativeHandle(ref, () => ({
    place(points, reveal) {
      const node = root.current;
      if (!node) return;
      const end = node.clientWidth - LABEL_COLUMN_PX;
      node.style.opacity = String(reveal);
      points.forEach(({ x, y }, i) => {
        const line = lines.current[i];
        line?.setAttribute('x1', String(x));
        line?.setAttribute('y1', String(y));
        line?.setAttribute('x2', String(x + (end - x) * reveal));
        line?.setAttribute('y2', String(y));
        dots.current[i]?.setAttribute('cx', String(x));
        dots.current[i]?.setAttribute('cy', String(y));
        const label = labels.current[i];
        if (label) label.style.transform = `translate(${end + 12}px, ${y}px) translateY(-50%)`;
      });
    },
  }));

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 opacity-0">
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
        {LABELLED_LAYERS.map((layer, i) => (
          <g key={layer.id}>
            <line ref={(node) => void (lines.current[i] = node)} className="stroke-[var(--mecf-blueprint-accent)]" strokeWidth="1" />
            <circle ref={(node) => void (dots.current[i] = node)} r="3" className="fill-[var(--mecf-blueprint-accent)]" />
          </g>
        ))}
      </svg>
      <ul aria-label="What each layer stands for" className="m-0 list-none p-0">
        {LABELLED_LAYERS.map((layer, i) => (
          <li
            key={layer.id}
            ref={(node) => void (labels.current[i] = node)}
            className="absolute left-0 top-0 whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em] text-[var(--mecf-blueprint-ink)]"
          >
            {layer.label}
          </li>
        ))}
      </ul>
    </div>
  );
});
