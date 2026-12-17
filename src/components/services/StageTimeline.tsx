import { useEffect, useState } from 'react';
import { STAGES } from '../../data/servicesContent';

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** Scroll progress through the four stage sections, 0 at stage 01 and 1 at stage 04. */
function useStageProgress(): { progress: number; activeId: string } {
  const [state, setState] = useState({ progress: 0, activeId: STAGES[0].sectionId });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const tops = STAGES.map((s) => document.getElementById(s.sectionId)?.getBoundingClientRect().top ?? Infinity);
      if (tops.some((t) => !Number.isFinite(t))) return;
      const probe = window.innerHeight * 0.4;
      const span = tops[tops.length - 1] - tops[0];
      const progress = span > 0 ? clamp01((probe - tops[0]) / span) : 0;
      let active = 0;
      tops.forEach((t, i) => {
        if (t <= probe) active = i;
      });
      setState((prev) =>
        prev.progress === progress && prev.activeId === STAGES[active].sectionId
          ? prev
          : { progress, activeId: STAGES[active].sectionId },
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}

interface StageTimelineProps {
  onJump: (sectionId: string) => void;
}

export function StageTimeline({ onJump }: StageTimelineProps) {
  const { progress, activeId } = useStageProgress();
  const pct = `${Math.round(progress * 100)}%`;

  return (
    <section id="stages" aria-label="Four engineering stages" className="border-b border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-bg)]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-10 lg:px-10 lg:py-14">
        <p className="mb-4 font-mono text-xs tracking-wide text-[var(--mecf-emerald-dark)]">
          Four stages · choose one to jump to its section
        </p>
        <ol className="relative flex list-none flex-col gap-7 p-0 md:grid md:grid-cols-4 md:gap-6">
          {/* Track and scroll-filled line: vertical on mobile, horizontal from md up. */}
          <span aria-hidden="true" className="absolute bottom-[18px] left-[17px] top-[18px] w-0.5 bg-[var(--mecf-blueprint-border)] md:hidden">
            <span className="block w-full bg-[var(--mecf-amber)] motion-safe:transition-[height] motion-safe:duration-150" style={{ height: pct }} />
          </span>
          <span aria-hidden="true" className="absolute left-[18px] right-[18px] top-[17px] hidden h-0.5 bg-[var(--mecf-blueprint-border)] md:block">
            <span className="block h-full bg-[var(--mecf-amber)] motion-safe:transition-[width] motion-safe:duration-150" style={{ width: pct }} />
          </span>
          {STAGES.map((stage) => {
            const isActive = stage.sectionId === activeId;
            return (
              <li key={stage.n} className="relative">
                <button
                  type="button"
                  onClick={() => onJump(stage.sectionId)}
                  aria-current={isActive ? 'step' : undefined}
                  className="flex w-full cursor-pointer items-start gap-4 text-left md:block md:pt-9"
                >
                  <span
                    className={`relative z-[1] flex h-9 w-9 flex-none items-center justify-center rounded-full border-2 font-mono text-xs md:absolute md:left-0 md:top-0 ${
                      isActive
                        ? 'border-[var(--mecf-amber)] bg-[var(--mecf-amber)] text-[var(--mecf-ink)]'
                        : 'border-[var(--mecf-blueprint-border)] bg-white text-[var(--mecf-muted)]'
                    }`}
                  >
                    {stage.n}
                  </span>
                  <span className="block pt-1 md:pr-5 md:pt-3.5">
                    <span className="block font-display text-[17px] font-bold leading-tight text-[var(--mecf-ink)] lg:text-[19px]">
                      {stage.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-snug text-[var(--mecf-muted)]">{stage.operator}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
