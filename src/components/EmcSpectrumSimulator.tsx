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
    <div className="rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] p-5 md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#667085]">
            Interactive Preview &middot; 9 kHz &ndash; 40 GHz
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-[#0F1E36]">
            EMC emission spectrum simulator
          </p>
        </div>
        <span className="rounded-full border border-[#E0A94A]/50 bg-[#E0A94A]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#C89446]">
          Illustrative simulation &mdash; not real chamber test data
        </span>
      </div>

      {/* Standard preset selector */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label htmlFor="emc-preset" className="font-mono text-[11px] uppercase tracking-wider text-[#667085]">
          Standard Preset
        </label>
        <select
          id="emc-preset"
          value={presetId}
          onChange={(e) => setPresetId(e.target.value as (typeof STANDARD_PRESETS)[number]['id'])}
          className="min-h-[36px] cursor-pointer rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#0F1E36] focus:border-[#1E3A63] focus:outline-none"
        >
          {STANDARD_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {preset.label}
            </option>
          ))}
        </select>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#9AA5B5]">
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
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              timeRange === range
                ? 'border-[#1E3A63] bg-[#1E3A63] text-white'
                : 'border-[#DCE3EC] bg-white text-[#667085] hover:border-[#1E3A63]'
            }`}
          >
            {range === 'Custom' && <Calendar className="h-3 w-3" />}
            {range}
          </button>
        ))}
        <span className="font-mono text-[10px] text-[#9AA5B5]">Illustrative — no historical log connected</span>
      </div>

      <div
        className="relative mt-5 overflow-hidden rounded-lg bg-white"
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
              <line x1={PAD_L} y1={dbToY(db)} x2={W - PAD_R} y2={dbToY(db)} stroke="#DCE3EC" strokeWidth={1} />
              <text x={PAD_L - 8} y={dbToY(db) + 4} textAnchor="end" fontSize="11" fill="#9AA5B5" fontFamily="var(--font-mono)">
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
                <line x1={x} y1={PAD_T} x2={x} y2={PAD_T + PLOT_H} stroke="#DCE3EC" strokeWidth={1} />
                <text x={x} y={H - 10} textAnchor={anchor} fontSize="11" fill="#9AA5B5" fontFamily="var(--font-mono)">
                  {tick.label}
                </text>
              </g>
            );
          })}

          <line x1={PAD_L} y1={limitY} x2={W - PAD_R} y2={limitY} stroke="#E67E22" strokeWidth={2} strokeDasharray="7 6" />
          <path d={tracePath} fill="none" stroke="#009B4D" strokeWidth={2.4} strokeLinejoin="round" style={{ transition: 'd 50ms linear' }} />

          <line x1={markerX} y1={PAD_T} x2={markerX} y2={PAD_T + PLOT_H} stroke="#1E3A63" strokeOpacity={0.25} strokeWidth={1} />
          <circle cx={markerX} cy={PAD_T} r={3.5} fill="#1E3A63" />
          <circle cx={markerX} cy={PAD_T + PLOT_H} r={3.5} fill="#1E3A63" />
          <circle cx={markerX} cy={markerY} r={6} fill={passing ? '#009B4D' : '#E67E22'} style={{ transition: 'cy 120ms ease, fill 200ms ease' }} />
        </svg>

        {showTooltip && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap rounded-lg bg-[#0F1E36] px-3 py-1.5 text-center font-mono text-xs text-white shadow-lg"
            style={{ left: `${tooltipLeftPct}%`, top: `${tooltipTopPct}%` }}
          >
            <div className="font-semibold">{formatFreq(currentFreqHz)}</div>
            <div className="text-[11px] text-white/70">{activeDb.toFixed(1)} dB&micro;V/m</div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 text-[#E67E22]">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[#E67E22]" />
            {activePreset.label} reference (illustrative)
          </span>
          <span className="flex items-center gap-1.5 text-[#009B4D]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#009B4D]" />
            Measured trace (dB&micro;V/m)
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#667085]">RBW 120 kHz &middot; Quasi-Peak</span>
      </div>

      <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-[#9AA5B5]">
        <Info className="h-3 w-3" />
        Drag on the graph, or use the slider below, to inspect any frequency point.
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#667085]">
            <label htmlFor="emc-freq-slider">Drag receiver frequency probe</label>
            <span className="text-[#009B4D]">{formatFreq(currentFreqHz)}</span>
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
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DCE3EC]"
            style={{ accentColor: '#009B4D' }}
            aria-valuetext={formatFreq(currentFreqHz)}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {FREQ_JUMPS.map((jump) => (
              <button
                key={jump.label}
                type="button"
                onClick={() => setT((jump.log - MIN_LOG) / (MAX_LOG - MIN_LOG))}
                className="rounded-md border border-[#DCE3EC] px-2.5 py-1 font-mono text-[11px] text-[#667085] transition-colors hover:border-[#009B4D] hover:text-[#009B4D]"
              >
                Jump: {jump.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#DCE3EC] bg-white p-4 lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#667085]">Diagnostic signature</p>
          <p className="mt-1 text-xs leading-relaxed text-[#0F1E36]">{reading.note}</p>
        </div>
      </div>

      {/* Divided telemetry row — EMI filter | peak level | margin | status */}
      <div className="mt-5 flex flex-col gap-4 border-t border-[#DCE3EC] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:divide-x sm:divide-[#DCE3EC]">
        <div className="sm:pr-5">
          <button
            type="button"
            role="switch"
            aria-checked={filterOn}
            onClick={() => setFilterOn((v) => !v)}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
              filterOn
                ? 'border-[#009B4D] bg-[#009B4D]/10 text-[#009B4D]'
                : 'border-[#E67E22]/50 bg-[#E67E22]/10 text-[#E67E22]'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${filterOn ? 'bg-[#009B4D]' : 'bg-[#E67E22]'}`} />
            EMI Filter + Shielding: {filterOn ? 'On — Common-Mode Choke + Shielding' : 'Off — Unfiltered Prototype'}
          </button>
        </div>

        <div className="sm:px-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#667085]">Peak Level</p>
          <p className="mt-1 font-mono text-base font-semibold tabular-nums text-[#0F1E36]">
            {activeDb.toFixed(1)} dB&micro;V/m
          </p>
        </div>

        <div className="sm:px-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#667085]">Margin to Limit</p>
          <p className={`mt-1 font-mono text-base font-semibold tabular-nums ${passing ? 'text-[#009B4D]' : 'text-[#E67E22]'}`}>
            {margin >= 0 ? '+' : '−'}
            {Math.abs(margin).toFixed(1)} dB
          </p>
        </div>

        <div className="sm:pl-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#667085]">Status</p>
          <p
            className={`mt-1 inline-flex items-center gap-1.5 font-mono text-sm font-bold ${
              passing ? 'text-[#009B4D]' : 'text-[#E67E22]'
            }`}
          >
            {passing ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            {passing ? 'PASS · COMPLIANT' : 'FAIL · OVER LIMIT'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[#DCE3EC] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[11px] leading-relaxed text-[#667085]">
          Educational model illustrating how pre-compliance debugging with Cyronics resolves peaks
          before a TÜV Rheinland 10m chamber run. Mitigation response shown is illustrative, not a
          guaranteed real-world test outcome.
        </p>
        {onBookBenchTime && (
          <button
            type="button"
            onClick={() => onBookBenchTime(noteText)}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#1E3A63] px-5 py-3 text-center font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#2B4A78] cursor-pointer"
          >
            Book Pre-Compliance Bench Time &rarr;
          </button>
        )}
      </div>
    </div>
  );
}
