import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MotionConfig, motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import { LAB_DOSSIERS, type LabDossier } from '../../data/labDossiers';
import { DURATION, EASE, VIEWPORT } from '../../motion/tokens';
import { HoverZoom } from '../../motion/HoverZoom';
import { ResilientImage } from '../ResilientImage';
import { scrollToTarget } from '../../engine/scroll';

interface LabDossiersProps {
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

const LAST = LAB_DOSSIERS.length - 1;
/** Share of the viewport height at which a card counts as "reached". */
const READING_LINE = 0.4;
const MIN_READING_LINE_PX = 200;
const MUTED = 'text-[#52525B]';
const MONO_LABEL = `font-mono text-xs uppercase tracking-[0.14em] ${MUTED}`;

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

/** Lenis and native scrolling both honour the card scroll-margin-top plus html scroll-padding-top (96px); no extra offset. */
function scrollToCard(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (el) scrollToTarget(el);
}

/**
 * Tracks which card the reader has reached. `progress` runs 0 to LAST as the reading line
 * travels from the first card's top to the last card's top; `active` is its integer part.
 */
function useCardProgress(): { progress: MotionValue<number>; active: number } {
  const progress = useMotionValue(0);
  const [active, setActive] = useState(0);

  const measure = useCallback(() => {
    const tops = LAB_DOSSIERS.map((d) => document.getElementById(d.sectionId)?.getBoundingClientRect().top);
    if (tops.some((t) => t === undefined)) return;
    const line = Math.max(window.innerHeight * READING_LINE, MIN_READING_LINE_PX);
    const [first, ...rest] = tops as number[];
    let value = 0;
    let prev = first;
    for (let i = 0; i < rest.length; i += 1) {
      if (line >= rest[i]) {
        value = i + 1;
        prev = rest[i];
        continue;
      }
      value = i + clamp01((line - prev) / (rest[i] - prev));
      break;
    }
    progress.set(value);
    setActive(Math.min(LAST, Math.floor(value + 1e-6)));
  }, [progress]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [measure]);

  return { progress, active };
}

interface RailProps {
  active: number;
  progress: MotionValue<number>;
}

function IndexRail({ active, progress }: RailProps) {
  const fill = useTransform(progress, (v) => clamp01((v + 1) / LAB_DOSSIERS.length));
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 self-start">
        <p className={MONO_LABEL}>Labs index</p>
        <nav aria-label="Labs" className="relative mt-6">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-[#E5E5E0]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute inset-y-0 left-0 w-px origin-top bg-[#0B162C]"
          />
          <ol className="m-0 list-none p-0">
            {LAB_DOSSIERS.map((lab, i) => {
              const isActive = i === active;
              return (
                <li key={lab.n} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="rail-accent"
                      transition={{ duration: DURATION.base, ease: EASE }}
                      className="absolute inset-y-0 -left-px w-0.5 bg-[#D88A45]"
                    />
                  )}
                  <button
                    type="button"
                    onClick={() => scrollToCard(lab.sectionId)}
                    aria-current={isActive ? 'true' : undefined}
                    className="block min-h-[72px] w-full cursor-pointer py-3 pl-6 text-left"
                  >
                    <span className="flex items-baseline gap-3 font-mono text-xs tracking-[0.08em]">
                      <span className={isActive ? 'text-[#8A4F16]' : MUTED}>{lab.n}</span>
                      <span className={MUTED}>{lab.floorCode}</span>
                    </span>
                    <span
                      className={`mt-1 block text-sm font-medium leading-snug transition-colors ${
                        isActive ? 'text-[#0B162C]' : MUTED
                      }`}
                    >
                      {lab.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
        <p className={`mt-8 text-sm ${MUTED}`}>
          Not sure which lab?{' '}
          <a href="#compliance" className="font-medium text-[#8A4F16] underline-offset-4 hover:underline">
            Browse the standards guide
          </a>
        </p>
      </div>
    </aside>
  );
}

function PillBar({ active }: { active: number }) {
  return (
    <div className="sticky top-[72px] z-30 border-b border-[#E5E5E0] bg-[#FAFAF9]/95 backdrop-blur lg:hidden">
      <nav aria-label="Labs" className="mx-auto flex max-w-7xl px-2 sm:px-8">
        {LAB_DOSSIERS.map((lab, i) => (
          <button
            key={lab.n}
            type="button"
            onClick={() => scrollToCard(lab.sectionId)}
            aria-current={i === active ? 'true' : undefined}
            className="relative flex min-h-[52px] flex-1 cursor-pointer flex-col items-center justify-center px-1 py-1.5"
          >
            <span className={`font-mono text-[11px] ${i === active ? 'text-[#8A4F16]' : MUTED}`}>{lab.n}</span>
            <span className={`text-[12px] font-medium ${i === active ? 'text-[#0B162C]' : MUTED}`}>{lab.pill}</span>
            {i === active && (
              <motion.span
                layoutId="pill-underline"
                transition={{ duration: DURATION.base, ease: EASE }}
                className="absolute inset-x-2 bottom-0 h-[2px] bg-[#D88A45]"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}

interface DossierProps extends LabDossiersProps {
  lab: LabDossier;
  isFirst: boolean;
}

function Dossier({ lab, isFirst, onNavigate, onEnquire }: DossierProps) {
  return (
    <motion.article
      id={lab.sectionId}
      aria-labelledby={`${lab.sectionId}-title`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.base, ease: EASE }}
      className={`scroll-mt-10 py-12 lg:scroll-mt-0 lg:py-16 ${isFirst ? 'pt-0 lg:pt-0' : 'border-t border-[#E5E5E0]'}`}
    >
      <HoverZoom className="aspect-[16/9] rounded-lg border border-[#E5E5E0]">
        <ResilientImage
          src={lab.photo}
          alt={lab.photoAlt}
          loading="lazy"
          className={`block h-full w-full object-cover ${lab.photoPosition}`}
        />
      </HoverZoom>

      <p className={`mt-6 ${MONO_LABEL}`}>
        {lab.n} · {lab.floor} · {lab.operator}
      </p>
      <h2
        id={`${lab.sectionId}-title`}
        className="mt-3 font-sans text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#0B162C] lg:text-[32px]"
      >
        {lab.title}
      </h2>
      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[#52525B]">{lab.summary}</p>

      <h3 className={`mt-8 ${MONO_LABEL}`}>Key equipment</h3>
      <ul className="mt-3 grid list-none gap-x-8 gap-y-2.5 p-0 sm:grid-cols-2">
        {lab.equipment.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-snug text-[#52525B]">
            <span aria-hidden="true" className="mt-[8px] h-px w-3 flex-none bg-[#0B162C]" />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>

      <h3 className={`mt-8 ${MONO_LABEL}`}>Standards covered</h3>
      {lab.standards.length > 0 ? (
        <ul className="mt-3 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0">
          {lab.standards.map((code) => (
            <li key={code} className="font-mono text-[13px] text-[#0B162C]">
              {code}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-[#52525B]">No listed standard is mapped to this lab; scope is confirmed on request.</p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="button"
          onClick={() => onEnquire(lab.enquiryNote)}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#D88A45] px-6 text-[15px] font-semibold text-[#0B162C] transition-[filter] hover:brightness-105"
        >
          Book this lab <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate(`compliance?lab=${lab.slug}`)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#8A4F16] underline-offset-4 hover:underline"
        >
          View standards <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

/** Sticky index rail plus four hairline-separated lab sections: the single listing of MECF's labs. */
export function LabDossiers({ onNavigate, onEnquire }: LabDossiersProps) {
  const { progress, active } = useCardProgress();
  return (
    <MotionConfig reducedMotion="user">
      <section id="services-labs" className="bg-[#FAFAF9]">
        <PillBar active={active} />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:py-24">
          <IndexRail active={active} progress={progress} />
          <div className="min-w-0 max-w-3xl">
            {LAB_DOSSIERS.map((lab, i) => (
              <Dossier key={lab.n} lab={lab} isFirst={i === 0} onNavigate={onNavigate} onEnquire={onEnquire} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
