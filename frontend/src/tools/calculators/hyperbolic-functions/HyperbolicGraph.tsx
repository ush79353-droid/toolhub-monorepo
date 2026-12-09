'use client';

import { formatNum, HYPERBOLIC_LABELS } from './calculation';
import type { GraphFnKey, GraphPoint } from './types';

interface Props {
  graphFn: GraphFnKey;
  points: readonly GraphPoint[];
  highlight: GraphPoint | null;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  className?: string;
}

export function HyperbolicGraph({
  graphFn,
  points,
  highlight,
  xMin,
  xMax,
  yMin,
  yMax,
  className = '',
}: Props) {
  const width = 400;
  const height = 260;
  const padL = 44;
  const padR = 14;
  const padT = 16;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin || 1)) * plotW;
  const toY = (y: number) =>
    padT + plotH - ((y - yMin) / (yMax - yMin || 1)) * plotH;

  // Split path on NaN breaks (asymptotes)
  const segments: string[] = [];
  let current: string[] = [];
  for (const p of points) {
    if (!Number.isFinite(p.y)) {
      if (current.length) {
        segments.push(current.join(' '));
        current = [];
      }
      continue;
    }
    const cmd = `${current.length === 0 ? 'M' : 'L'}${toX(p.x).toFixed(2)},${toY(p.y).toFixed(2)}`;
    current.push(cmd);
  }
  if (current.length) segments.push(current.join(' '));

  const zeroY = yMin < 0 && yMax > 0 ? toY(0) : null;
  const zeroX = xMin < 0 && xMax > 0 ? toX(0) : null;

  const showHighlight =
    highlight &&
    Number.isFinite(highlight.x) &&
    Number.isFinite(highlight.y) &&
    highlight.x >= xMin &&
    highlight.x <= xMax &&
    highlight.y >= yMin &&
    highlight.y <= yMax;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`${HYPERBOLIC_LABELS[graphFn]} graph`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-xl border border-border bg-white"
      >
        {[0.25, 0.5, 0.75].map((f) => (
          <g key={f}>
            <line
              x1={padL}
              y1={padT + plotH * f}
              x2={padL + plotW}
              y2={padT + plotH * f}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={padL + plotW * f}
              y1={padT}
              x2={padL + plotW * f}
              y2={padT + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
          </g>
        ))}
        {zeroY != null ? (
          <line
            x1={padL}
            y1={zeroY}
            x2={padL + plotW}
            y2={zeroY}
            stroke="#64748B"
            strokeWidth={1.5}
          />
        ) : null}
        {zeroX != null ? (
          <line
            x1={zeroX}
            y1={padT}
            x2={zeroX}
            y2={padT + plotH}
            stroke="#64748B"
            strokeWidth={1.5}
          />
        ) : null}
        <text
          x={padL + plotW - 4}
          y={(zeroY ?? padT + plotH) - 6}
          textAnchor="end"
          fontSize={11}
          fill="#64748B"
        >
          x
        </text>
        <text
          x={(zeroX ?? padL) + 6}
          y={padT + 12}
          fontSize={11}
          fill="#64748B"
        >
          y
        </text>
        {segments.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#087E8B"
            strokeWidth={2.25}
          />
        ))}
        {showHighlight && highlight ? (
          <circle
            cx={toX(highlight.x)}
            cy={toY(highlight.y)}
            r={5}
            fill="#DC2626"
            stroke="#7F1D1D"
            strokeWidth={1}
          />
        ) : null}
        <text x={padL} y={height - 10} fontSize={11} fill="#163C43">
          {HYPERBOLIC_LABELS[graphFn]}
          {showHighlight && highlight
            ? ` · (${formatNum(highlight.x, 3)}, ${formatNum(highlight.y, 3)})`
            : ''}
        </text>
      </svg>
    </div>
  );
}
