import { INSTITUTIONAL_PROMOTERS, OPERATING_PARTNERS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';
import { useStaggerReveal } from '../engine/reveal';

type TrustEntry = {
  key: string;
  name: string;
  role: string;
  logo?: string;
};

const TRUST_ENTRIES: TrustEntry[] = [
  ...INSTITUTIONAL_PROMOTERS.map((item) => ({
    key: item.id,
    name: item.name,
    role: 'Institutional promoter',
    logo: item.logo,
  })),
  ...OPERATING_PARTNERS.map((item) => ({
    key: item.name,
    name: item.name,
    role: item.role,
    logo: item.logo,
  })),
];

export function PromotedSupportedBy() {
  const rowRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]');

  return (
    <section
      aria-label="Institutional and operating partners"
      className="w-full border-b border-[var(--mecf-blueprint-border)] py-14"
      style={{ backgroundColor: 'var(--mecf-blueprint-bg)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="font-mono text-xs text-[var(--mecf-emerald)]">Promoted and operated with</p>

        <div
          ref={rowRef}
          className="mt-8 grid grid-cols-2 gap-px border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-border)] sm:grid-cols-3 lg:grid-cols-6"
        >
          {TRUST_ENTRIES.map((item) => (
            <div
              key={item.key}
              data-reveal-item
              className="flex flex-col items-center justify-center gap-3 bg-[var(--mecf-blueprint-bg)] px-4 py-7 text-center"
            >
              <div className="flex h-10 w-full items-center justify-center">
                <ResilientImage
                  src={item.logo}
                  alt={item.name}
                  className="h-9 w-auto max-w-[7rem] object-contain"
                  fallbackTitle={item.name}
                />
              </div>
              <p className="text-xs leading-snug text-[var(--mecf-chamber-muted)]">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PromotedSupportedBy;
