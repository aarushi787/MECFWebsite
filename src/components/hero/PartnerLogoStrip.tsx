import { OPERATED_AND_SUPPORTED_BY } from '../../data/konkData';
import { ResilientImage } from '../ResilientImage';

/** The five operating partners and institutional backers, as a quiet logo row directly beneath the hero image. */
export function PartnerLogoStrip() {
  return (
    <div className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-8 md:py-10">
      <div className="page-container">
        <p className="m-0 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Operated and supported by
        </p>
        <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 md:grid-cols-5 md:gap-4 lg:gap-6">
          {OPERATED_AND_SUPPORTED_BY.map((partner) => (
            <li
              key={partner.id}
              className="flex h-28 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:border-[var(--line-strong)] hover:shadow-[0_8px_20px_-12px_color-mix(in_srgb,var(--ink-primary)_30%,transparent)] last:col-span-2 sm:last:col-span-1 md:h-32 md:p-5"
            >
              <ResilientImage
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                fallbackTitle={partner.name}
                className="max-h-14 w-auto max-w-full object-contain md:max-h-16"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
