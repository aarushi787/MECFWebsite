/** Faint circuit linework echoing the hero photograph. Decorative only: very low opacity, never intercepts input. */
export function CircuitTraceDecor() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-[var(--brand-green)] opacity-[0.05]"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 90 H240 L290 140 H520 L560 100 H760" />
        <path d="M0 150 H170 L220 200 H400" />
        <path d="M1200 70 H980 L930 120 H760" />
        <path d="M1200 250 H1010 L960 300 H700 L660 340 H500" />
        <path d="M0 320 H210 L260 270 H420" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="760" cy="100" r="5" />
        <circle cx="760" cy="120" r="5" />
        <circle cx="400" cy="200" r="5" />
        <circle cx="420" cy="270" r="5" />
        <circle cx="500" cy="340" r="5" />
      </g>
    </svg>
  );
}
