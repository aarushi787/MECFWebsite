import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MotionConfig, motion, useMotionValue, useTransform, type MotionValue } from 'framer-motion';
import { LAB_DOSSIERS, type LabDossier } from '../../data/labDossiers';
import { DURATION, EASE, VIEWPORT } from '../../motion/tokens';
import { HoverZoom } from '../../motion/HoverZoom';
import { ResilientImage } from '../ResilientImage';

interface LabDossiersProps {
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

const LAST = LAB_DOSSIERS.length - 1;
/** Share of the viewport height at which a card counts as "reached". */
const READING_LINE = 0.4;
const MIN_READING_LINE_PX = 200;
const SAGE = '#2F6F52';
const MUTED = 'text-[var(--lab-body)]';
const MONO_LABEL = `font-mono text-[11px] uppercase tracking-[0.14em] ${MUTED}`;

const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

function scrollToCard(sectionId: string): void {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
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

function RailDot({ state }: { state: 'passed' | 'active' | 'upcoming' }) {
  const base = 'absolute left-5 top-[2px] flex h-[22px] w-[22px] items-center justify-center rounded-full';
  if (state === 'passed') {
    return (
      <span className={base} style={{ backgroundColor: SAGE }}>
        <Check aria-hidden="true" className="h-3 w-3 text-white" strokeWidth={3} />
      </span>
    );
  }
  if (state === 'active') {
    return (
      <span
        className={`${base} bg-[var(--mecf-amber)] shadow-[0_0_0_4px_rgba(216,138,69,0.25),0_0_16px_rgba(216,138,69,0.7)]`}
      >
        <span className="h-2 w-2 rounded-full bg-[var(--mecf-ink)]" />
      </span>
    );
  }
  return <span className={`${base} border border-[#CBD5E1] bg-white`} />;
}

interface RailItemProps {
  lab: LabDossier;
  index: number;
  active: number;
  progress: MotionValue<number>;
}

function RailItem({ lab, index, active, progress }: RailItemProps) {
  const fill = useTransform(progress, (v) => clamp01(v - index));
  const state = index < active ? 'passed' : index === active ? 'active' : 'upcoming';
  return (
    <li className="relative pb-9 pl-14 last:pb-0">
      {state === 'active' && (
        <motion.span
          layoutId="rail-accent"
          transition={{ duration: DURATION.base, ease: EASE }}
          className={`absolute left-0 top-0 w-[3px] rounded-full bg-[var(--mecf-amber)] shadow-[0_0_12px_rgba(216,138,69,0.8)] ${
            index < LAST ? 'bottom-9' : 'bottom-0'
          }`}
        />
      )}
      {index < LAST && (
        <>
          <span aria-hidden="true" className="absolute bottom-0 left-[30px] top-7 w-[2px] bg-[var(--lab-border)]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill, backgroundColor: SAGE }}
            className="absolute bottom-0 left-[30px] top-7 w-[2px] origin-top"
          />
        </>
      )}
      <RailDot state={state} />
      <button
        type="button"
        onClick={() => scrollToCard(lab.sectionId)}
        aria-current={state === 'active' ? 'true' : undefined}
        className="block w-full cursor-pointer text-left"
      >
        <span className="flex items-baseline gap-3 font-mono text-sm">
          <span className={state === 'active' ? 'text-[var(--lab-amber-text)]' : MUTED}>{lab.n}</span>
          <span className={MUTED}>{lab.floorCode}</span>
        </span>
        <span
          className={`mt-1 block text-[13px] font-semibold uppercase leading-snug tracking-wide ${
            state === 'upcoming' ? MUTED : 'text-[var(--lab-ink)]'
          }`}
        >
          {lab.title}
        </span>
      </button>
    </li>
  );
}

function BlueprintRail({ active, progress, onNavigate }: { active: number; progress: MotionValue<number>; onNavigate: (id: string) => void }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 self-start">
        <p className={MONO_LABEL}>Labs &amp; facilities index</p>
        <p className="mt-3 font-display text-[26px] font-extrabold tracking-tight text-[var(--lab-ink)]" aria-live="polite">
          0{active + 1} / SERVICES
        </p>
        <nav aria-label="Labs" className="mt-8">
          <ol className="m-0 list-none p-0">
            {LAB_DOSSIERS.map((lab, i) => (
              <RailItem key={lab.n} lab={lab} index={i} active={active} progress={progress} />
            ))}
          </ol>
        </nav>
        <div className="mt-10 rounded-xl border border-[var(--lab-border)] bg-white shadow-[var(--lab-shadow)] p-5">
          <p className="text-sm text-[var(--lab-body)]">Not sure which lab?</p>
          <button
            type="button"
            onClick={() => onNavigate('compliance')}
            className="mt-2 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--lab-amber-text)] hover:brightness-110"
          >
            Explore Compliance Guide <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

function PillBar({ active }: { active: number }) {
  return (
    <div className="sticky top-[72px] z-30 border-b border-[var(--lab-border)] bg-white/95 backdrop-blur lg:hidden">
      <nav aria-label="Labs" className="mx-auto flex max-w-7xl px-2 sm:px-8">
        {LAB_DOSSIERS.map((lab, i) => (
          <button
            key={lab.n}
            type="button"
            onClick={() => scrollToCard(lab.sectionId)}
            aria-current={i === active ? 'true' : undefined}
            className="relative flex min-h-[52px] flex-1 cursor-pointer flex-col items-center justify-center px-1 py-1.5"
          >
            <span className={`font-mono text-[11px] ${i === active ? 'text-[var(--lab-amber-text)]' : MUTED}`}>{lab.n}</span>
            <span className={`text-[12px] font-semibold ${i === active ? 'text-[var(--lab-ink)]' : MUTED}`}>{lab.pill}</span>
            {i === active && (
              <motion.span
                layoutId="pill-underline"
                transition={{ duration: DURATION.base, ease: EASE }}
                className="absolute inset-x-2 bottom-0 h-[2px] bg-[var(--mecf-amber)]"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-full border border-[#CBD5E1] bg-[var(--lab-muted-surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-[var(--lab-ink)]">
      {children}
    </span>
  );
}

interface DossierCardProps extends LabDossiersProps {
  lab: LabDossier;
}

function DossierCard({ lab, onNavigate, onEnquire }: DossierCardProps) {
  return (
    <motion.article
      id={lab.sectionId}
      aria-labelledby={`${lab.sectionId}-title`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.base, ease: EASE }}
      className="scroll-mt-12 rounded-xl border border-[var(--lab-border)] bg-white shadow-[var(--lab-shadow)] p-6 lg:scroll-mt-0 lg:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-[36fr_64fr] lg:gap-8">
        <figure className="m-0 self-start">
          <HoverZoom className="aspect-[4/3] rounded-lg border border-[var(--lab-border)]">
            <ResilientImage
              src={lab.photo}
              alt={lab.photoAlt}
              loading="lazy"
              className={`block h-full w-full object-cover ${lab.photoPosition}`}
            />
          </HoverZoom>
          <figcaption className={`mt-2.5 font-mono text-[11px] ${MUTED}`}>
            {lab.lab} · {lab.floor} · MECF Pune
          </figcaption>
        </figure>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap gap-2">
            <Chip>{`${lab.floor}`}</Chip>
            <Chip>{lab.operator}</Chip>
          </div>
          <h2 id={`${lab.sectionId}-title`} className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[var(--lab-ink)] lg:text-[28px]">
            {lab.title}
          </h2>
          <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-[var(--lab-body)]">{lab.summary}</p>

          <h3 className={`mt-6 border-t border-[var(--lab-border)] pt-5 ${MONO_LABEL}`}>Key equipment</h3>
          <ul className="mt-3 grid list-none gap-x-8 gap-y-2.5 p-0 sm:grid-cols-2">
            {lab.equipment.map((item) => (
              <li key={item} className="flex gap-2.5 text-[13px] leading-snug text-[var(--lab-body)]">
                <span aria-hidden="true" className="mt-[7px] h-1 w-1 flex-none rounded-full bg-[var(--mecf-amber)]" />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>

          {lab.standards.length > 0 && (
            <>
              <h3 className={`mt-6 border-t border-[var(--lab-border)] pt-5 ${MONO_LABEL}`}>Standards covered</h3>
              <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
                {lab.standards.map((code) => (
                  <li
                    key={code}
                    className="rounded-full border border-[#CBD5E1] px-3 py-1 font-mono text-[12px] text-[var(--lab-ink)]"
                  >
                    {code}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-8 flex flex-col gap-4 border-t border-[var(--lab-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => onNavigate(`compliance?lab=${lab.slug}`)}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--lab-amber-text)] hover:brightness-110"
            >
              View standards <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onEnquire(lab.enquiryNote)}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[4px] bg-[var(--mecf-amber)] px-6 text-[15px] font-bold text-[var(--mecf-ink)] transition-[filter] hover:brightness-110 sm:w-auto"
            >
              Book this lab <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/** Sticky Blueprint Rail plus four Lab Dossier cards: the single listing of MECF's labs. */
export function LabDossiers({ onNavigate, onEnquire }: LabDossiersProps) {
  const { progress, active } = useCardProgress();
  return (
    <MotionConfig reducedMotion="user">
      <section id="services-labs" className="lab-canvas">
        <PillBar active={active} />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-10 sm:px-10 lg:grid-cols-[260px_1fr] lg:py-20">
          <BlueprintRail active={active} progress={progress} onNavigate={onNavigate} />
          <div className="flex min-w-0 flex-col gap-8">
            {LAB_DOSSIERS.map((lab) => (
              <DossierCard key={lab.n} lab={lab} onNavigate={onNavigate} onEnquire={onEnquire} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
