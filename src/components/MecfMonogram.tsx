interface MecfMonogramProps {
  className?: string;
  /** 'ink' for light backgrounds (Navbar), 'light' for dark backgrounds (Footer). */
  variant?: 'ink' | 'light';
}

/**
 * The actual MECF emblem: a navy pillar, ring node and horizon arc, flanked
 * by three ascending saffron PCB traces on the left and three ascending
 * green PCB traces on the right.
 */
export function MecfMonogram({ className, variant = 'ink' }: MecfMonogramProps) {
  const navy = variant === 'light' ? 'var(--canvas)' : 'var(--ink-primary)';
  const saffron = '#E67E22';
  const green = '#009B4D';

  return (
    <svg viewBox="0 0 160 132" className={className} role="img" aria-label="MECF">
      <g fill="none" stroke={saffron} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 44 106 L 44 74 L 35 65 L 35 34" />
        <path d="M 55 104 L 55 68 L 46 59 L 46 21" />
        <path d="M 66 102 L 66 61 L 57 52 L 57 9" />
      </g>
      <g fill={saffron}>
        <circle cx="35" cy="34" r="4.5" />
        <circle cx="46" cy="21" r="4.5" />
        <circle cx="57" cy="9" r="4.5" />
      </g>

      <g fill="none" stroke={green} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 116 106 L 116 74 L 125 65 L 125 34" />
        <path d="M 105 104 L 105 68 L 114 59 L 114 21" />
        <path d="M 94 102 L 94 61 L 103 52 L 103 9" />
      </g>
      <g fill={green}>
        <circle cx="125" cy="34" r="4.5" />
        <circle cx="114" cy="21" r="4.5" />
        <circle cx="103" cy="9" r="4.5" />
      </g>

      <circle cx="80" cy="25" r="14" fill="none" stroke={navy} strokeWidth="7.5" />
      <line x1="80" y1="39" x2="80" y2="101" stroke={navy} strokeWidth="4.5" />
      <path d="M 14 114 Q 80 91 146 114 Q 80 101 14 114 Z" fill={navy} />
    </svg>
  );
}
