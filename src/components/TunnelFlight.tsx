import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '../engine/scroll';
import { prefersReducedMotion } from '../engine/env';
import { ASSETS, TUNNEL_MARKS, TUNNEL_PLANES, TUNNEL_VALUES } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

interface TunnelFlightProps {
  onEnquire: () => void;
  onSkipTunnel: () => void;
}

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function rangeOpacity(progressPct: number, fromPct: number, toPct: number) {
  if (progressPct <= fromPct || progressPct >= toPct) return 0;
  const span = toPct - fromPct;
  const local = (progressPct - fromPct) / span;
  if (local < 0.25) return local / 0.25;
  if (local > 0.75) return (1 - local) / 0.25;
  return 1;
}

export function TunnelFlight({ onEnquire, onSkipTunnel }: TunnelFlightProps) {
  const trackRef = useRef<HTMLElement>(null);
  const torchRef = useRef<HTMLDivElement>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const rm = prefersReducedMotion();
    setReducedMotion(rm);
    if (rm) return;

    const el = trackRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => setProgressPct(self.progress * 100),
      });
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const torch = torchRef.current;
    if (!torch) return;
    if (
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight * 0.46;
    let targetX = x;
    let targetY = y;
    let raf = 0;
    let running = false;

    const tick = () => {
      x += (targetX - x) * 0.11;
      y += (targetY - y) * 0.11;
      torch.style.setProperty('--mx', `${x.toFixed(1)}px`);
      torch.style.setProperty('--my', `${y.toFixed(1)}px`);
      if (Math.abs(targetX - x) > 0.4 || Math.abs(targetY - y) > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const parent = torch.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const openOpacity = reducedMotion ? 1 : clamp(1 - progressPct / 9, 0, 1);
  const groundOpacity = reducedMotion ? 0.25 : clamp(0.32 - (progressPct / 14) * 0.32, 0.05, 0.32);
  const mantraOpacity = rangeOpacity(progressPct, 82, 95);
  const closeOpacity = progressPct > 91 ? clamp((progressPct - 91) / 5, 0, 1) : 0;

  return (
    <section
      id="top"
      ref={trackRef}
      aria-label="MECF — MCCIA Electronic Cluster Foundation, Pune MIDC Bhosari"
      className={reducedMotion ? 'relative min-h-[90vh] bg-white' : 'relative h-[100vh] bg-white'}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
        {/* Opening Ambient Chamber Ground with Daylight White Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ opacity: groundOpacity }}
        >
          <ResilientImage
            src={ASSETS.anechoicChamber}
            alt="10m Semi-Anechoic EMI/EMC Chamber at MECF Pune"
            className="h-full w-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/65 to-white/85" />
        </div>

        {/* 3D Perspective World with Flying Lab Photography Planes */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ perspective: '1050px', perspectiveOrigin: '50% 50%' }}
          >
            {TUNNEL_PLANES.map((plane) => {
              const span = Math.max(1, plane.toPct - plane.fromPct);
              const local = clamp((progressPct - plane.fromPct) / span, 0, 1);
              const zPos = -1800 + local * 2550;
              const opacity =
                progressPct < plane.fromPct || progressPct > plane.toPct
                  ? 0
                  : local < 0.2
                  ? local / 0.2
                  : local > 0.8
                  ? (1 - local) / 0.2
                  : 0.92;

              return (
                <figure
                  key={plane.id}
                  className="absolute w-[260px] sm:w-[320px] md:w-[380px] overflow-hidden border border-[#111215]/15 bg-white shadow-xl"
                  style={{
                    opacity,
                    transform: `translate3d(${plane.xVw}vw, ${plane.yVh}vh, ${zPos.toFixed(0)}px) rotateY(${plane.ryDeg}deg) rotateX(${plane.rxDeg}deg) scale(${plane.scale})`,
                    willChange: 'transform, opacity',
                  }}
                >
                  <div className="aspect-[3/2] w-full overflow-hidden">
                    <ResilientImage
                      src={plane.image}
                      alt={plane.caption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </figure>
              );
            })}
          </div>
        )}

        {/* Interactive Cursor-Following Warm Brass Daylight Aura */}
        <div
          ref={torchRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={
            {
              '--mx': '50%',
              '--my': '46%',
              background:
                'radial-gradient(520px circle at var(--mx) var(--my), rgba(200, 148, 70, 0.14), rgba(255, 255, 255, 0.55) 55%, rgba(255, 255, 255, 0.88) 100%)',
            } as React.CSSProperties
          }
        />

        {/* Soft Studio White Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#FFFFFF_100%)]"
        />

        {/* Opening Title Lockup (0%) */}
        <div
          className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-8"
          style={{
            opacity: openOpacity,
            pointerEvents: openOpacity > 0.15 ? 'auto' : 'none',
          }}
        >
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B5539]">
            Pune, MIDC Bhosari · MeitY EMC Common Facility Centre
          </p>

          <h1
            className="mt-4 font-display font-bold tracking-tight text-[#263241] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', lineHeight: 0.98 }}
          >
            Test the electronics
            <span className="block font-normal italic text-[#9B5539]">
              that move India forward
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#667085] md:text-lg">
            EMI/EMC, safety, IP and reliability testing at the world-class facility in Pune,
            operated with TÜV Rheinland, 3D Engineering and Cyronics Instruments Pvt. Ltd.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onEnquire}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#9B5539] bg-[#9B5539] px-6 py-3 text-sm font-semibold text-[#263241] transition-colors hover:bg-[#C98A65] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request a Test Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="tel:+919975606686"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#9B5539] bg-white/85 px-6 py-3 font-mono text-sm text-[#263241] transition-colors hover:text-[#9B5539] whitespace-nowrap shrink-0"
            >
              Call +91 99756 06686
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-[#D9DFDA] bg-[#D9DFDA] text-xs text-[#263241] md:flex md:flex-wrap md:rounded-md">
            <span className="bg-white px-3 py-2.5">10m EMI/EMC chamber</span>
            <span className="bg-white px-3 py-2.5">Up to 40 GHz</span>
            <span className="bg-white px-3 py-2.5">IPX1-IPX8 ingress</span>
            <span className="bg-white px-3 py-2.5 font-semibold">Pay-per-use access</span>
          </div>
          {/*
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#667085]">
            <span>10m Semi-Anechoic Chamber</span>
            <span aria-hidden="true">·</span>
            <span>IP68 Testing</span>
            <span aria-hidden="true">·</span>
            <span>3.5T Vibration Shaker</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#9B5539]">Pay-Per-Use · Open to All Industry</span>
          </div>
          */}
        </div>

        {/* 4 Centered Acronym Pillars (M-E-C-F) during Tunnel Scroll */}
        {!reducedMotion &&
          TUNNEL_MARKS.map((mark) => {
            const op = rangeOpacity(progressPct, mark.fromPct, mark.toPct);
            const local = clamp((progressPct - mark.fromPct) / (mark.toPct - mark.fromPct), 0, 1);
            const scale = 0.88 + local * 0.2;
            return (
              <div
                key={mark.id}
                aria-hidden={op === 0}
                className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
                style={{
                  opacity: op,
                  transform: `scale(${scale.toFixed(3)})`,
                }}
              >
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#9B5539]">
                  {mark.kicker}
                </p>
                <h2
                  className="mt-3 font-display font-bold tracking-tight text-[#263241]"
                  style={{ fontSize: 'clamp(2.25rem, 5.5vw, 4.75rem)', lineHeight: 1 }}
                >
                  {mark.title}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#667085] md:text-base">
                  {mark.description}
                </p>
              </div>
            );
          })}

        {/* 4 Alternating Left/Right Key Capabilities */}
        {!reducedMotion &&
          TUNNEL_VALUES.map((val) => {
            const op = rangeOpacity(progressPct, val.fromPct, val.toPct);
            return (
              <div
                key={val.num}
                aria-hidden={op === 0}
                className={`pointer-events-none absolute bottom-20 z-10 max-w-xs px-6 md:bottom-24 md:px-10 ${
                  val.side === 'left' ? 'left-0 text-left' : 'right-0 text-right'
                }`}
                style={{ opacity: op }}
              >
                <span className="font-mono text-xs text-[#9B5539]">{val.num}</span>
                <p className="mt-1 font-display text-2xl font-semibold text-[#263241] md:text-3xl">
                  {val.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#667085] md:text-sm">
                  {val.body}
                </p>
              </div>
            );
          })}

        {/* Closing Mantra */}
        {!reducedMotion && (
          <div
            aria-hidden={mantraOpacity === 0}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
            style={{ opacity: mantraOpacity }}
          >
            <p
              className="font-display font-semibold tracking-tight text-[#263241] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 3.25rem)', lineHeight: 1.12 }}
            >
              <span className="block">Pay-per-use flexibility.</span>
              <span className="block text-[#9B5539]">Global NABL export validity.</span>
              <span className="block">Zero individual capex.</span>
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#667085] md:text-base">
              MCCIA Electronic Cluster Foundation (MECF) — Approved Common Facility Centre under
              MeitY&rsquo;s EMC Scheme at MIDC Bhosari, Pune.
            </p>
          </div>
        )}

        {/* Tunnel Close CTA */}
        {!reducedMotion && (
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
            style={{
              opacity: closeOpacity,
              pointerEvents: closeOpacity > 0.35 ? 'auto' : 'none',
            }}
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#9B5539]">
              Accelerate Your Certification Timeline
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-tight text-[#263241]"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)', lineHeight: 0.98 }}
            >
              Get a Testing
              <br />
              Quote
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onEnquire}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#9B5539] bg-[#9B5539] px-6 py-3 text-sm font-semibold text-[#263241] transition-colors hover:bg-[#C98A65] cursor-pointer"
              >
                <span>Book Chamber Slot</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:+919975606686"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#9B5539] bg-white/90 px-6 py-3 font-mono text-sm text-[#263241] transition-colors hover:text-[#9B5539]"
              >
                +91 99756 06686
              </a>
            </div>
          </div>
        )}

        {/* Right-edge Vertical Brass Scroll Rail */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-5 top-1/2 z-20 hidden h-32 w-[2px] -translate-y-1/2 bg-[#111215]/12 md:block"
          >
            <div
              className="w-full bg-[#9B5539] transition-all duration-75"
              style={{ height: `${Math.max(6, progressPct)}%` }}
            />
          </div>
        )}

        {/* Bottom Hint + Quick Skip */}
        <div className="absolute bottom-6 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#667085]">
            Move the light &nbsp;/&nbsp; keep scrolling
          </p>

          <button
            type="button"
            onClick={onSkipTunnel}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#9B5539] bg-white/85 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#263241] transition-colors hover:text-[#9B5539] cursor-pointer"
          >
            <span>Explore Facility</span>
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>
      </div>
    </section>
  );
}
