const LABELS: readonly (readonly string[])[] = [
  ['TÜV', 'Rheinland'],
  ['Cyronics'],
  ['3D', 'Engineering'],
  ['MCCIA'],
  ['MeitY &', 'Govt. of', 'Maharashtra'],
];
const NODE_X = [60, 150, 240, 330, 420] as const;

/** Monochrome diagram echoing the homepage tree: the MECF hub above its five partners. Decorative, with a text alternative. */
export function ConsortiumEmblem() {
  return (
    <figure className="m-0">
      <div className="rounded-lg border border-[color-mix(in_srgb,var(--brand-green)_16%,transparent)] bg-white p-4 sm:p-6">
        <svg
          viewBox="0 0 480 256"
          role="img"
          aria-label="Diagram: MECF at the centre, connected to five partners: TÜV Rheinland, Cyronics, 3D Engineering, MCCIA, and MeitY with the Government of Maharashtra."
          className="h-auto w-full"
        >
          <g fill="none" stroke="var(--line-strong)" strokeWidth="1.25">
            <path d="M240 78 V122" />
            <path d="M60 122 H420" />
            {NODE_X.map((x) => (
              <path key={x} d={`M${x} 122 V158`} />
            ))}
          </g>
          <circle cx="240" cy="44" r="34" fill="white" stroke="var(--ink-primary)" strokeWidth="1.5" />
          <text x="240" y="49" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink-primary)" fontFamily="var(--font-sans)">
            MECF
          </text>
          {NODE_X.map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="122" r="3.5" fill="white" stroke="var(--brand-green)" strokeWidth="1.25" />
              <rect x={x - 41} y="158" width="82" height="84" rx="6" fill="white" stroke="color-mix(in srgb, var(--brand-green) 30%, transparent)" />
              {LABELS[i].map((line, row) => (
                <text
                  key={line}
                  x={x}
                  y={200 - (LABELS[i].length - 1) * 8 + row * 16}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="600"
                  fill="var(--ink-primary)"
                  fontFamily="var(--font-sans)"
                >
                  {line}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
        The MECF consortium · one facility, five partners
      </figcaption>
    </figure>
  );
}
