import { Activity, Handshake, Microscope, type LucideIcon } from 'lucide-react';

interface Pillar {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
}

const PILLARS: readonly Pillar[] = [
  { icon: Microscope, title: 'Research', description: 'Applied electronics research' },
  { icon: Activity, title: 'Testing', description: 'Precision testing capabilities' },
  { icon: Handshake, title: 'Industry', description: 'Engineering collaboration' },
];

/** Rounded panel that overlaps the hero image's bottom edge: a green tagline over three evenly spaced groups. */
export function HeroCredibilityPanel() {
  return (
    <section
      aria-labelledby="hero-panel-title"
      className="rounded-2xl border border-[color-mix(in_srgb,var(--brand-green)_32%,transparent)] bg-[color-mix(in_srgb,white_92%,transparent)] px-4 pb-6 pt-5 shadow-[0_18px_40px_-24px_color-mix(in_srgb,var(--ink-primary)_35%,transparent)] backdrop-blur-sm md:px-8 md:pb-7"
    >
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="hidden h-px flex-1 bg-[color-mix(in_srgb,var(--brand-green)_55%,transparent)] sm:block" />
        <h2
          id="hero-panel-title"
          className="m-0 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--brand-green)] sm:text-xs md:tracking-[0.34em]"
        >
          Engineering. Validation. Collaboration.
        </h2>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-[color-mix(in_srgb,var(--brand-green)_55%,transparent)] sm:block" />
      </div>

      <ul className="m-0 mt-5 grid list-none grid-cols-1 p-0 md:grid-cols-3">
        {PILLARS.map(({ icon: Icon, title, description }, i) => (
          <li
            key={title}
            className={`flex items-center justify-start gap-4 px-2 py-4 md:justify-center md:py-1 ${
              i > 0 ? 'border-t border-[var(--border-hairline)] md:border-l md:border-t-0' : ''
            }`}
          >
            <Icon className="h-9 w-9 flex-none text-[var(--brand-green)]" strokeWidth={1.5} aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-lg font-semibold leading-tight text-[var(--ink-primary)]">{title}</span>
              <span className="mt-1 text-sm leading-snug text-[var(--ink-secondary)]">{description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
