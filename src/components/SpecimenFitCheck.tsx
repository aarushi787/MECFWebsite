import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { navigate } from '../router';

/**
 * Verified 10 m Semi-Anechoic Chamber turntable limits (from servicesContent.ts STAGE_FOUR_SPECS):
 *   Turntable: 3 m, 3,000 kg load
 */
const TURNTABLE_CONFIG = {
  labSlug: 'emi-emc',
  diameterM: 3.0,
  fitDiagonalLimitM: 2.7,
  maxLoadKg: 3000,
  fitLoadLimitKg: 2700,
} as const;

type Unit = 'mm' | 'm';
type FitStatus = 'empty' | 'fits' | 'verify' | 'custom';

interface SpecimenPreset {
  label: string;
  widthMm: number;
  depthMm: number;
  heightMm: number;
  weightKg: number;
}

const PRESETS: readonly SpecimenPreset[] = [
  { label: 'Desktop Unit', widthMm: 450, depthMm: 350, heightMm: 200, weightKg: 12 },
  { label: '19" Rack', widthMm: 600, depthMm: 800, heightMm: 2000, weightKg: 420 },
  { label: 'EV Charger', widthMm: 780, depthMm: 620, heightMm: 1850, weightKg: 260 },
];

export interface SpecimenFitResult {
  widthMm: number;
  depthMm: number;
  heightMm: number | null;
  weightKg: number;
  diagonalM: number;
  loadPct: number;
  fit: Exclude<FitStatus, 'empty'>;
}

interface SpecimenFitCheckProps {
  onBookSlot?: (queryString: string, summaryNote: string, result: SpecimenFitResult) => void;
}

function parsePositive(value: string): number | null {
  const n = Number(value.trim());
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function toDisplay(mm: number, unit: Unit): string {
  return unit === 'mm' ? String(Math.round(mm)) : (mm / 1000).toFixed(2);
}

export function SpecimenFitCheck({ onBookSlot }: SpecimenFitCheckProps) {
  const [unit, setUnit] = useState<Unit>('mm');
  const [widthInput, setWidthInput] = useState<string>('600');
  const [depthInput, setDepthInput] = useState<string>('800');
  const [heightInput, setHeightInput] = useState<string>('2000');
  const [weightInput, setWeightInput] = useState<string>('420');

  const computed = useMemo(() => {
    const rawW = parsePositive(widthInput);
    const rawD = parsePositive(depthInput);
    const rawH = parsePositive(heightInput);
    const rawKg = parsePositive(weightInput);

    const widthM = rawW === null ? 0 : unit === 'mm' ? rawW / 1000 : rawW;
    const depthM = rawD === null ? 0 : unit === 'mm' ? rawD / 1000 : rawD;
    const heightMm = rawH === null ? null : unit === 'mm' ? Math.round(rawH) : Math.round(rawH * 1000);
    const weightKg = rawKg ?? 0;

    const hasDimensions = rawW !== null && rawD !== null;
    const hasWeight = rawKg !== null;

    if (!hasDimensions && !hasWeight) {
      return {
        status: 'empty' as FitStatus,
        widthM,
        depthM,
        widthMm: 0,
        depthMm: 0,
        heightMm,
        weightKg: 0,
        diagonalM: 0,
        loadPct: 0,
      };
    }

    const diagonalM = hasDimensions ? Math.sqrt(widthM ** 2 + depthM ** 2) : 0;
    const loadPct = hasWeight ? (weightKg / TURNTABLE_CONFIG.maxLoadKg) * 100 : 0;

    let status: FitStatus = 'fits';
    if (diagonalM > TURNTABLE_CONFIG.diameterM || weightKg > TURNTABLE_CONFIG.maxLoadKg) {
      status = 'custom';
    } else if (
      diagonalM > TURNTABLE_CONFIG.fitDiagonalLimitM ||
      weightKg > TURNTABLE_CONFIG.fitLoadLimitKg
    ) {
      status = 'verify';
    }

    return {
      status,
      widthM,
      depthM,
      widthMm: Math.round(widthM * 1000),
      depthMm: Math.round(depthM * 1000),
      heightMm,
      weightKg,
      diagonalM,
      loadPct,
    };
  }, [unit, widthInput, depthInput, heightInput, weightInput]);

  const switchUnit = (nextUnit: Unit) => {
    if (nextUnit === unit) return;
    const factor = nextUnit === 'm' ? 0.001 : 1000;
    const convert = (val: string) => {
      const n = Number(val.trim());
      if (!val.trim() || !Number.isFinite(n) || n <= 0) return val;
      return nextUnit === 'm' ? (n * factor).toFixed(2) : String(Math.round(n * factor));
    };
    setWidthInput(convert);
    setDepthInput(convert);
    setHeightInput(convert);
    setUnit(nextUnit);
  };

  const applyPreset = (preset: SpecimenPreset) => {
    setWidthInput(toDisplay(preset.widthMm, unit));
    setDepthInput(toDisplay(preset.depthMm, unit));
    setHeightInput(toDisplay(preset.heightMm, unit));
    setWeightInput(String(preset.weightKg));
  };

  // SVG turntable geometry (viewBox 360x360, center 180,180, Ø 3.0 m circle radius = 128px)
  const cx = 180;
  const cy = 180;
  const radiusPx = 128;
  const pxPerMeter = (radiusPx * 2) / TURNTABLE_CONFIG.diameterM;

  // Clamp rendered footprint gracefully so oversized specimens remain legible inside the schematic
  const rawRectW = computed.widthM * pxPerMeter;
  const rawRectH = computed.depthM * pxPerMeter;
  const maxVisualDim = radiusPx * 2.25;
  const clampFactor =
    Math.max(rawRectW, rawRectH) > maxVisualDim ? maxVisualDim / Math.max(rawRectW, rawRectH) : 1;
  const rectW = Math.max(rawRectW * clampFactor, 0);
  const rectH = Math.max(rawRectH * clampFactor, 0);
  const rectX = cx - rectW / 2;
  const rectY = cy - rectH / 2;

  const isOversized = computed.status === 'custom';
  const isVerify = computed.status === 'verify';
  const strokeColor =
    isVerify ? 'var(--accent-copper)' : 'var(--ink-primary)';

  const handleBookClick = () => {
    const fitParam: Exclude<FitStatus, 'empty'> =
      computed.status === 'empty' ? 'verify' : computed.status;
    const params = new URLSearchParams({
      lab: TURNTABLE_CONFIG.labSlug,
      w: String(computed.widthMm || ''),
      d: String(computed.depthMm || ''),
      h: computed.heightMm ? String(computed.heightMm) : '',
      kg: computed.weightKg ? String(computed.weightKg) : '',
      fit: fitParam,
    });

    const parts = [
      `EMI/EMC Chamber (${TURNTABLE_CONFIG.diameterM.toFixed(1)} m turntable)`,
      computed.widthMm && computed.depthMm
        ? `Footprint: ${computed.widthMm} × ${computed.depthMm} mm (diagonal ${computed.diagonalM.toFixed(2)} m)`
        : null,
      computed.heightMm ? `Height: ${computed.heightMm} mm (confirm clearance with lab)` : null,
      computed.weightKg ? `Weight: ${computed.weightKg} kg (${computed.loadPct.toFixed(0)}% load)` : null,
      `Fit check: ${
        fitParam === 'fits'
          ? 'Fits 3 m turntable'
          : fitParam === 'verify'
            ? 'Verify clearance'
            : 'Custom setup needed'
      }`,
    ].filter(Boolean);

    const summaryNote = parts.join(' | ');
    const queryString = params.toString();

    if (onBookSlot) {
      onBookSlot(queryString, summaryNote, {
        widthMm: computed.widthMm,
        depthMm: computed.depthMm,
        heightMm: computed.heightMm,
        weightKg: computed.weightKg,
        diagonalM: computed.diagonalM,
        loadPct: computed.loadPct,
        fit: fitParam,
      });
    } else {
      navigate(`contact?${queryString}`);
    }
  };

  return (
    <section
      id="specimen-fit-check"
      aria-label="Specimen size and load fit check for the 3 m turntable"
      className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-20 lg:py-24"
    >
      <div className="page-container">
        <div className="grid grid-cols-12 gap-x-6 gap-y-12 lg:items-center lg:gap-x-8">
          {/* Left: Live 1px vector turntable schematic */}
          <div className="col-span-12 flex flex-col items-center justify-center bg-[var(--canvas-inset)] p-8 lg:col-span-5 lg:p-10">
            <svg
              viewBox="0 0 360 360"
              className="aspect-square w-full max-w-[340px]"
              role="img"
              aria-label={`Turntable schematic showing 3.0 m diameter circle and specimen footprint ${
                computed.widthMm && computed.depthMm
                  ? `${computed.widthMm} by ${computed.depthMm} mm`
                  : 'not entered'
              }`}
            >
              {/* Subtle reference axes */}
              <line x1={cx - radiusPx - 14} y1={cy} x2={cx + radiusPx + 14} y2={cy} stroke="#E5E5E0" strokeWidth="1" />
              <line x1={cx} y1={cy - radiusPx - 14} x2={cx} y2={cy + radiusPx + 14} stroke="#E5E5E0" strokeWidth="1" />

              {/* Inner 2.70 m safe-margin guide ring */}
              <circle
                cx={cx}
                cy={cy}
                r={radiusPx * (TURNTABLE_CONFIG.fitDiagonalLimitM / TURNTABLE_CONFIG.diameterM)}
                fill="none"
                stroke="#E5E5E0"
                strokeWidth="1"
                strokeDasharray="3 5"
              />

              {/* Outer 3.00 m turntable perimeter */}
              <circle
                cx={cx}
                cy={cy}
                r={radiusPx}
                fill="#FFFFFF"
                stroke="#0B162C"
                strokeWidth="1.25"
              />

              {/* Specimen wireframe footprint */}
              {rectW > 0 && rectH > 0 && (
                <g className="transition-all duration-300 motion-reduce:transition-none">
                  <rect
                    x={rectX}
                    y={rectY}
                    width={rectW}
                    height={rectH}
                    fill={
                      computed.status === 'fits'
                        ? 'rgba(47, 111, 82, 0.08)'
                        : isVerify
                          ? 'rgba(216, 138, 69, 0.10)'
                          : 'rgba(11, 22, 44, 0.06)'
                    }
                    stroke={strokeColor}
                    strokeWidth="1.5"
                    strokeDasharray={isOversized ? '5 4' : undefined}
                  />
                  {/* Rotating corner diagonal line */}
                  <line
                    x1={rectX}
                    y1={rectY + rectH}
                    x2={rectX + rectW}
                    y2={rectY}
                    stroke={strokeColor}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle cx={cx} cy={cy} r="2.5" fill={strokeColor} />
                </g>
              )}

              {/* Diameter label */}
              <text
                x={cx}
                y={cy - radiusPx - 20}
                textAnchor="middle"
                fill="#0B162C"
                fontFamily="monospace"
                fontSize="11"
                letterSpacing="1.2"
              >
                Ø 3.0 m TURNTABLE · 3,000 kg MAX
              </text>

              {/* Corner diagonal readout */}
              {computed.diagonalM > 0 && (
                <text
                  x={cx}
                  y={cy + radiusPx + 26}
                  textAnchor="middle"
                  fill="#52525B"
                  fontFamily="monospace"
                  fontSize="10.5"
                  letterSpacing="0.8"
                >
                  √(W² + D²) = {computed.diagonalM.toFixed(2)} m
                </text>
              )}
            </svg>
          </div>

          {/* Right: Controls, readouts & booking handoff */}
          <div className="col-span-12 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]">
              Specimen fit check
            </p>
            <h2 className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] md:text-4xl">
              Will your hardware fit the chamber?
            </h2>

            {/* Preset links + unit toggle */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--ink-muted)]">
                {PRESETS.map((preset, idx) => (
                  <span key={preset.label} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className="cursor-pointer font-medium text-[var(--ink-primary)] underline decoration-[var(--border-hairline)] underline-offset-4 transition-colors hover:text-[var(--accent-copper-ink)] hover:decoration-[var(--accent-copper)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-copper-ink)]"
                    >
                      {preset.label}
                    </button>
                  </span>
                ))}
              </div>

              <div role="group" aria-label="Dimension unit" className="inline-flex items-center gap-3 font-mono text-xs">
                {(['mm', 'm'] as const).map((u, idx) => (
                  <span key={u} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span className="text-[var(--border-hairline)]" aria-hidden="true">
                        |
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => switchUnit(u)}
                      aria-pressed={unit === u}
                      className={`cursor-pointer pb-0.5 uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-copper-ink)] ${
                        unit === u
                          ? 'border-b-2 border-[var(--accent-copper)] font-semibold text-[var(--ink-primary)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {u}
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Underline-only inputs */}
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-6">
              <div className="sm:w-[calc(50%-1.25rem)]">
                <label
                  htmlFor="fit-width"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                >
                  Width ({unit})
                </label>
                <input
                  id="fit-width"
                  type="number"
                  min="0"
                  step={unit === 'mm' ? '1' : '0.01'}
                  inputMode="decimal"
                  value={widthInput}
                  onChange={(e) => setWidthInput(e.target.value)}
                  placeholder={unit === 'mm' ? 'e.g. 600' : 'e.g. 0.60'}
                  className="mt-2 w-full border-0 border-b border-[var(--border-hairline)] bg-transparent pb-2.5 text-lg font-medium text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-copper-ink)]"
                />
              </div>

              <div className="sm:w-[calc(50%-1.25rem)]">
                <label
                  htmlFor="fit-depth"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                >
                  Depth ({unit})
                </label>
                <input
                  id="fit-depth"
                  type="number"
                  min="0"
                  step={unit === 'mm' ? '1' : '0.01'}
                  inputMode="decimal"
                  value={depthInput}
                  onChange={(e) => setDepthInput(e.target.value)}
                  placeholder={unit === 'mm' ? 'e.g. 800' : 'e.g. 0.80'}
                  className="mt-2 w-full border-0 border-b border-[var(--border-hairline)] bg-transparent pb-2.5 text-lg font-medium text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-copper-ink)]"
                />
              </div>

              <div className="sm:w-[calc(50%-1.25rem)]">
                <label
                  htmlFor="fit-height"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                >
                  Height ({unit}) · <span className="normal-case tracking-normal">confirm clearance with lab</span>
                </label>
                <input
                  id="fit-height"
                  type="number"
                  min="0"
                  step={unit === 'mm' ? '1' : '0.01'}
                  inputMode="decimal"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  placeholder={unit === 'mm' ? 'Optional' : 'Optional'}
                  className="mt-2 w-full border-0 border-b border-[var(--border-hairline)] bg-transparent pb-2.5 text-lg font-medium text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-copper-ink)]"
                />
              </div>

              <div className="sm:w-[calc(50%-1.25rem)]">
                <label
                  htmlFor="fit-weight"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                >
                  Weight (kg)
                </label>
                <input
                  id="fit-weight"
                  type="number"
                  min="0"
                  step="1"
                  inputMode="decimal"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  placeholder="e.g. 420"
                  className="mt-2 w-full border-0 border-b border-[var(--border-hairline)] bg-transparent pb-2.5 text-lg font-medium text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-copper-ink)]"
                />
              </div>
            </div>

            {/* Compact monospace readouts */}
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 border-t border-[var(--border-hairline)] pt-5 font-mono text-xs text-[var(--ink-muted)]">
              <span>
                Corner diagonal:{' '}
                <strong className="text-[var(--ink-primary)]">
                  {computed.diagonalM > 0 ? `${computed.diagonalM.toFixed(2)} m` : '—'}
                </strong>{' '}
                / {TURNTABLE_CONFIG.diameterM.toFixed(2)} m
              </span>
              <span>
                Load utilisation:{' '}
                <strong className="text-[var(--ink-primary)]">
                  {computed.weightKg > 0 ? `${computed.loadPct.toFixed(0)}%` : '—'}
                </strong>{' '}
                / {TURNTABLE_CONFIG.maxLoadKg.toLocaleString('en-IN')} kg
              </span>
            </div>

            {/* Calm status pill readout */}
            <div className="mt-6 flex flex-wrap items-center gap-6" aria-live="polite">
              {computed.status === 'empty' && (
                <span className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-muted)]" aria-hidden="true" />
                  Enter dimensions &amp; weight
                </span>
              )}
              {computed.status === 'fits' && (
                <span className="inline-flex items-center gap-2 border border-[var(--ink-primary)] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]" aria-hidden="true" />
                  Fits 3 m turntable
                </span>
              )}
              {computed.status === 'verify' && (
                <span className="inline-flex items-center gap-2 bg-[var(--canvas-inset)] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-copper-ink)] border border-[var(--accent-copper)]/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-copper-ink)]" aria-hidden="true" />
                  Verify clearance
                </span>
              )}
              {computed.status === 'custom' && (
                <span className="inline-flex items-center gap-2 border border-[var(--ink-primary)] px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-primary)]" aria-hidden="true" />
                  Custom setup needed
                </span>
              )}

              <button
                type="button"
                onClick={handleBookClick}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-md bg-[var(--accent-copper)] px-6 text-sm font-semibold text-[var(--ink-primary)] transition-[filter] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]"
              >
                Book a test slot
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[var(--ink-muted)]">
              Turntable check only — confirm chamber door clearance, cable routing, and test-rig height with the lab desk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
