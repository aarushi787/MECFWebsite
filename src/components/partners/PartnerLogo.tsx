import { ResilientImage } from '../ResilientImage';
import type { ConsortiumPartner } from '../../data/partnersContent';

interface PartnerLogoProps {
  partner: ConsortiumPartner;
  /** Sizing classes for the logo area, e.g. "h-12 w-16". */
  className?: string;
  /** Left-align the artwork so it lines up with text beside or below it. */
  isStartAligned?: boolean;
}

/**
 * Official logo set directly on the page surface, with no frame. Colours and proportions are preserved;
 * the per-logo scale only evens out transparent padding baked into the source PNGs.
 */
export function PartnerLogo({ partner, className = 'h-16 w-24', isStartAligned = false }: PartnerLogoProps) {
  return (
    // The pale gold Ashoka emblem needs a darker ground than white to read.
    <span className={`flex flex-none items-center overflow-hidden ${partner.id === 'meity' ? 'rounded-md bg-[color-mix(in_srgb,var(--brand-green)_55%,var(--ink-primary))]' : ''} ${isStartAligned ? 'justify-start' : 'justify-center'} ${className}`}>
      <span
        className={`flex h-full w-full items-center ${partner.id === 'meity' ? '' : 'mix-blend-multiply'} ${isStartAligned ? 'justify-start' : 'justify-center'}`}
        style={{ transform: `scale(${partner.logoScale})`, transformOrigin: isStartAligned ? 'left center' : 'center' }}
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
