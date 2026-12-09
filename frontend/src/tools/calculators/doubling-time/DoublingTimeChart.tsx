'use client';

import type { ProjectionPoint } from './types';

interface Props {
  points: readonly ProjectionPoint[];
  doublingTime: number;
  initialAmount: number;
  periodUnit: string;
}

export function DoublingTimeChart({
  points,
  doublingTime,
  initialAmount,
  periodUnit,
}: Props) {
  if (points.length < 2) return null;

  const width = 560;
  const height = 220;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 40;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const xs = points.map((p) => p.time);
  const ys = points.map((p) => p.amount);
  const minX = 0;
  const maxX = Math.max(...xs, doublingTime * 1.05, 1e-9);
  const minY = 0;
  const maxY = Math.max(...ys, initialAmount * 2, 1e-9);

  const toX = (v: number) => padL + ((v - minX) / (maxX - minX)) * plotW;
  const toY = (v: number) =>
    padT + plotH - ((v - minY) / (maxY - minY)) * plotH;

  const poly = points
    .map((p) => `${toX(p.time).toFixed(1)},${toY(p.amount).toFixed(1)}`)
    .join(' ');

  const doubleX = toX(doublingTime);
  const doubleY = toY(initialAmount * 2);
  const startY = toY(initialAmount);

  return (
    <div
      className="space-y-1"
      role="img"
      aria-label={`Exponential growth chart doubling at ${doublingTime.toFixed(2)} ${periodUnit}`}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
        <line
          x1={padL}
          y1={padT}
          x2={padL}
          y2={padT + plotH}
          stroke="#CBD5E1"
          strokeWidth={1}
        />
        <line
          x1={padL}
          y1={padT + plotH}
          x2={padL + plotW}
          y2={padT + plotH}
          stroke="#CBD5E1"
          strokeWidth={1}
        />
        <polyline
          fill="none"
          stroke="#087E8B"
          strokeWidth={2}
          points={poly}
        />
        <line
          x1={doubleX}
          y1={padT}
          x2={doubleX}
          y2={padT + plotH}
          stroke="#F59E0B"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
        <circle cx={padL} cy={startY} r={3.5} fill="#087E8B" />
        <circle cx={doubleX} cy={doubleY} r={4} fill="#F59E0B" />
        <text
          x={padL}
          y={height - 12}
          className="fill-muted-foreground"
          fontSize={10}
        >
          Time ({periodUnit})
        </text>
        <text
          x={8}
          y={padT + 10}
          className="fill-muted-foreground"
          fontSize={10}
        >
          Amount
        </text>
        <text
          x={Math.min(doubleX + 4, padL + plotW - 70)}
          y={padT + 14}
          className="fill-amber-700"
          fontSize={9}
        >
          Double
        </text>
      </svg>
    </div>
  );
}
