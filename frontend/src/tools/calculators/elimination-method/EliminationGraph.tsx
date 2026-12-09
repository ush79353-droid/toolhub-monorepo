'use client';

import type { EliminationResult, LineGraphData } from './types';
import { formatNum } from './calculation';

interface Props {
  result: EliminationResult | null;
  className?: string;
}

function sampleLine(
  line: LineGraphData,
  xMin: number,
  xMax: number,
): { x1: number; y1: number; x2: number; y2: number } | null {
  if (line.kind === 'invalid') return null;
  if (line.kind === 'vertical' && line.xConst != null) {
    const yPad = Math.max(Math.abs(xMin), Math.abs(xMax), 5);
    return {
      x1: line.xConst,
      y1: -yPad,
      x2: line.xConst,
      y2: yPad,
    };
  }
  const m = line.m ?? 0;
  const b = line.intercept ?? 0;
  return {
    x1: xMin,
    y1: m * xMin + b,
    x2: xMax,
    y2: m * xMax + b,
  };
}

export function EliminationGraph({ result, className = '' }: Props) {
  const width = 360;
  const height = 260;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  if (!result) {
    return (
      <div
        className={`flex h-[220px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No graph data"
      >
        <div className="text-center text-sm text-muted-foreground">
          <p className="font-medium text-accent">System graph</p>
          <p className="mt-1">Enter coefficients to plot both lines</p>
        </div>
      </div>
    );
  }

  let span = 5;
  if (result.x != null) span = Math.max(span, Math.abs(result.x) * 1.4);
  if (result.y != null) span = Math.max(span, Math.abs(result.y) * 1.4);
  for (const line of [result.line1, result.line2]) {
    if (line.kind === 'vertical' && line.xConst != null) {
      span = Math.max(span, Math.abs(line.xConst) * 1.3);
    }
    if (line.intercept != null) {
      span = Math.max(span, Math.abs(line.intercept) * 1.2);
    }
  }
  span = Math.max(span, 2);

  const toX = (vx: number) => pad + ((vx + span) / (2 * span)) * plotW;
  const toY = (vy: number) => pad + plotH - ((vy + span) / (2 * span)) * plotH;

  const s1 = sampleLine(result.line1, -span, span);
  const s2 = sampleLine(result.line2, -span, span);
  const ox = toX(0);
  const oy = toY(0);

  const caption =
    result.kind === 'unique'
      ? `Intersect at (${formatNum(result.x!)}, ${formatNum(result.y!)})`
      : result.kind === 'infinite'
        ? 'Coincident lines (infinitely many solutions)'
        : 'Parallel lines (no solution)';

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Linear system graph: ${caption}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-xl border border-border bg-white"
      >
        {[-1, -0.5, 0.5, 1].map((f) => (
          <g key={f}>
            <line
              x1={toX(f * span)}
              y1={pad}
              x2={toX(f * span)}
              y2={pad + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={pad}
              y1={toY(f * span)}
              x2={pad + plotW}
              y2={toY(f * span)}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
          </g>
        ))}
        <line
          x1={pad}
          y1={oy}
          x2={pad + plotW}
          y2={oy}
          stroke="#64748B"
          strokeWidth={1.5}
        />
        <line
          x1={ox}
          y1={pad}
          x2={ox}
          y2={pad + plotH}
          stroke="#64748B"
          strokeWidth={1.5}
        />
        <text
          x={pad + plotW - 4}
          y={oy - 6}
          textAnchor="end"
          fontSize={11}
          fill="#64748B"
        >
          x
        </text>
        <text x={ox + 6} y={pad + 12} fontSize={11} fill="#64748B">
          y
        </text>
        {s1 ? (
          <line
            x1={toX(s1.x1)}
            y1={toY(s1.y1)}
            x2={toX(s1.x2)}
            y2={toY(s1.y2)}
            stroke="#087E8B"
            strokeWidth={2.5}
          />
        ) : null}
        {s2 ? (
          <line
            x1={toX(s2.x1)}
            y1={toY(s2.y1)}
            x2={toX(s2.x2)}
            y2={toY(s2.y2)}
            stroke={result.kind === 'infinite' ? '#087E8B' : '#E76F51'}
            strokeWidth={result.kind === 'infinite' ? 2.5 : 2}
            strokeDasharray={result.kind === 'infinite' ? undefined : '6 4'}
            opacity={result.kind === 'infinite' ? 0.55 : 1}
          />
        ) : null}
        <circle cx={ox} cy={oy} r={3} fill="#94A3B8" />
        {result.kind === 'unique' && result.x != null && result.y != null ? (
          <>
            <circle
              cx={toX(result.x)}
              cy={toY(result.y)}
              r={5}
              fill="#087E8B"
            />
            <text
              x={toX(result.x) + 8}
              y={toY(result.y) - 8}
              fontSize={11}
              fontWeight={600}
              fill="#087E8B"
            >
              ({formatNum(result.x)}, {formatNum(result.y)})
            </text>
          </>
        ) : null}
      </svg>
      <p className="text-xs text-muted-foreground">{caption}</p>
    </div>
  );
}
