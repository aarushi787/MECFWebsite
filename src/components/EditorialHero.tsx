import { useEffect, useId, useRef, type ReactNode } from 'react';
import { ResilientImage } from './ResilientImage';


interface EditorialHeroProps {

  title: string;
  subtext: ReactNode;
  image: { src: string; alt: string; /** Tailwind object-position class. */ positionClass?: string; /** Keeps more of the photo solid, for pictures with people on the left. */ hasShortFade?: boolean };
  /** Optional extras under the description. */
  children?: ReactNode;
  /** Leaves room for something outside the hero that overlaps its bottom edge. */
  hasOverlap?: boolean;
  /** Large outlined lettering behind the copy, on wide screens only. */
  watermark?: string;
}

/** Desktops with a mouse, unless the visitor asks for less motion. */
const DRIFT_QUERY = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
/** Furthest the photograph moves from centre, in pixels. The scale below covers the gap it would leave. */
const DRIFT_PX = 8;
const DRIFT_SCALE = 1.03;

function usePointerDrift() {
  const area = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = area.current;
    const photo = layer.current;
    if (!zone || !photo || !window.matchMedia(DRIFT_QUERY).matches) return;
    const place = (x: number, y: number) => {
      photo.style.transform = `translate(${x}px, ${y}px) scale(${DRIFT_SCALE})`;
    };
    const move = (event: PointerEvent) => {
      const box = zone.getBoundingClientRect();
      place((0.5 - (event.clientX - box.left) / box.width) * 2 * DRIFT_PX, (0.5 - (event.clientY - box.top) / box.height) * 2 * DRIFT_PX);
    };
    const rest = () => place(0, 0);
    rest();
    zone.addEventListener('pointermove', move);
    zone.addEventListener('pointerleave', rest);
    return () => {
      zone.removeEventListener('pointermove', move);
      zone.removeEventListener('pointerleave', rest);
      photo.style.transform = '';
    };
  }, []);

  return { area, layer };
}

/** Inner-page opener modelled on the home hero: copy on the left, a photograph fading in from the right. */
export function EditorialHero({ title, subtext, image, children, hasOverlap = false, watermark }: EditorialHeroProps) {
  const headingId = useId();
  const { area, layer } = usePointerDrift();

  return (
    <section aria-labelledby={headingId} className="relative bg-[var(--canvas-hero)]">
      <div ref={area} className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-mist absolute inset-0" />
        {watermark && (
          <span aria-hidden="true" className={`hero-watermark pointer-events-none absolute left-[31%] z-[1] hidden select-none whitespace-nowrap lg:block ${hasOverlap ? 'bottom-24' : 'bottom-4'}`}>
            {watermark}
          </span>
        )}
        <div
          className={`page-container relative z-10 flex flex-col items-start justify-center py-10 md:py-12 lg:min-h-[520px] lg:py-14 ${
            hasOverlap ? 'lg:pb-24' : ''
          }`}
        >
          <h1
            id={headingId}
            className="text-balance text-[clamp(1.85rem,4.2vw,3.75rem)] font-black uppercase leading-[0.98] tracking-[-0.035em] text-[var(--ink-primary)] lg:max-w-[52%]"
          >
            {title}
          </h1>
          <div className="lg:max-w-[min(46%,40.6rem)]">
            <p className="mt-6 max-w-[40.6rem] text-base leading-relaxed text-[var(--ink-secondary)] md:text-lg">{subtext}</p>
            {children}
          </div>
        </div>

        {/* Below the copy on phones and tablets; the right of the hero from 1024px up. */}
        <figure className={`relative z-0 m-0 h-[260px] w-full overflow-hidden sm:h-[340px] md:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%] [mask-image:linear-gradient(to_bottom,transparent,black_4rem)] ${
          image.hasShortFade
            ? 'lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.25)_12%,black_34%)]'
            : 'lg:[mask-image:linear-gradient(to_right,transparent,rgb(0_0_0/0.08)_21%,rgb(0_0_0/0.45)_38%,black_62%)]'
        }`}>
          <div ref={layer} className="h-full w-full transition-transform duration-300 ease-out">
            <ResilientImage
              src={image.src}
              alt={image.alt}
              loading="eager"
              fetchPriority="high"
              className={`h-full w-full object-cover ${image.positionClass ?? ''}`}
            />
          </div>
        </figure>
      </div>

    </section>
  );
}
