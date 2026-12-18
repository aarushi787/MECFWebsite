import { ResilientImage } from '../ResilientImage';
import type { ConsortiumPartner } from '../../data/partnersContent';

interface PartnerLogoProps {
  partner: ConsortiumPartner;
  /** Sizing classes for the framed box, e.g. "h-12 w-16". */
  className?: string;
}

/**
 * Official logo in a neutral white frame. Colours and proportions are preserved; the
 * per-logo scale only evens out transparent padding baked into the source PNGs.
 */
export function PartnerLogo({ partner, className = 'h-16 w-24' }: PartnerLogoProps) {
  return (
    <span
      className={`flex flex-none items-center justify-center overflow-hidden rounded-md border border-[var(--lab-border)] bg-white ${className}`}
    >
      <span
        className="flex h-full w-full items-center justify-center"
        style={{ transform: `scale(${partner.logoScale})` }}
      >
        <ResilientImage
          src={partner.logo}
          alt={`${partner.name} logo`}
          fallbackTitle={partner.name}
          className="max-h-[78%] max-w-[78%] object-contain"
        />
      </span>
    </span>
  );
}
