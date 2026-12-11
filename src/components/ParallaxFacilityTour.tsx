import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';
import { PARALLAX_TOUR } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

const DEPTH_SPEED: Record<'back' | 'mid' | 'front', number> = {
  back: 0.08,
  mid: 0.22,
  front: 0.4,
};

export function ParallaxFacilityTour() {
  const sectionRef = useRef<HTMLElement>(null);
  const layerRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const shift = (self.progress - 0.5) * 220;
          PARALLAX_TOUR.forEach((layer) => {
            const el = layerRefs.current[layer.id];
            if (!el) return;
            const y = (shift * DEPTH_SPEED[layer.depth]).toFixed(1);
            const base = layer.label
              ? 'translate(-50%, 0)'
              : `translateX(${layer.xPct}%) scale(${layer.depth === 'back' ? 1.15 : 1.05})`;
            el.style.transform = `${base} translateY(${y}px)`;
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Inside the MIDC Bhosari facility"
      className="relative h-[140vh] bg-[#111215]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {PARALLAX_TOUR.filter((l) => l.image).map((layer) => (
          <div
            key={layer.id}
            ref={(el) => {
              layerRefs.current[layer.id] = el;
            }}
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              transform: `translateX(${layer.xPct}%) scale(${layer.depth === 'back' ? 1.15 : 1.05})`,
              opacity: layer.depth === 'back' ? 0.55 : 0.4,
            }}
          >
            <ResilientImage
              src={layer.image as string}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111215] via-[#111215]/70 to-[#111215]/40"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#2F9C78]">
            Facility Tour · MIDC Bhosari, Pune
          </p>
          <h2
            className="mt-4 font-display font-bold tracking-tight text-white text-balance"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)', lineHeight: 1.05 }}
          >
            Four floors, stacked in depth
          </h2>

          {PARALLAX_TOUR.filter((l) => l.label).map((layer) => (
            <div
              key={layer.id}
              ref={(el) => {
                layerRefs.current[layer.id] = el;
              }}
              aria-hidden="true"
              className="absolute hidden max-w-[220px] md:block"
              style={{
                left: `${50 + layer.xPct}%`,
                top: `${layer.yPct}%`,
                transform: 'translate(-50%, 0)',
              }}
            >
              <div className="border border-[#2F9C78]/60 bg-[#111215]/70 px-4 py-3 backdrop-blur-sm">
                <p className="font-mono text-sm font-semibold text-[#2F9C78]">{layer.label}</p>
                <p className="mt-1 text-xs text-white/80">{layer.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
