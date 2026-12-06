'use client';

import { normalPdfAtIq } from './calculation';
import type { IqPercentileResult } from './types';

const WIDTH = 520;
const HEIGHT = 260;
const PAD = { top: 12, right: 16, bottom: 32, left: 12 };
const RED = '#ef4444';
const BLUE = '#3b82f6';
const CURVE = '#334155';

interface IqPercentileChartProps {
  result: IqPercentileResult;
}

function xScale(iq: number, xMin: number, xMax: number): number {
  return (
    PAD.left + ((iq - xMin) / (xMax - xMin)) * (WIDTH - PAD.left - PAD.right)
  );
}

function yScale(density: number, yMax: number): number {
  return (
    HEIGHT -
    PAD.bottom -
    (density / yMax) * (HEIGHT - PAD.top - PAD.bottom)
  );
}

function shadePath(
  result: IqPercentileResult,
  yMax: number,
  side: 'below' | 'above',
): string {
  const { chartCurve, chartXMin, chartXMax, iqScore, mean, standardDeviation } =
    result;
  const baseY = HEIGHT - PAD.bottom;
  const scoreDensity = normalPdfAtIq(iqScore, standardDeviation, mean);

  const left =
    side === 'below'
      ? [
          { iq: chartXMin, density: normalPdfAtIq(chartXMin, standardDeviation, mean) },
          ...chartCurve.filter((p) => p.iq < iqScore),
          { iq: iqScore, density: scoreDensity },
        ]
      : [
          { iq: iqScore, density: scoreDensity },
          ...chartCurve.filter((p) => p.iq > iqScore),
          {
            iq: chartXMax,
            density: normalPdfAtIq(chartXMax, standardDeviation, mean),
          },
        ];

  if (left.length < 2) return '';

  const first = left[0]!;
  const last = left[left.length - 1]!;
  const curvePart = left
    .map(
      (p) =>
        `${xScale(p.iq, chartXMin, chartXMax).toFixed(2)},${yScale(p.density, yMax).toFixed(2)}`,
    )
    .join(' L ');

  const xStart = xScale(first.iq, chartXMin, chartXMax).toFixed(2);
  const xEnd = xScale(last.iq, chartXMin, chartXMax).toFixed(2);

  return `M ${xStart} ${baseY} L ${curvePart} L ${xEnd} ${baseY} Z`;
}

export function IqPercentileChart({ result }: IqPercentileChartProps) {
  const { chartCurve, chartXMin, chartXMax, iqScore, mean } = result;
  const yMax = Math.max(...chartCurve.map((p) => p.density)) * 1.08;
  const scoreX = xScale(iqScore, chartXMin, chartXMax);

  const belowPath = shadePath(result, yMax, 'below');
  const abovePath = shadePath(result, yMax, 'above');

  const curveD = chartCurve
    .map((p, i) => {
      const cmd = i === 0 ? 'M' : 'L';
      return `${cmd}${xScale(p.iq, chartXMin, chartXMax).toFixed(2)} ${yScale(p.density, yMax).toFixed(2)}`;
    })
    .join(' ');

  const midLeft = Math.round((chartXMin + mean) / 2);
  const midRight = Math.round((chartXMax + mean) / 2);
  const tickIqs = [chartXMin, midLeft, mean, midRight, chartXMax];

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-white p-3">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full min-w-[280px]"
        role="img"
        aria-label={result.accessibleChartSummary}
      >
        <title>IQ normal distribution</title>
        <desc>{result.accessibleChartSummary}</desc>

        <line
          x1={PAD.left}
          x2={WIDTH - PAD.right}
          y1={HEIGHT - PAD.bottom}
          y2={HEIGHT - PAD.bottom}
          stroke="#e5e7eb"
          strokeWidth={1}
        />

        {belowPath ? (
          <path d={belowPath} fill={RED} fillOpacity={0.45} />
        ) : null}
        {abovePath ? (
          <path d={abovePath} fill={BLUE} fillOpacity={0.35} />
        ) : null}

        <path d={curveD} fill="none" stroke={CURVE} strokeWidth={2} />

        <line
          x1={scoreX}
          x2={scoreX}
          y1={PAD.top}
          y2={HEIGHT - PAD.bottom}
          stroke={CURVE}
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />

        {tickIqs.map((iq) => (
          <text
            key={iq}
            x={xScale(iq, chartXMin, chartXMax)}
            y={HEIGHT - 10}
            textAnchor="middle"
            className="fill-muted-foreground"
            fontSize={10}
          >
            {iq}
          </text>
        ))}
      </svg>

      <ul className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <li className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-4 rounded-sm"
            style={{ backgroundColor: RED }}
            aria-hidden
          />
          At or below IQ {iqScore}
        </li>
        <li className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-4 rounded-sm"
            style={{ backgroundColor: BLUE }}
            aria-hidden
          />
          Above IQ {iqScore}
        </li>
      </ul>
      <p className="mt-1 text-center text-[11px] italic text-muted-foreground">
        Normal model: mean {mean}, SD {result.standardDeviation}
      </p>
    </div>
  );
}