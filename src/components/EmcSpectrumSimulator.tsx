import { useMemo, useRef, useState } from 'react';
import { Calendar, CheckCircle2, Info, XCircle } from 'lucide-react';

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

const FREQ_JUMPS = [
  { label: '150 kHz · SMPS', log: Math.log10(150_000) },
  { label: '148 MHz · Bus spike', log: Math.log10(148_000_000) },
  { label: '860 MHz · Enclosure', log: Math.log10(860_000_000) },
  { label: '5.8 GHz · RF', log: Math.log10(5_800_000_000) },
];

// Flat, illustrative reference lines only — not the official limit for any
// standard. Real limits depend on band, detector, distance and test setup.
const STANDARD_PRESETS = [
  { id: 'cispr32b', label: 'CISPR 32 Class B', limitDb: 40 },
  { id: 'cispr25', label: 'CISPR 25 Automotive', limitDb: 46 },
  { id: 'milstd461', label: 'MIL-STD-461 RE102', limitDb: 54 },
] as const;

const TIME_RANGES = ['1 Hour', '6 Hours', '24 Hours', '7 Days', 'Custom'] as const;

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

function readAt(logF: number): { rawDb: number; filteredDb: number; note: string } {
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
  return { rawDb, filteredDb, note };
}

function dbToY(db: number): number {
  const clamped = Math.min(MAX_DB, Math.max(MIN_DB, db));
  return PAD_T + PLOT_H - ((clamped - MIN_DB) / (MAX_DB - MIN_DB)) * PLOT_H;
}

function tToX(t: number): number {
  return PAD_L + t * PLOT_W;
}

interface EmcSpectrumSimulatorProps {
  chamberName?: string;
  onBookBenchTime?: (note: string) => void;
}

export function EmcSpectrumSimulator({ chamberName, onBookBenchTime }: EmcSpectrumSimulatorProps) {
  const [t, setT] = useState(0.635); // defaults near the 148 MHz breach so a fail state is visible immediately
  const [filterOn, setFilterOn] = useState(false);
  const [presetId, setPresetId] = useState<(typeof STANDARD_PRESETS)[number]['id']>('cispr32b');
  const [timeRange, setTimeRange] = useState<(typeof TIME_RANGES)[number]>('1 Hour');
  const [showTooltip, setShowTooltip] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const activePreset = STANDARD_PRESETS.find((p) => p.id === presetId) ?? STANDARD_PRESETS[0];
  const limitDb = activePreset.limitDb;

  const samples = useMemo(() => {
    const out: Array<{ t: number; rawDb: number; filteredDb: number }> = [];
    for (let i = 0; i <= SAMPLES; i++) {
      const st = i / SAMPLES;
      const logF = MIN_LOG + st * (MAX_LOG - MIN_LOG);
      const r = readAt(logF);
      out.push({ t: st, rawDb: r.rawDb, filteredDb: r.filteredDb });
    }
    return out;
  }, []);

  const tracePath = useMemo(() => {
    let trace = '';
    samples.forEach((s, idx) => {
      const x = tToX(s.t).toFixed(1);
      const yTrace = dbToY(filterOn ? s.filteredDb : s.rawDb).toFixed(1);
      trace += `${idx === 0 ? 'M' : 'L'}${x},${yTrace} `;
    });
    return trace.trim();
  }, [samples, filterOn]);

  const limitY = dbToY(limitDb);

  const currentLogF = MIN_LOG + t * (MAX_LOG - MIN_LOG);
  const currentFreqHz = Math.pow(10, currentLogF);
  const reading = useMemo(() => readAt(currentLogF), [currentLogF]);
  const activeDb = filterOn ? reading.filteredDb : reading.rawDb;
  const margin = limitDb - activeDb;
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
    setShowTooltip(true);
  };

  const noteText = `EMC Pre-Compliance Bench Time — ${chamberName ?? 'EMC chamber'} · Probe ${formatFreq(
    currentFreqHz
  )} · Reference ${activePreset.label} (illustrative) · EMI filter ${filterOn ? 'ON' : 'OFF'} · ${
    passing ? 'PASS' : 'FAIL'
  } margin ${margin >= 0 ? '+' : '−'}${Math.abs(margin).toFixed(1)} dB · ${reading.note}`;

  const tooltipLeftPct = (markerX / W) * 100;
  const tooltipTopPct = (markerY / H) * 100;

  return (
    <div className="border border-[var(--mecf-blueprint-border)] bg-white p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-[var(--mecf-muted)]">
            Interactive preview, 9 kHz to 40 GHz
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-[var(--mecf-ink)]">
            EMC emission spectrum simulator
          </p>
        </div>
        <span
          className="border px-3 py-1 text-[11px] font-medium"
          style={{ borderColor: 'var(--mecf-amber)', backgroundColor: '#FFFBEB', color: '#B45309' }}
        >
          Illustrative simulation, not real chamber test data
        </span>
      </div>

      {/* Standard preset selector */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label htmlFor="emc-preset" className="text-xs font-medium text-[var(--mecf-muted)]">
          Standard preset
        </label>
        <select
          id="emc-preset"
          value={presetId}
          onChange={(e) => setPresetId(e.target.value as (typeof STANDARD_PRESETS)[number]['id'])}
          className="min-h-[36px] border border-[var(--mecf-blueprint-border)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--mecf-ink)] focus:border-[var(--mecf-blueprint-active)] focus:outline-none"
        >
          {STANDARD_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label}
            </option>
          ))}
        </select>
        <span className="inline-flex items-center gap-1 text-xs text-[var(--mecf-muted)]">
          <Info className="h-3 w-3" />
          Illustrative reference line, not an official regulatory limit
        </span>
      </div>

      {/* Illustrative time-range controls — no historical measurement log exists yet */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {TIME_RANGES.map((range) => (
          <button
            key={range}
            type="button"
            onClick={() => setTimeRange(range)}
            className={`inline-flex items-center gap-1 border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              timeRange === range
                ? 'border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] text-white'
                : 'border-[var(--mecf-blueprint-border)] bg-white text-[var(--mecf-muted)] hover:border-[var(--mecf-blueprint-active)]'
            }`}
          >
            {range === 'Custom' && <Calendar className="h-3 w-3" />}
            {range}
          </button>
        ))}
        <span className="text-xs text-[var(--mecf-muted)]">Illustrative, no historical log connected</span>
      </div>

      <div
        className="relative mt-5 overflow-hidden bg-[var(--mecf-obsidian)]"
        onPointerEnter={() => setShowTooltip(true)}
        onPointerLeave={() => setShowTooltip(false)}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          onPointerDown={handlePointer}
          onPointerMove={handlePointer}
          className="block h-auto w-full cursor-crosshair select-none"
          role="img"
          aria-label="Illustrative emission level across frequency, with a flat reference limit line"
        >
          {[20, 40, 60, 80].map((db) => (
            <g key={db}>
              <line x1={PAD_L} y1={dbToY(db)} x2={W - PAD_R} y2={dbToY(db)} stroke="var(--mecf-obsidian-line)" strokeWidth={1} />
              <text x={PAD_L - 8} y={dbToY(db) + 4} textAnchor="end" fontSize="11" fill="var(--mecf-obsidian-muted)" fontFamily="var(--font-mono)">
                {db}
              </text>
            </g>
          ))}
          {FREQ_TICKS.map((tick, idx) => {
            const x = tToX((tick.log - MIN_LOG) / (MAX_LOG - MIN_LOG));
            const isFirst = idx === 0;
            const isLast = idx === FREQ_TICKS.length - 1;
            const anchor = isFirst ? 'start' : isLast ? 'end' : 'middle';
            return (
              <g key={tick.label}>
                <line x1={x} y1={PAD_T} x2={x} y2={PAD_T + PLOT_H} stroke="var(--mecf-obsidian-line)" strokeWidth={1} />
                <text x={x} y={H - 10} textAnchor={anchor} fontSize="11" fill="var(--mecf-obsidian-muted)" fontFamily="var(--font-mono)">
                  {tick.label}
                </text>
              </g>
            );
          })}

          <line x1={PAD_L} y1={limitY} x2={W - PAD_R} y2={limitY} stroke="var(--mecf-amber-bright)" strokeWidth={2} strokeDasharray="7 6" />
          <path d={tracePath} fill="none" stroke="var(--mecf-obsidian-trace)" strokeWidth={2.4} strokeLinejoin="round" style={{ transition: 'd 50ms linear' }} />

          <line x1={markerX} y1={PAD_T} x2={markerX} y2={PAD_T + PLOT_H} stroke="var(--mecf-obsidian-text)" strokeOpacity={0.3} strokeWidth={1} />
          <circle cx={markerX} cy={PAD_T} r={3.5} fill="var(--mecf-obsidian-text)" />
          <circle cx={markerX} cy={PAD_T + PLOT_H} r={3.5} fill="var(--mecf-obsidian-text)" />
          <circle cx={markerX} cy={markerY} r={6} fill={passing ? 'var(--mecf-obsidian-trace)' : 'var(--mecf-amber-bright)'} style={{ transition: 'cy 120ms ease, fill 200ms ease' }} />
        </svg>

        {showTooltip && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap bg-[var(--mecf-obsidian-raised)] px-3 py-1.5 text-center text-xs text-[var(--mecf-obsidian-text)] shadow-lg"
            style={{ left: `${tooltipLeftPct}%`, top: `${tooltipTopPct}%` }}
          >
            <div className="font-mono font-semibold tabular-nums">{formatFreq(currentFreqHz)}</div>
            <div className="font-mono text-[11px] tabular-nums text-[var(--mecf-obsidian-muted)]">{activeDb.toFixed(1)} dB&micro;V/m</div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="flex items-center gap-1.5" style={{ color: '#B45309' }}>
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed" style={{ borderColor: 'var(--mecf-amber)' }} />
            {activePreset.label} reference (illustrative)
          </span>
          <span className="flex items-center gap-1.5 text-[var(--mecf-cyan)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--mecf-cyan)]" />
            Measured trace (dB&micro;V/m)
          </span>
        </div>
        <span className="text-xs text-[var(--mecf-muted)]">RBW 120 kHz, quasi-peak</span>
      </div>

      <div className="mt-2 flex items-center gap-1.5 text-xs text-[var(--mecf-muted)]">
        <Info className="h-3 w-3" />
        Drag on the graph, or use the slider below, to inspect any frequency point.
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--mecf-muted)]">
            <label htmlFor="emc-freq-slider">Drag receiver frequency probe</label>
            <span className="font-mono tabular-nums text-[var(--mecf-cyan)]">{formatFreq(currentFreqHz)}</span>
          </div>
          <input
            id="emc-freq-slider"
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={t}
            onChange={(e) => {
              setT(Number(e.target.value));
              setShowTooltip(true);
            }}
            className="mt-2 h-2 w-full appearance-none rounded-full bg-[var(--mecf-blueprint-border)]"
            style={{ accentColor: 'var(--mecf-cyan)' }}
            aria-valuetext={formatFreq(currentFreqHz)}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {FREQ_JUMPS.map((jump) => (
              <button
                key={jump.label}
                type="button"
                onClick={() => setT((jump.log - MIN_LOG) / (MAX_LOG - MIN_LOG))}
                className="border border-[var(--mecf-blueprint-border)] px-2.5 py-1 text-[11px] text-[var(--mecf-muted)] transition-colors hover:border-[var(--mecf-cyan)] hover:text-[var(--mecf-cyan)]"
              >
                Jump: {jump.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border border-[var(--mecf-blueprint-border)] bg-[var(--mecf-blueprint-warm)] p-4 lg:col-span-5">
          <p className="text-xs font-medium text-[var(--mecf-muted)]">Diagnostic signature</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--mecf-ink)]">{reading.note}</p>
        </div>
      </div>

      {/* Divided telemetry row — EMI filter | peak level | margin | status */}
      <div className="mt-5 flex flex-col gap-4 border-t border-[var(--mecf-blueprint-border)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:divide-x sm:divide-[var(--mecf-blueprint-border)]">
        <div className="sm:pr-5">
          <button
            type="button"
            role="switch"
            aria-checked={filterOn}
            onClick={() => setFilterOn((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 text-xs font-semibold transition-colors"
            style={
              filterOn
                ? { borderColor: 'var(--mecf-cyan)', backgroundColor: 'rgba(71, 123, 96, 0.1)', color: 'var(--mecf-cyan)' }
                : { borderColor: 'var(--mecf-amber)', backgroundColor: '#FFFBEB', color: '#B45309' }
            }
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: filterOn ? 'var(--mecf-cyan)' : 'var(--mecf-amber)' }} />
            EMI filter + shielding: {filterOn ? 'on, common-mode choke and shielding' : 'off, unfiltered prototype'}
          </button>
        </div>

        <div className="sm:px-5">
          <p className="text-xs font-medium text-[var(--mecf-muted)]">Peak level</p>
          <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[var(--mecf-ink)]">
            {activeDb.toFixed(1)} dB&micro;V/m
          </p>
        </div>

        <div className="sm:px-5">
          <p className="text-xs font-medium text-[var(--mecf-muted)]">Margin to limit</p>
          <p
            className="mt-1 font-mono text-base font-semibold tabular-nums"
            style={{ color: passing ? 'var(--mecf-cyan)' : '#B45309' }}
          >
            {margin >= 0 ? '+' : '−'}
            {Math.abs(margin).toFixed(1)} dB
          </p>
        </div>

        <div className="sm:pl-5">
          <p className="text-xs font-medium text-[var(--mecf-muted)]">Status</p>
          <p
            className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold"
            style={{ color: passing ? 'var(--mecf-cyan)' : '#B45309' }}
          >
            {passing ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            {passing ? 'Pass, compliant' : 'Fail, over limit'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[var(--mecf-blueprint-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[11px] leading-relaxed text-[var(--mecf-muted)]">
          Educational model illustrating how pre-compliance debugging with Cyronics resolves peaks
          before a TÜV Rheinland 10m chamber run. Mitigation response shown is illustrative, not a
          guaranteed real-world test outcome.
        </p>
        {onBookBenchTime && (
          <button
            type="button"
            onClick={() => onBookBenchTime(noteText)}
            className="inline-flex shrink-0 items-center justify-center border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] px-5 py-3 text-center text-xs font-semibold text-white transition-[filter] hover:brightness-110"
          >
            Book bench time
          </button>
        )}
      </div>
    </div>
  );
}
