import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../engine/env';

const W = 72;
const H = 28;
const SEGMENTS = 14;

function buildWavePath(phase: number, amplitude: number): string {
  let d = '';
  for (let i = 0; i <= SEGMENTS; i++) {
    const x = (i / SEGMENTS) * W;
    const y = H / 2 + Math.sin(i * 0.9 + phase) * amplitude;
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `;
  }
  return d.trim();
}

/**
 * A small oscilloscope-style trace docked in the corner: its amplitude and
 * fill track scroll progress through the current page. Purely decorative
 * instrumentation — never blocks or hijacks scroll.
 */
export function ScrollWaveformIndicator() {
  const pathRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGRectElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const phase = useRef(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let pending = false;

    const recomputeMax = () => {
      maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    };

    const render = () => {
      pending = false;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      phase.current += 0.08 + progress * 0.12;
      const amplitude = 2 + progress * 8;

      if (pathRef.current) pathRef.current.setAttribute('d', buildWavePath(phase.current, amplitude));
      if (fillRef.current) fillRef.current.setAttribute('width', (progress * W).toFixed(1));
      if (labelRef.current) labelRef.current.textContent = `SCROLL · ${Math.round(progress * 100)}%`;
    };

    const onScroll = () => {
      if (pending) return;
      pending = true;
      rafId.current = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', recomputeMax, { passive: true });
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', recomputeMax);
    };
  }, []);

  if (prefersReducedMotion()) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-4 bottom-4 z-40 hidden rounded-md border border-[#0F1E36]/15 bg-white/80 px-2 py-1.5 backdrop-blur-md shadow-sm sm:block"
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="block">
        <rect ref={fillRef} x={0} y={0} width={0} height={H} fill="#1E3A63" opacity={0.08} />
        <path ref={pathRef} d={buildWavePath(0, 2)} fill="none" stroke="#1E3A63" strokeWidth={1.4} />
      </svg>
      <p ref={labelRef} className="mt-0.5 text-right font-mono text-[9px] tabular-nums text-[#667085]">
        SCROLL &middot; 0%
      </p>
    </div>
  );
}
