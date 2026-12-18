import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LAB_DOSSIERS } from '../data/labDossiers';
import { jumpWhenReady } from '../engine/scroll';
import { EASE } from '../motion/tokens';
import { ResilientImage } from './ResilientImage';

interface CinematicHeroProps {
  onNavigate: (pageId: string) => void;
}

const LINE_RISE_S = 0.55;
const LINE_STAGGER_S = 0.09;
const HEADLINE_LINES = ['Where hardware', 'earns certification.'] as const;

const CHAMBER = LAB_DOSSIERS.find((d) => d.slug === 'emi-emc') ?? LAB_DOSSIERS[LAB_DOSSIERS.length - 1];

const EYEBROW_CLASS = 'font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]';

/**
 * Calm Swiss-editorial split hero: claim on the left, one unobstructed photograph of the
 * 10 m chamber on the right, and a hairline four-lab index beneath.
 */
export function CinematicHero({ onNavigate }: CinematicHeroProps) {
  const goToLab = (sectionId: string) => {
    onNavigate('services');
    jumpWhenReady(sectionId);
  };

  return (
    <section
      id="top"
      aria-label="MECF — Where hardware earns certification"
      className="flex min-h-[calc(100vh-72px)] flex-col bg-white"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 lg:px-10">
        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[minmax(0,48fr)_minmax(0,52fr)] lg:gap-14 lg:py-16">
          <div>
            <p className={EYEBROW_CLASS}>MIDC Bhosari, Pune &middot; MeitY CFC</p>

            <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0B162C] sm:text-5xl lg:text-[3.5rem]">
              {HEADLINE_LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: LINE_RISE_S, ease: EASE, delay: i * LINE_STAGGER_S }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#52525B]">
              Design, diagnose, stress and certify under one roof in Pune. A 10&nbsp;m semi-anechoic
              chamber and ISO/IEC&nbsp;17025 test labs, open to every industry on a pay-per-use basis.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B162C]"
              >
                Book a test slot <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('compliance')}
                className="cursor-pointer text-sm font-semibold text-[#0B162C] underline decoration-[#E5E5E0] underline-offset-[6px] transition-colors hover:decoration-[#D88A45] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B162C]"
              >
                View standards
              </button>
            </div>
          </div>

          <figure>
            <ResilientImage
              src={CHAMBER.photo}
              alt={CHAMBER.photoAlt}
              loading="eager"
              fetchPriority="high"
              fallbackTitle="10 m semi-anechoic chamber"
              className={`aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[5/4] ${CHAMBER.photoPosition}`}
            />
            <figcaption className={`${EYEBROW_CLASS} mt-3 normal-case tracking-[0.04em]`}>
              10&nbsp;m semi-anechoic chamber &middot; EMI/EMC Lab, second floor
            </figcaption>
          </figure>
        </div>

        <nav aria-label="MECF laboratories" className="border-t border-[#E5E5E0]">
          <ol className="grid grid-cols-2 lg:grid-cols-4">
            {LAB_DOSSIERS.map((lab, i) => (
              <li
                key={lab.slug}
                className={`border-[#E5E5E0] ${i % 2 === 1 ? 'border-l' : ''} ${i > 0 ? 'lg:border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => goToLab(lab.sectionId)}
                  className="group flex h-full w-full cursor-pointer flex-col gap-1.5 px-4 py-5 text-left transition-colors hover:bg-[#FAFAF9] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0B162C] lg:px-6"
                >
                  <span className="font-mono text-xs text-[#8A4F16]">{lab.n}</span>
                  <span className="text-sm font-semibold text-[#0B162C]">{lab.lab}</span>
                  <span className={`${EYEBROW_CLASS} text-[11px]`}>{lab.floor}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
