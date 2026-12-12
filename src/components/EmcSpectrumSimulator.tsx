import { useMemo, useRef, useState } from 'react';

const MIN_LOG = Math.log10(9_000); // 9 kHz
const MAX_LOG = Math.log10(40_000_000_000); // 40 GHz
const SAMPLES = 180;
const W = 800;
const H = 300;
const PAD_L = 48;
const PAD_R = 16;
const PAD_T = 20;
const PAD_B = 34;
const PLOT_W = W - PAD_L - PAD_R;
const PLOT_H = H - PAD_T - PAD_B;
const MIN_DB = 10;
const MAX_DB = 85;

// Illustrative emission peaks only — not measured chamber data. Each is a
// named failure mode so the "diagnostic signature" readout teaches something,
// not just a decorative curve.
const PEAKS = [
  { center: Math.log10(150_000), width: 0.16, amp: 34, note: 'SMPS switching fundamental — conducted-to-radiated coupling near 150 kHz.' },
  { center: Math.log10(24_000_000), width: 0.14, amp: 25, note: 'MCU clock harmonic & unshielded I/O trace resonance near 24 MHz.' },
  { center: Math.log10(148_000_000), width: 0.15, amp: 28, note: 'High-speed differential-pair common-mode spike near 148 MHz.' },
  { center: Math.log10(860_000_000), width: 0.14, amp: 31, note: 'Enclosure seam slot-antenna resonance near 860 MHz.' },
  { center: Math.log10(5_800_000_000), width: 0.15, amp: 34, note: 'RF transceiver harmonic & power-plane cavity mode near 5.8 GHz.' },
];

const PRESETS = [
  { label: '150 kHz · SMPS', log: Math.log10(150_000) },
  { label: '148 MHz · Bus spike', log: Math.log10(148_000_000) },
  { label: '860 MHz · Enclosure', log: Math.log10(860_000_000) },
  { label: '5.8 GHz · RF', log: Math.log10(5_800_000_000) },
];

const FREQ_TICKS = [
  { label: '9 kHz', log: MIN_LOG },
  { label: '1 MHz', log: Math.log10(1_000_000) },
  { label: '30 MHz', log: Math.log10(30_000_000) },
  { label: '1 GHz', log: Math.log10(1_000_000_000) },
  { label: '10 GHz', log: Math.log10(10_000_000_000) },
  { label: '40 GHz', log: MAX_LOG },
];

function formatFreq(hz: number): string {
  if (hz >= 1_000_000_000) return `${(hz / 1_000_000_000).toFixed(hz >= 10_000_000_000 ? 1 : 2)} GHz`;
  if (hz >= 1_000_000) return `${(hz / 1_000_000).toFixed(1)} MHz`;
  return `${Math.round(hz / 1_000)} kHz`;
}

// Stepped CISPR-style quasi-peak reference, illustrative only.
function limitAt(logF: number): number {
  if (logF < Math.log10(30_000_000)) return 54;
  if (logF < Math.log10(230_000_000)) return 40;
  if (logF < Math.log10(1_000_000_000)) return 47;
  return 54;
}

function readAt(logF: number): { rawDb: number; filteredDb: number; limitDb: number; note: string } {
  const baseline = 26 + 3.2 * Math.sin(logF * 9.5) + 2.1 * Math.cos(logF * 21) + 1.4 * Math.sin(logF * 43);

  let peakBoost = 0;
  let note = 'Ambient receiver floor — nominal broadband trace, no dominant source.';
  for (const p of PEAKS) {
    const dist = Math.abs(logF - p.center);
    if (dist < p.width * 2.4) {
      const contribution = p.amp * Math.exp(-(dist * dist) / (2 * p.width * p.width));
      if (contribution > 6) note = p.note;
      peakBoost += contribution;
    }
  }

  const rawDb = Math.min(78, Math.max(18, baseline + peakBoost));
  const attenuation = 16 + 9 * (peakBoost / 34);
  const filteredDb = Math.max(16, rawDb - attenuation);
  return { rawDb, filteredDb, limitDb: limitAt(logF), note };
}

function dbToY(db: number): number {
  const clamped = Math.min(MAX_DB, Math.max(MIN_DB, db));
  return PAD_T + PLOT_H - ((clamped - MIN_DB) / (MAX_DB - MIN_DB)) * PLOT_H;
}

function tToX(t: number): number {
  return PAD_L + t * PLOT_W;
}

interface EmcSpectrumSimulatorProps {
  onBookBenchTime?: () => void;
}

export function EmcSpectrumSimulator({ onBookBenchTime }: EmcSpectrumSimulatorProps) {
  const [t, setT] = useState(0.635); // defaults near the 148 MHz breach so a fail state is visible immediately
  const [filterOn, setFilterOn] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const samples = useMemo(() => {
    const out: Array<{ t: number; logF: number; rawDb: number; filteredDb: number; limitDb: number }> = [];
    for (let i = 0; i <= SAMPLES; i++) {
      const st = i / SAMPLES;
      const logF = MIN_LOG + st * (MAX_LOG - MIN_LOG);
      const r = readAt(logF);
      out.push({ t: st, logF, rawDb: r.rawDb, filteredDb: r.filteredDb, limitDb: r.limitDb });
    }
    return out;
  }, []);

  const { tracePath, limitPath } = useMemo(() => {
    let trace = '';
    let limit = '';
    samples.forEach((s, idx) => {
      const x = tToX(s.t).toFixed(1);
      const yTrace = dbToY(filterOn ? s.filteredDb : s.rawDb).toFixed(1);
      const yLimit = dbToY(s.limitDb).toFixed(1);
      trace += `${idx === 0 ? 'M' : 'L'}${x},${yTrace} `;
      limit += `${idx === 0 ? 'M' : 'L'}${x},${yLimit} `;
    });
    return { tracePath: trace.trim(), limitPath: limit.trim() };
  }, [samples, filterOn]);

  const currentLogF = MIN_LOG + t * (MAX_LOG - MIN_LOG);
  const currentFreqHz = Math.pow(10, currentLogF);
  const reading = useMemo(() => readAt(currentLogF), [currentLogF]);
  const activeDb = filterOn ? reading.filteredDb : reading.rawDb;
  const margin = reading.limitDb - activeDb;
  const passing = margin >= 0;
  const markerX = tToX(t);
  const markerY = dbToY(activeDb);

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.type === 'pointermove' && e.buttons !== 1) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    setT(Math.min(1, Math.max(0, (relX - PAD_L) / PLOT_W)));
  };

  return (
    <div className="rounded-xl border border-[var(--mecf-chamber-line)] bg-[var(--mecf-chamber-raised)] p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--mecf-chamber-muted)]">
            Interactive Preview &middot; 9 kHz &ndash; 40 GHz
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-[var(--mecf-chamber-text)]">
            EMC emission spectrum simulator
          </p>
        </div>
        <span className="rounded-full border border-[var(--mecf-amber-bright)]/50 bg-[var(--mecf-amber-bright)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--mecf-amber-bright)]">
          Illustrative simulation &mdash; not real chamber test data
        </span>
      </div>

      <div className="relative mt-6 overflow-hidden rounded-lg bg-[var(--mecf-chamber)]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          onPointerDown={handlePointer}
          onPointerMove={handlePointer}
          className="block h-auto w-full cursor-crosshair select-none"
          role="img"
          aria-label="Illustrative emission level across frequency, with a stepped reference limit line"
        >
          {[20, 40, 60, 80].map((db) => (
            <g key={db}>
              <line x1={PAD_L} y1={dbToY(db)} x2={W - PAD_R} y2={dbToY(db)} stroke="var(--mecf-chamber-line)" strokeWidth={1} />
              <text x={PAD_L - 8} y={dbToY(db) + 4} textAnchor="end" fontSize="11" fill="var(--mecf-chamber-muted)" fontFamily="var(--font-mono)">
                {db}
              </text>
            </g>
          ))}
          {FREQ_TICKS.map((tick) => {
            const x = tToX((tick.log - MIN_LOG) / (MAX_LOG - MIN_LOG));
            return (
              <g key={tick.label}>
                <line x1={x} y1={PAD_T} x2={x} y2={PAD_T + PLOT_H} stroke="var(--mecf-chamber-line)" strokeWidth={1} />
                <text x={x} y={H - 10} textAnchor="middle" fontSize="11" fill="var(--mecf-chamber-muted)" fontFamily="var(--font-mono)">
                  {tick.label}
                </text>
              </g>
            );
          })}

          <path d={limitPath} fill="none" stroke="var(--mecf-amber-bright)" strokeWidth={2} strokeDasharray="7 6" />
          <path d={tracePath} fill="none" stroke="var(--mecf-cyan)" strokeWidth={2.4} strokeLinejoin="round" style={{ transition: 'd 50ms linear' }} />

          <line x1={markerX} y1={PAD_T} x2={markerX} y2={PAD_T + PLOT_H} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={1} />
          <circle cx={markerX} cy={markerY} r={6} fill={passing ? 'var(--mecf-cyan)' : '#F08A6C'} style={{ transition: 'cy 120ms ease, fill 200ms ease' }} />
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-[var(--mecf-amber-bright)]">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[var(--mecf-amber-bright)]" />
            CISPR reference limit
          </span>
          <span className="flex items-center gap-1.5 text-[var(--mecf-cyan)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--mecf-cyan)]" />
            Measured trace (dB&micro;V/m)
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--mecf-chamber-muted)]">RBW 120 kHz &middot; Quasi-Peak</span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--mecf-chamber-muted)]">
            <label htmlFor="emc-freq-slider">Drag receiver frequency probe</label>
            <span className="text-[var(--mecf-cyan)]">{formatFreq(currentFreqHz)}</span>
          </div>
          <input
            id="emc-freq-slider"
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={t}
            onChange={(e) => setT(Number(e.target.value))}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--mecf-chamber-line)]"
            style={{ accentColor: 'var(--mecf-cyan)' }}
            aria-valuetext={formatFreq(currentFreqHz)}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setT((preset.log - MIN_LOG) / (MAX_LOG - MIN_LOG))}
                className="rounded-md border border-[var(--mecf-chamber-line)] px-2.5 py-1 font-mono text-[11px] text-[var(--mecf-chamber-muted)] transition-colors hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-cyan)]"
              >
                Jump: {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={filterOn}
            onClick={() => setFilterOn((v) => !v)}
            className={`mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
              filterOn
                ? 'border-[var(--mecf-cyan)] bg-[var(--mecf-cyan)]/15 text-[var(--mecf-cyan)]'
                : 'border-[#F08A6C]/50 bg-[#F08A6C]/10 text-[#F08A6C]'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${filterOn ? 'bg-[var(--mecf-cyan)]' : 'bg-[#F08A6C]'}`} />
            EMI Filter + Shielding: {filterOn ? 'On' : 'Off'}
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--mecf-chamber-muted)]">
                Live probe telemetry
              </span>
              <span
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold ${
                  passing ? 'border border-[var(--mecf-cyan)]/40 bg-[var(--mecf-cyan)]/10 text-[var(--mecf-cyan)]' : 'border border-[#F08A6C]/40 bg-[#F08A6C]/10 text-[#F08A6C]'
                }`}
              >
                {passing ? 'PASS' : 'FAIL · OVER LIMIT'}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[var(--mecf-chamber)] p-3">
                <p className="font-mono text-[10px] text-[var(--mecf-chamber-muted)]">MARGIN TO LIMIT</p>
                <p className={`mt-1 font-mono text-base font-semibold tabular-nums ${passing ? 'text-[var(--mecf-cyan)]' : 'text-[#F08A6C]'}`}>
                  {margin >= 0 ? '+' : '−'}
                  {Math.abs(margin).toFixed(1)} dB
                </p>
              </div>
              <div className="rounded-lg bg-[var(--mecf-chamber)] p-3">
                <p className="font-mono text-[10px] text-[var(--mecf-chamber-muted)]">CISPR THRESHOLD</p>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[var(--mecf-amber-bright)]">
                  {reading.limitDb.toFixed(0)} dB&micro;V/m
                </p>
              </div>
            </div>
            <div className="mt-2 rounded-lg bg-[var(--mecf-chamber)] p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--mecf-chamber-muted)]">Diagnostic signature</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--mecf-chamber-text)]">{reading.note}</p>
            </div>
          </div>

          <div className="border-t border-[var(--mecf-chamber-line)] pt-3">
            <p className="text-[11px] leading-relaxed text-[var(--mecf-chamber-muted)]">
              Educational model illustrating how pre-compliance debugging with Cyronics resolves
              peaks before a TÜV Rheinland 10m chamber run.
            </p>
            {onBookBenchTime && (
              <button
                type="button"
                onClick={onBookBenchTime}
                className="mt-3 w-full rounded-lg bg-[#9B5539] py-2.5 text-center font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#C98A65] cursor-pointer"
              >
                Book Pre-Compliance Bench Time
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
