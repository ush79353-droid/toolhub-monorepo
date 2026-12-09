'use client';

import type { ErrorFunctionMode, GraphPoint } from './types';
import { MODE_LABELS, formatNum } from './calculation';

interface Props {
  mode: ErrorFunctionMode;
  points: readonly GraphPoint[];
  highlight: GraphPoint | null;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  className?: string;
}

export function ErrorFunctionGraph({
  mode,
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

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) =>
    padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.x).toFixed(2)},${toY(p.y).toFixed(2)}`)
    .join(' ');

  const zeroY =
    yMin < 0 && yMax > 0 ? toY(0) : null;
  const zeroX =
    xMin < 0 && xMax > 0 ? toX(0) : null;

  const showHighlight =
    highlight &&
    highlight.x >= xMin &&
    highlight.x <= xMax &&
    highlight.y >= yMin &&
    highlight.y <= yMax;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`${MODE_LABELS[mode]} graph`}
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
        <line
          x1={padL}
          y1={padT}
          x2={padL}
          y2={padT + plotH}
          stroke="#94A3B8"
          strokeWidth={1}
        />
        <line
          x1={padL}
          y1={padT + plotH}
          x2={padL + plotW}
          y2={padT + plotH}
          stroke="#94A3B8"
          strokeWidth={1}
        />
        {zeroY != null ? (
          <line
            x1={padL}
            y1={zeroY}
            x2={padL + plotW}
            y2={zeroY}
            stroke="#CBD5E1"
            strokeWidth={1}
            strokeDasharray="4 3"
          />
        ) : null}
        {zeroX != null ? (
          <line
            x1={zeroX}
            y1={padT}
            x2={zeroX}
            y2={padT + plotH}
            stroke="#CBD5E1"
            strokeWidth={1}
            strokeDasharray="4 3"
          />
        ) : null}
        {path ? (
          <path d={path} fill="none" stroke="#087E8B" strokeWidth={2.5} />
        ) : null}
        {showHighlight ? (
          <circle
            cx={toX(highlight!.x)}
            cy={toY(highlight!.y)}
            r={5}
            fill="#087E8B"
          />
        ) : null}
        <text
          x={padL + plotW - 4}
          y={padT + plotH - 6}
          textAnchor="end"
          fontSize={11}
          fill="#64748B"
        >
          x
        </text>
        <text x={padL + 6} y={padT + 12} fontSize={11} fill="#64748B">
          y
        </text>
        <text
          x={padL + plotW / 2}
          y={height - 8}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill="#0F172A"
        >
          {MODE_LABELS[mode]}
        </text>
      </svg>
      {showHighlight ? (
        <p className="text-xs text-muted-foreground">
          Point ({formatNum(highlight!.x, 6)}, {formatNum(highlight!.y, 6)})
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Curve for the selected function
        </p>
      )}
    </div>
  );
}
