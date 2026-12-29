import { Component, lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger, scrollToTarget } from '../../engine/scroll';
import { HeroBackdrop } from './HeroBackdrop';
import { LayerCallouts, type CalloutsHandle } from './LayerCallouts';
import { LABELLED_LAYERS } from './layers';

const DeviceScene = lazy(() => import('./DeviceScene'));

/** Phones and reduced-motion settings get the still image. */
const MOTION_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
/** How far the page scrolls while the section is pinned, in screen heights. */
const PIN_SCREENS = 3;
/** Scroll progress after which the hint to scroll has done its job. */
const HINT_UNTIL = 0.04;
const STILL_ASSEMBLED = '/assets/images/hero/exploded-assembled.webp';
const STILL_OPEN = '/assets/images/hero/exploded-open.webp';
const ALT_OPEN = 'An electronic device drawn in layers: lid, metal shield, components, circuit board and base';

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

const canAnimate = () => window.matchMedia(MOTION_QUERY).matches && hasWebGL();

/** If the 3D code fails to load or start, the still image takes over. */
class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error('3D hero could not start', error);
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Copy({ onEnquire }: { onEnquire: () => void }) {
  return (
    <div className="relative z-10">
      <h1 className="text-[clamp(2rem,4.4vw,4rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[var(--mecf-blueprint-ink)]">
        Every layer, tested.
      </h1>
      <p className="mt-6 max-w-[30rem] border-t border-[var(--mecf-blueprint-line)] pt-6 text-base leading-relaxed text-[var(--mecf-blueprint-muted)] md:text-lg">
        MECF handles design, simulation, calibration and testing for electronic products, in Pune.
      </p>
      <button type="button" onClick={onEnquire} className="btn-primary mt-8 px-[1.5em] py-[0.75em] text-[1.0625rem]">
        Enquire about testing <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/** Home hero: a device that comes apart layer by layer as the page scrolls. */
export function ExplodedHero({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  const [isAnimated, setIsAnimated] = useState(canAnimate);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const pinned = useRef<HTMLDivElement>(null);
  const callouts = useRef<CalloutsHandle>(null);
  const progress = useRef(0);
  const hint = useRef<HTMLParagraphElement>(null);
  const invalidate = useRef<() => void>(() => {});
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia(MOTION_QUERY);
    const update = () => {
      setIsAnimated(canAnimate());
      setIsReady(false);
    };
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // The still is painted first; the 3D code is fetched just after.
  useEffect(() => {
    if (!isAnimated) return;
    const timer = window.setTimeout(() => setShouldLoad(true), 200);
    return () => window.clearTimeout(timer);
  }, [isAnimated]);

  // The pin exists from the first frame, so nothing below shifts when the 3D arrives.
  useLayoutEffect(() => {
    const element = pinned.current;
    if (!isAnimated || !element) return;
    const headerHeight = () => document.querySelector('header')?.offsetHeight ?? 0;
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: () => `top ${headerHeight()}`,
        end: () => `+=${window.innerHeight * PIN_SCREENS}`,
        pin: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          if (hint.current) hint.current.style.opacity = self.progress > HINT_UNTIL ? '0' : '1';
          invalidate.current();
        },
      });
    });
    return () => context.revert();
  }, [isAnimated]);

  const handleInvalidator = useCallback((next: () => void) => {
    invalidate.current = next;
  }, []);
  const handleFrame = useCallback<CalloutsHandle['place']>((points, reveal) => callouts.current?.place(points, reveal), []);
  const handleReady = useCallback(() => setIsReady(true), []);
  const handleFail = useCallback(() => setIsAnimated(false), []);
  const enquire = () => onNavigate('contact');

  const skip = (event: MouseEvent) => {
    event.preventDefault();
    const end = endRef.current;
    if (!end) return;
    end.focus({ preventScroll: true });
    scrollToTarget(end);
  };

  return (
    <section id="top" aria-label="What we do, layer by layer" className="relative bg-[var(--mecf-blueprint-surface)]">
      {isAnimated ? (
        <>
          <a href="#after-hero" onClick={skip} className="skip-link !absolute -translate-y-[200%] rounded-md bg-white px-4 text-sm font-semibold text-[var(--ink-primary)] focus-visible:!translate-y-0">
            Skip this section
          </a>
          {/* The pin wraps its element in a spacer, so React needs its own wrapper to remove when the mode changes. */}
          <div>
          <div ref={pinned} className="relative h-[calc(100svh-5.25rem)] min-h-[34rem] overflow-hidden bg-[var(--mecf-blueprint-surface)]">
            <HeroBackdrop />
            <div className="page-container relative grid h-full grid-cols-12 items-center gap-x-6">
              <div className="col-span-5">
                <Copy onEnquire={enquire} />
              </div>
              <div data-hero-stage className="relative col-span-7 h-full">
                <img
                  src={STILL_ASSEMBLED}
                  alt=""
                  fetchPriority="high"
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${isReady ? 'opacity-0' : 'opacity-100'}`}
                />
                {shouldLoad && (
                  <SceneBoundary onError={handleFail}>
                    <Suspense fallback={null}>
                      <div className="absolute inset-0">
                        <DeviceScene
                          progress={progress}
                          onInvalidator={handleInvalidator}
                          onFrame={handleFrame}
                          onReady={handleReady}
                          onLost={handleFail}
                        />
                      </div>
                    </Suspense>
                  </SceneBoundary>
                )}
                <LayerCallouts ref={callouts} />
                <p ref={hint} className="pointer-events-none absolute inset-x-0 bottom-8 m-0 flex items-center justify-center gap-2 text-sm text-[var(--mecf-blueprint-muted)] transition-opacity duration-300">
                  Scroll to open <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </p>
              </div>
            </div>
          </div>
          </div>
        </>
      ) : (
        <div className="relative">
          <HeroBackdrop />
          <div className="page-container relative grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-2">
          <Copy onEnquire={enquire} />
          <div>
            <img src={STILL_OPEN} alt={ALT_OPEN} fetchPriority="high" className="mx-auto aspect-[4/5] w-full max-w-md object-contain" />
            <ul className="m-0 mt-6 grid list-none grid-cols-2 p-0">
              {LABELLED_LAYERS.map((layer) => (
                <li key={layer.id} className="border-t border-[var(--mecf-blueprint-line)] py-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--mecf-blueprint-ink)]">
                  {layer.label}
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
      )}
      <div id="after-hero" ref={endRef} tabIndex={-1} />
    </section>
  );
}
