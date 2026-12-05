'use client';

import { formatHiringCost } from './calculation';
import type { ChartPoint } from './types';
import type { SupportedCurrency } from '@/tools/shared/currency';

const EXPERT_COLOR = '#087E8B';
const FRESHER_COLOR = '#E76F51';

interface Props {
  points: ChartPoint[];
  currency: SupportedCurrency;
}

export function HiringComparisonChart({ points, currency }: Props) {
  if (points.length < 1) {
    return (
      <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
        No data to display
      </div>
    );
  }

  const width = 560;
  const height = 220;
  const padL = 52;
  const padR = 12;
  const padT = 16;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxM = Math.max(...points.map((p) => p.month), 1);
  const maxY = Math.max(
    ...points.flatMap((p) => [p.expertCumulative, p.fresherCumulative]),
    1
  );

  const toX = (m: number) => padL + ((m - 1) / Math.max(maxM - 1, 1)) * plotW;
  const toY = (v: number) => padT + plotH - (v / maxY) * plotH;

  const expertPoly = points
    .map((p) => `${toX(p.month).toFixed(1)},${toY(p.expertCumulative).toFixed(1)}`)
    .join(' ');
  const fresherPoly = points
    .map(
      (p) =>
        `${toX(p.month).toFixed(1)},${toY(p.fresherCumulative).toFixed(1)}`
    )
    .join(' ');

  const last = points[points.length - 1]!;

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Cumulative hiring cost chart. Expert ends at ${formatHiringCost(last.expertCumulative, currency)}; fresher ends at ${formatHiringCost(last.fresherCumulative, currency)}.`}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + plotH * (1 - t);
          return (
            <line
              key={t}
              x1={padL}
              x2={width - padR}
              y1={y}
              y2={y}
              stroke="#e5e7eb"
              strokeWidth={1}
            />
          );
        })}
        <polyline
          fill="none"
          stroke={FRESHER_COLOR}
          strokeWidth={2.5}
          points={fresherPoly}
        />
        <polyline
          fill="none"
          stroke={EXPERT_COLOR}
          strokeWidth={2.5}
          points={expertPoly}
        />
        <text
          x={padL}
          y={height - 10}
          className="fill-muted-foreground"
          fontSize={10}
        >
          Months
        </text>
        <text
          x={8}
          y={padT + 10}
          className="fill-muted-foreground"
          fontSize={10}
        >
          {currency}
        </text>
      </svg>
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: FRESHER_COLOR }}
          />
          Cost of hiring a fresher
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: EXPERT_COLOR }}
          />
          Cost of hiring an expert
        </span>
      </div>
    </div>
  );
}
