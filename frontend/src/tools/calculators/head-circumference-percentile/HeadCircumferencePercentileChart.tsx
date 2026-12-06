'use client';

import type { HeadCircumferencePercentileResult } from './types';

const CHART_COLORS: Record<number | 'you', string> = {
  3: '#3b82f6',
  15: '#93c5fd',
  50: '#eab308',
  85: '#93c5fd',
  97: '#1e3a8a',
  you: '#b91c1c',
};

const WIDTH = 560;
const HEIGHT = 320;
const PAD = { top: 16, right: 16, bottom: 36, left: 48 };
const X_MIN = 0;
const X_MAX = 60;
const Y_MIN = 32;
const Y_MAX = 52;

function xScale(ageMonths: number): number {
  return (
    PAD.left +
    ((ageMonths - X_MIN) / (X_MAX - X_MIN)) * (WIDTH - PAD.left - PAD.right)
  );
}

function yScale(headCm: number): number {
  return (
    HEIGHT -
    PAD.bottom -
    ((headCm - Y_MIN) / (Y_MAX - Y_MIN)) * (HEIGHT - PAD.top - PAD.bottom)
  );
}

interface HeadCircumferencePercentileChartProps {
  result: HeadCircumferencePercentileResult;
}

export function HeadCircumferencePercentileChart({
  result,
}: HeadCircumferencePercentileChartProps) {
  const youX = xScale(result.ageMonths);
  const youY = yScale(result.headCircCm);

  return (
    <div className="space-y-3">
      <p className="text-sm leading-relaxed text-muted-foreground">
        {result.rangeText}
      </p>
      <div className="overflow-x-auto rounded-xl border border-border bg-white p-3">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-auto w-full min-w-[280px]"
          role="img"
          aria-label={result.accessibleChartSummary}
        >
          <title>WHO head circumference-for-age percentiles</title>
          <desc>{result.accessibleChartSummary}</desc>

          {[34, 38, 42, 46, 50].map((cm) => (
            <g key={cm}>
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={yScale(cm)}
                y2={yScale(cm)}
                stroke="#e5e7eb"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 8}
                y={yScale(cm) + 4}
                textAnchor="end"
                className="fill-muted-foreground"
                fontSize={10}
              >
                {cm}
              </text>
            </g>
          ))}

          {[0, 12, 24, 36, 48, 60].map((m) => (
            <g key={m}>
              <line
                x1={xScale(m)}
                x2={xScale(m)}
                y1={PAD.top}
                y2={HEIGHT - PAD.bottom}
                stroke="#f3f4f6"
                strokeWidth={1}
              />
              <text
                x={xScale(m)}
                y={HEIGHT - 12}
                textAnchor="middle"
                className="fill-muted-foreground"
                fontSize={10}
              >
                {m}
              </text>
            </g>
          ))}

          {result.chartCurves.map((curve) => {
            const d = curve.points
              .map((p, i) => {
                const cmd = i === 0 ? 'M' : 'L';
                return `${cmd}${xScale(p.ageMonths).toFixed(2)} ${yScale(p.headCm).toFixed(2)}`;
              })
              .join(' ');
            return (
              <path
                key={curve.percentile}
                d={d}
                fill="none"
                stroke={CHART_COLORS[curve.percentile]}
                strokeWidth={curve.percentile === 50 ? 2.5 : 1.5}
              />
            );
          })}

          <circle cx={youX} cy={youY} r={5} fill={CHART_COLORS.you} />
        </svg>

        <ul className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
          {([3, 15, 50, 85, 97] as const).map((p) => (
            <li key={p} className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: CHART_COLORS[p] }}
                aria-hidden
              />
              {p}th
            </li>
          ))}
          <li className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: CHART_COLORS.you }}
              aria-hidden
            />
            Your child
          </li>
        </ul>
        <p className="mt-1 text-center text-[11px] italic text-muted-foreground">
          WHO head circumference (cm) vs. age (months), 0–60
        </p>
      </div>
    </div>
  );
}