'use client';

import {
  CHILD_FATAL_THRESHOLD_C,
  CHILD_HEAT_ILLNESS_C,
  NWS_EXCESSIVE_HEAT_F,
  NWS_HEAT_ADVISORY_F,
} from './calculation';
import type { HotCarResult, TempUnit } from './types';

const WIDTH = 560;
const HEIGHT = 320;
const PAD = { top: 20, right: 16, bottom: 40, left: 52 };

function cToDisplay(c: number, unit: TempUnit): number {
  return unit === 'C' ? c : (c * 9) / 5 + 32;
}

interface HotCarChartProps {
  result: HotCarResult;
  tempUnit: TempUnit;
}

export function HotCarChart({ result, tempUnit }: HotCarChartProps) {
  const points = result.timeSeries;
  const maxMin = Math.max(...points.map((p) => p.minutes), result.elapsedMinutes);
  const allTemps = points.flatMap((p) => [
    cToDisplay(p.cabinTempC, tempUnit),
    cToDisplay(p.childCoreTempC, tempUnit),
    cToDisplay(result.ambientTempC, tempUnit),
  ]);
  const yMin = Math.floor(Math.min(...allTemps) / 5) * 5 - 5;
  const yMax = Math.ceil(Math.max(...allTemps, cToDisplay(CHILD_FATAL_THRESHOLD_C, tempUnit)) / 5) * 5 + 5;

  const xScale = (m: number) =>
    PAD.left +
    (m / maxMin) * (WIDTH - PAD.left - PAD.right);
  const yScale = (t: number) =>
    HEIGHT -
    PAD.bottom -
    ((t - yMin) / (yMax - yMin)) * (HEIGHT - PAD.top - PAD.bottom);

  const cabinPath = points
    .map((p, i) => {
      const x = xScale(p.minutes);
      const y = yScale(cToDisplay(p.cabinTempC, tempUnit));
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const childPath = points
    .map((p, i) => {
      const x = xScale(p.minutes);
      const y = yScale(cToDisplay(p.childCoreTempC, tempUnit));
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const ambientY = yScale(cToDisplay(result.ambientTempC, tempUnit));
  const advisoryY =
    tempUnit === 'F'
      ? yScale(NWS_HEAT_ADVISORY_F)
      : yScale(40.5);
  const excessiveY =
    tempUnit === 'F'
      ? yScale(NWS_EXCESSIVE_HEAT_F)
      : yScale(46);
  const childIllnessY = yScale(cToDisplay(CHILD_HEAT_ILLNESS_C, tempUnit));
  const childFatalY = yScale(cToDisplay(CHILD_FATAL_THRESHOLD_C, tempUnit));

  const markX = xScale(result.elapsedMinutes);
  const markCabinY = yScale(
    tempUnit === 'F' ? result.cabinTempF : result.cabinTempC,
  );
  const unitLabel = `°${tempUnit}`;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-slate-600" aria-hidden />
          Cabin air
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-5 bg-amber-600" aria-hidden />
          Toddler core (13.4 kg ref.)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-5 border-t border-dashed border-slate-400" aria-hidden />
          Outside air
        </span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-white p-3">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-auto w-full min-w-[280px]"
          role="img"
          aria-label={result.accessibleChartSummary}
        >
          <title>Cabin and child temperature vs time</title>
          <desc>{result.accessibleChartSummary}</desc>

          {[yMin, yMin + (yMax - yMin) / 2, yMax].map((tick) => (
            <g key={tick}>
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={yScale(tick)}
                y2={yScale(tick)}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 6}
                y={yScale(tick) + 4}
                textAnchor="end"
                fontSize={10}
                className="fill-muted-foreground"
              >
                {Math.round(tick)}
              </text>
            </g>
          ))}

          <rect
            x={PAD.left}
            y={excessiveY}
            width={WIDTH - PAD.left - PAD.right}
            height={Math.max(0, advisoryY - excessiveY)}
            fill="#fecaca"
            fillOpacity={0.35}
          />
          <rect
            x={PAD.left}
            y={advisoryY}
            width={WIDTH - PAD.left - PAD.right}
            height={Math.max(0, childFatalY - advisoryY)}
            fill="#fed7aa"
            fillOpacity={0.3}
          />

          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={childIllnessY}
            y2={childIllnessY}
            stroke="#ea580c"
            strokeDasharray="4 3"
            strokeWidth={1}
          />
          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={childFatalY}
            y2={childFatalY}
            stroke="#b91c1c"
            strokeDasharray="4 3"
            strokeWidth={1}
          />

          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={ambientY}
            y2={ambientY}
            stroke="#94a3b8"
            strokeDasharray="6 4"
            strokeWidth={1.5}
          />

          <path d={cabinPath} fill="none" stroke="#475569" strokeWidth={2.5} />
          <path d={childPath} fill="none" stroke="#d97706" strokeWidth={2.5} />

          <line
            x1={markX}
            x2={markX}
            y1={PAD.top}
            y2={HEIGHT - PAD.bottom}
            stroke="#0d9488"
            strokeDasharray="3 3"
            strokeWidth={1}
          />
          <circle cx={markX} cy={markCabinY} r={4} fill="#0d9488" />

          <text
            x={(PAD.left + WIDTH - PAD.right) / 2}
            y={HEIGHT - 8}
            textAnchor="middle"
            fontSize={11}
            className="fill-muted-foreground"
          >
            Minutes in parked vehicle
          </text>
          <text
            x={12}
            y={(PAD.top + HEIGHT - PAD.bottom) / 2}
            textAnchor="middle"
            fontSize={11}
            className="fill-muted-foreground"
            transform={`rotate(-90 12 ${(PAD.top + HEIGHT - PAD.bottom) / 2})`}
          >
            Temperature ({unitLabel})
          </text>
        </svg>
      </div>
      <ul className="text-xs leading-relaxed text-muted-foreground">
        <li>Shaded bands: NWS heat-advisory / excessive-heat reference levels on cabin air (educational).</li>
        <li>Dashed orange/red: child core ≥40 °C and ≥41.6 °C references — not individual medical predictions.</li>
      </ul>
    </div>
  );
}