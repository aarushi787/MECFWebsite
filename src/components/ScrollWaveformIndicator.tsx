import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../engine/env';

/**
 * A thin reading-progress bar pinned to the top of the viewport. It never
 * covers page content and never blocks or hijacks scroll.
 */
export function ScrollWaveformIndicator() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId: number | null = null;

    const render = () => {
      rafId = null;
      const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (prefersReducedMotion()) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div ref={barRef} className="h-full origin-left bg-[#1E3A63]" style={{ transform: 'scaleX(0)' }} />
    </div>
  );
}
