import { useCallback, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import {
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ORBIT_STAGES } from '../../data/orbitContent';
import { LAYOUT } from '../../motion/tokens';
import { OrbitCard } from './OrbitCard';
import { OrbitDial } from './OrbitDial';

const DESKTOP_QUERY = '(min-width: 768px)';
const LAST_STAGE = ORBIT_STAGES.length - 1;
const SWEEP_DEG = 270;
const QUARTER_DEG = SWEEP_DEG / LAST_STAGE;
const HEADER_PX = 72;
const BLUEPRINT_GRID =
  'linear-gradient(rgba(232,237,247,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(232,237,247,0.07) 1px, transparent 1px)';
const SECTION_STYLE = { backgroundImage: BLUEPRINT_GRID, backgroundSize: '64px 64px', backgroundPosition: '-1px -1px' };

interface ServiceOrbitProps {
  onNavigate: (pageId: string) => void;
  /** Smooth-scrolls to a stage's detailed section further down the page. */
  onExplore: (sectionId: string) => void;
}

const stageForProgress = (p: number): number => Math.min(LAST_STAGE, Math.max(0, Math.round(p * LAST_STAGE)));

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

function OrbitHeading() {
  return (
    <header>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--mecf-amber)]">
        Hardware test &amp; certification orbit
      </p>
      <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-white md:text-[32px]">
        Four services. One route to certification.
      </h2>
    </header>
  );
}

function DesktopOrbit({ onNavigate, onExplore }: ServiceOrbitProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: wrapperRef, offset: ['start start', 'end end'] });
  // Only the ring and pointer turn. With reduced motion they snap to the active quadrant instead.
  const rotate = useTransform(scrollYProgress, (p) =>
    reduceMotion ? stageForProgress(p) * QUARTER_DEG : p * SWEEP_DEG,
  );
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(stageForProgress(p)));

  const goTo = useCallback(
    (index: number) => {
      const el = wrapperRef.current;
      if (!el) return;
      const travel = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY + (index / LAST_STAGE) * travel;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      buttonRefs.current[index]?.focus({ preventScroll: true });
    },
    [reduceMotion],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    goTo(Math.min(LAST_STAGE, Math.max(0, active + step)));
  };

  return (
    <div ref={wrapperRef} className="relative min-h-[300vh]">
      <div
        className="sticky flex items-center overflow-hidden bg-[var(--mecf-ink)]"
        style={{ top: HEADER_PX, height: `calc(100vh - ${HEADER_PX}px)`, ...SECTION_STYLE }}
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-12 gap-y-5 px-10">
          <div className="col-span-2">
            <OrbitHeading />
          </div>
          <div
            className="flex items-center justify-center"
            style={{ ['--orbit-dial' as string]: 'clamp(280px, calc(100vh - 360px), 380px)' }}
          >
            <OrbitDial active={active} rotate={rotate} onSelect={goTo} onKeyDown={handleKeyDown} buttonRefs={buttonRefs} />
          </div>
          <div className="flex min-h-0 items-center" style={{ maxHeight: 'calc(100vh - 72px - 150px)' }}>
            <div className="w-full">
              <OrbitCard stage={ORBIT_STAGES[active]} onExplore={onExplore} onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileOrbit({ onNavigate, onExplore }: ServiceOrbitProps) {
  const [active, setActive] = useState(0);
  return (
    <div className="bg-[var(--mecf-ink)] px-5 py-12" style={SECTION_STYLE}>
      <OrbitHeading />
      <div role="tablist" aria-label="MECF services" className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {ORBIT_STAGES.map((stage, i) => {
          const isActive = i === active;
          return (
            <button
              key={stage.n}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`relative min-h-[44px] flex-none cursor-pointer whitespace-nowrap border px-4 font-mono text-xs font-bold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive ? 'border-[var(--mecf-amber)] text-[var(--mecf-ink)]' : 'border-white/25 text-white/75'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="orbit-mobile-pill"
                  transition={LAYOUT}
                  className="absolute inset-0 bg-[var(--mecf-amber)]"
                />
              )}
              <span className="relative">
                {stage.n} {stage.lifecycle}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-4">
        <OrbitCard stage={ORBIT_STAGES[active]} onExplore={onExplore} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

/** Scroll-driven orbit on desktop; a pill switcher and detail card on mobile. */
export function ServiceOrbit(props: ServiceOrbitProps) {
  const isDesktop = useIsDesktop();
  return (
    <MotionConfig reducedMotion="user">
      <section aria-label="Hardware test and certification orbit">
        {isDesktop ? <DesktopOrbit {...props} /> : <MobileOrbit {...props} />}
      </section>
    </MotionConfig>
  );
}
