import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { OPERATED_AND_SUPPORTED_BY } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { MecfMonogram } from './MecfMonogram';
import { revealOnScroll } from '../engine/reveal';

const NODE_COUNT = OPERATED_AND_SUPPORTED_BY.length;

/**
 * "Five partners, one unified facility." Replaces a flat logo grid with a single visual claim:
 * every operating partner and institutional backer branches from one MECF trunk line.
 */
export function ConsortiumSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [nodeX, setNodeX] = useState<number[] | null>(null);
  const [treeWidth, setTreeWidth] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    return revealOnScroll(sectionRef.current, '[data-reveal]', { y: 22, stagger: 0.1 });
  }, []);

  // Measures each card's actual rendered center so the branch lines above always land
  // exactly on the card below, instead of assuming an evenly-spaced width that drifts
  // from the real grid's gaps once the container isn't a perfect multiple of columns.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const measure = () => {
      const containerRect = grid.getBoundingClientRect();
      const centers = cardRefs.current.map((card) => {
        if (!card) return 0;
        const rect = card.getBoundingClientRect();
        return rect.left - containerRect.left + rect.width / 2;
      });
      setNodeX(centers);
      setTreeWidth(containerRect.width);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    cardRefs.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="The MECF Consortium — five partners, one unified facility"
      className="relative overflow-hidden bg-[#0B162C] py-20 md:py-28"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="consortium-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#F5F3EA" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#consortium-grid)" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#477B60]">
            The MECF Consortium
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Five partners, one unified facility.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            Technical operating partners and institutional promoters, each a specialist in their
            own vertical, run under one roof at MIDC Bhosari.
          </p>
        </div>

        <div data-reveal className="mx-auto mt-14 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5">
            <MecfMonogram variant="light" className="h-9 w-auto" />
          </div>
        </div>

        {/* Desktop: trunk -> spine -> branch tree connecting the monogram to five nodes */}
        {nodeX && treeWidth > 0 && (
          <svg
            viewBox={`0 0 ${treeWidth} 110`}
            preserveAspectRatio="none"
            className="mx-auto mt-2 hidden h-[72px] w-full lg:block"
            aria-hidden="true"
          >
            <path d={`M ${treeWidth / 2} 0 L ${treeWidth / 2} 34`} fill="none" stroke="#477B60" strokeWidth="1.6" />
            <path d={`M ${nodeX[0]} 34 L ${nodeX[NODE_COUNT - 1]} 34`} fill="none" stroke="#477B60" strokeWidth="1.6" />
            {nodeX.map((x, i) => (
              <path key={i} d={`M ${x} 34 L ${x} 90`} fill="none" stroke="#477B60" strokeWidth="1.6" />
            ))}
            {nodeX.map((x, i) => (
              <circle key={`dot-${i}`} cx={x} cy="90" r="4" fill="#0B162C" stroke="#D88A45" strokeWidth="1.6" />
            ))}
          </svg>
        )}

        <div
          ref={gridRef}
          data-reveal
          className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-0 lg:grid-cols-5"
        >
          {OPERATED_AND_SUPPORTED_BY.map((partner, i) => (
            <div
              key={partner.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="group relative flex flex-col items-center rounded-2xl border border-white/12 bg-white/[0.03] px-6 py-8 text-center transition-colors hover:border-[#477B60]/60 hover:bg-white/[0.06]"
            >
              <div className="flex h-20 w-36 items-center justify-center rounded-lg bg-white/95 px-4 py-3 transition-opacity group-hover:opacity-90">
                <ResilientImage
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 w-auto max-w-[7.5rem] object-contain"
                  fallbackTitle={partner.name}
                />
              </div>
              <div className="my-5 h-px w-full bg-white/10" aria-hidden="true" />
              <h3 className="text-base font-bold leading-snug text-[#F8FAFC]">{partner.name}</h3>
              <p className="mt-2 text-sm font-medium text-[#8BA3C7]">{partner.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
