import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../data/konkData';
import { STANDARD_CODES } from '../../data/servicesContent';
import { ResilientImage } from '../ResilientImage';
import { HoverZoom } from '../../motion/HoverZoom';

const SECTION_PAD = 'mx-auto max-w-7xl px-5 py-16 sm:px-10 md:py-[88px] lg:px-10 lg:py-28';
const EYEBROW = 'mb-4 font-mono text-xs tracking-wide';
const H2 = 'max-w-[980px] font-display text-[31px] font-extrabold leading-[1.08] tracking-tight md:text-[38px] lg:text-[52px]';
const LEAD = 'mt-5 max-w-[640px] text-base leading-relaxed md:text-[17px] lg:text-lg';

interface GalleryFigureProps {
  src: string;
  alt: string;
  caption: string;
  heightClass: string;
  position: string;
}

function GalleryFigure({ src, alt, caption, heightClass, position }: GalleryFigureProps) {
  return (
    <figure className="relative m-0">
      <HoverZoom>
        <ResilientImage src={src} alt={alt} loading="lazy" className={`block w-full object-cover ${heightClass} ${position}`} />
      </HoverZoom>
      <figcaption className="absolute bottom-0 left-0 border-t-2 border-[var(--mecf-amber)] bg-[var(--mecf-ink)] px-3.5 py-2.5 font-mono text-xs text-[#E8EDF7]">
        {caption}
      </figcaption>
    </figure>
  );
}

/** One large image, two supporting, one wide row. Authentic MECF photos only. */
export function ServicesGallery() {
  return (
    <section className="bg-[var(--mecf-blueprint-bg)]">
      <div className={SECTION_PAD}>
        <p className={`${EYEBROW} text-[var(--mecf-emerald-dark)]`}>Inside the labs</p>
        <h2 className={`${H2} text-[var(--mecf-ink)]`}>Real labs, real equipment</h2>
        <div className="mt-9 grid gap-3.5 md:mt-11 md:gap-4 lg:mt-14 lg:grid-cols-[2fr_1fr] lg:gap-5">
          <GalleryFigure
            src={ASSETS.climaticChambers}
            alt="Walk-in climatic chambers"
            caption="Walk-in climatic chambers"
            heightClass="h-[240px] md:h-[380px] lg:h-[560px]"
            position="object-[30%_50%]"
          />
          <div className="grid grid-cols-2 gap-3.5 md:gap-4 lg:grid-cols-1 lg:gap-5">
            <GalleryFigure
              src="/assets/images/facility/vibration-test-rig-pcb.jpg"
              alt="PCB modules mounted on a vibration fixture"
              caption="PCB modules on the shaker"
              heightClass="h-[160px] md:h-[220px] lg:h-[270px]"
              position="object-[35%_50%]"
            />
            <GalleryFigure
              src={ASSETS.designPrototype}
              alt="Design and Prototype Centre"
              caption="Design and Prototype Centre"
              heightClass="h-[160px] md:h-[220px] lg:h-[270px]"
              position="object-[50%_45%]"
            />
          </div>
        </div>
        <div className="mt-3.5 md:mt-4 lg:mt-5">
          <GalleryFigure
            src={ASSETS.vibrationShaker}
            alt="Shock and Vibration Lab"
            caption="Shock and Vibration Lab, Lower Ground"
            heightClass="h-[200px] md:h-[300px] lg:h-[380px]"
            position="object-[center_30%]"
          />
        </div>
      </div>
    </section>
  );
}

interface StandardsReferenceProps {
  onNavigate: (pageId: string) => void;
}

/** Standards from the compliance data. MECF tests; it does not grant certification. */
export function StandardsReference({ onNavigate }: StandardsReferenceProps) {
  return (
    <section id="standards" className="scroll-mt-24 bg-[var(--mecf-navy-2)]">
      <div className={SECTION_PAD}>
        <p className={`${EYEBROW} text-[var(--mecf-amber)]`}>Standards reference</p>
        <h2 className={`${H2} text-white`}>Standards we test against</h2>
        <p className={`${LEAD} text-[rgba(232,237,247,0.78)]`}>
          The standards below appear in MECF&rsquo;s compliance data. MECF provides testing and reports; it does not grant
          certification. Certification is issued by the relevant body.
        </p>
        <ul className="mt-10 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:mt-12 lg:grid-cols-4">
          {STANDARD_CODES.map((code) => (
            <li key={code}>
              <button
                type="button"
                onClick={() => onNavigate('compliance')}
                className="h-full w-full cursor-pointer rounded-[2px] border border-white/30 px-3.5 py-2.5 text-left font-mono text-[13px] text-white transition-colors hover:bg-white/10"
              >
                {code}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => onNavigate('compliance')}
          className="mt-9 inline-flex min-h-[50px] cursor-pointer items-center rounded-[2px] border border-white/45 px-6 text-[15px] font-semibold text-[#E8EDF7] transition-colors hover:bg-white/10"
        >
          View full compliance standards
        </button>
      </div>
    </section>
  );
}

interface ServiceSelectorProps {
  onJump: (sectionId: string) => void;
  onNavigate: (pageId: string) => void;
  onEnquire: (note: string) => void;
}

interface Route {
  title: string;
  detail: string;
  go: () => void;
}

/** Shortcuts only: no recommendations, prices, turnaround times or booking. */
export function ServiceSelector({ onJump, onNavigate, onEnquire }: ServiceSelectorProps) {
  const routes: readonly Route[] = [
    { title: 'Check a design before building it', detail: 'Simulation and design tools.', go: () => onJump('stage-design') },
    { title: 'Debug emissions before the chamber', detail: 'Pre-compliance and RF instruments.', go: () => onJump('stage-measurement') },
    { title: 'Stress-test for heat, water or vibration', detail: 'Climatic, ingress and shaker testing.', go: () => onJump('stage-environmental') },
    { title: 'Run formal emissions and immunity tests', detail: 'The 10 m semi-anechoic chamber.', go: () => onJump('stage-emc') },
    { title: 'Find the right standard', detail: 'Browse the compliance standards.', go: () => onNavigate('compliance') },
    {
      title: 'Not sure yet',
      detail: 'Describe the product and the lab desk will advise.',
      go: () => onEnquire('General testing requirement enquiry'),
    },
  ];
  return (
    <section className="bg-[var(--mecf-blueprint-warm)]">
      <div className={SECTION_PAD}>
        <p className={`${EYEBROW} text-[var(--mecf-emerald-dark)]`}>Where to start</p>
        <h2 className={`${H2} text-[var(--mecf-ink)]`}>What are you trying to do?</h2>
        <p className={`${LEAD} text-[var(--mecf-muted)]`}>
          Pick a need and jump to the matching section. These are shortcuts, not a quote or a booking.
        </p>
        <div className="mt-9 grid gap-4 md:mt-11 md:grid-cols-2 md:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {routes.map((r) => (
            <button
              key={r.title}
              type="button"
              onClick={r.go}
              className="flex cursor-pointer flex-col items-start border border-t-4 border-[var(--mecf-blueprint-border)] border-t-[var(--mecf-emerald)] bg-white p-6 text-left transition-shadow hover:shadow-[0_8px_24px_rgba(11,22,44,0.12)]"
            >
              <span className="block font-display text-[19px] font-bold leading-tight text-[var(--mecf-ink)]">{r.title}</span>
              <span className="mb-3.5 mt-2 block text-sm leading-normal text-[var(--mecf-muted)]">{r.detail}</span>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[var(--mecf-emerald-dark)]">
                Go to section <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
