import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { gsap, ScrollTrigger, scrollToTarget } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';

interface CinematicHeroProps {
  onNavigate: (pageId: string) => void;
}

/**
 * PCB -> laboratory -> facility: three real MECF photographs cross-fade and drift as the
 * visitor scrolls past the hero, scrubbed to scroll position (not pinned, so scrolling never
 * gets hijacked). Reduced-motion visitors get the final, static frame with no transform.
 */
export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);
  const layer3Ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const l1 = layer1Ref.current;
    const l2 = layer2Ref.current;
    const l3 = layer3Ref.current;
    if (!section || !l1 || !l2 || !l3) return;

    if (prefersReducedMotion()) {
      gsap.set(l1, { opacity: 0 });
      gsap.set(l2, { opacity: 0 });
      gsap.set(l3, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });

      tl.set(l1, { opacity: 1, scale: 1 })
        .set(l2, { opacity: 0, scale: 1.06 })
        .set(l3, { opacity: 0, scale: 1.1 })
        .to(l1, { opacity: 0, scale: 1.12, ease: 'none' }, 0)
        .to(l2, { opacity: 1, ease: 'none' }, 0.12)
        .to(l2, { opacity: 0, scale: 1.14, ease: 'none' }, 0.55)
        .to(l3, { opacity: 1, scale: 1, ease: 'none' }, 0.6);

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -14,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.4 },
        });

        gsap.fromTo(
          contentRef.current.querySelectorAll('[data-hero-reveal]'),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.15 },
        );
      }
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="MECF — Engineering precision, enabling innovation"
      className="relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#0B162C]"
    >
      {/* Layer 1 — PCB / SMT prototype line */}
      <div ref={layer1Ref} className="absolute inset-0">
        <ResilientImage
          src={ASSETS.rfInstrumentation}
          alt="Macro view of a populated PCB on the SMT prototype line at MECF Pune"
          className="h-full w-full object-cover object-center"
          fallbackTitle="MECF SMT & PCB Prototype Line"
        />
      </div>

      {/* Layer 2 — EMI/EMC anechoic chamber */}
      <div ref={layer2Ref} className="absolute inset-0">
        <ResilientImage
          src={ASSETS.anechoicChamber}
          alt="10 m semi-anechoic EMI/EMC chamber at the MECF facility in MIDC Bhosari"
          className="h-full w-full object-cover object-center"
          fallbackTitle="10m Semi-Anechoic EMI/EMC Chamber"
        />
      </div>

      {/* Layer 3 — MECF facility, architectural view */}
      <div ref={layer3Ref} className="absolute inset-0">
        <ResilientImage
          src={ASSETS.facilityExterior}
          alt="MECF Common Facility Centre building exterior, MIDC Bhosari, Pune"
          className="h-full w-full object-cover object-center"
          fallbackTitle="MECF Common Facility Centre, MIDC Bhosari"
        />
      </div>

      {/* Navy scrim so editorial type stays readable over every photograph */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B162C] via-[#0B162C]/80 to-[#0B162C]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B162C] via-transparent to-[#0B162C]/40"
        aria-hidden="true"
      />
      {/* Dedicated top scrim so the transparent navbar stays legible regardless of what the photo shows behind it */}
      <div
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B162C]/85 to-transparent sm:h-36"
        aria-hidden="true"
      />

      {/* Fine technical grid, PCB-inspired */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="hero-grid" width="42" height="42" patternUnits="userSpaceOnUse">
            <path d="M 42 0 L 0 0 0 42" fill="none" stroke="#F5F3EA" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-10">
        <div ref={contentRef} className="max-w-[640px] py-24 pt-32 sm:pt-24">
          <h1
            data-hero-reveal
            className="font-display font-bold tracking-tight text-[#F8FAFC] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', lineHeight: 1.08 }}
          >
            Engineering precision.
            <br />
            Enabling innovation.
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-[520px] text-base leading-relaxed text-[#CBD5E1] md:text-lg"
          >
            A unified ecosystem for electronics design, EMI/EMC testing, environmental validation
            and certification — a 10&nbsp;m semi-anechoic chamber, climatic and vibration labs, and
            NABL-accredited reports accepted for BIS CRS, CE and FCC, at MIDC Bhosari, Pune.
          </p>

          <div data-hero-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-colors hover:bg-[#E8A266] cursor-pointer"
            >
              Book a test slot <span aria-hidden="true">&rarr;</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[48px] items-center rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 cursor-pointer"
            >
              Explore our capabilities
            </button>
          </div>

          <p data-hero-reveal className="mt-6 font-mono text-[11px] text-white/55">
            MIDC Bhosari, Pune &middot; MeitY-approved Common Facility Centre
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToTarget('#glance')}
        aria-label="Scroll to MECF at a glance"
        className="group absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/60 transition-colors hover:text-white cursor-pointer"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </button>
    </section>
  );
}
