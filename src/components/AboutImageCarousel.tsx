import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

interface CarouselSlide {
  src: string;
  alt: string;
  caption: string;
}

const SLIDES: CarouselSlide[] = [
  {
    src: ASSETS.facilityExterior,
    alt: 'MECF Common Facility Centre exterior at MIDC Bhosari, Pune',
    caption: 'MECF Common Facility Centre',
  },
  {
    src: ASSETS.anechoicChamber,
    alt: '10m Semi-Anechoic Chamber used for EMI/EMC radiated testing',
    caption: '10m Semi-Anechoic EMI/EMC Chamber',
  },
  {
    src: ASSETS.climaticChambers,
    alt: 'Climatic environmental test chambers for temperature and humidity cycling',
    caption: 'Climatic Environmental Chambers',
  },
  {
    src: ASSETS.vibrationShaker,
    alt: '3.5-ton electrodynamic shock and vibration shaker',
    caption: '3.5-Ton Shock & Vibration Shaker',
  },
  {
    src: ASSETS.rfInstrumentation,
    alt: 'Precision RF and electronics test instrumentation bench',
    caption: 'Precision Test Instrumentation',
  },
];

const AUTO_CYCLE_MS = 4500;

export function AboutImageCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotionRef.current) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_CYCLE_MS);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = (next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  };

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden rounded-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <>
        {SLIDES.map((slide, i) => (
          <ResilientImage
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111215]/80 via-[#111215]/25 to-transparent px-5 pt-12 pb-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white">
            {SLIDES[index].caption}
          </p>
        </div>

        <div className="absolute top-4 right-4 flex gap-1.5">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show slide ${i + 1}: ${slide.caption}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full border border-[#B2693F] transition-all cursor-pointer ${
                i === index ? 'w-6 bg-[#D68A52]' : 'w-1.5 bg-white/70 hover:bg-[#D68A52]/70'
              }`}
            />
          ))}
        </div>
      </>
    </div>
  );
}
