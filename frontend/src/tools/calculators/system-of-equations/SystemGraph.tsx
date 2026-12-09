'use client';

import { formatNum } from './calculation';
import type { LineGraphData, SystemOfEquationsResult } from './types';

interface Props {
  result: SystemOfEquationsResult | null;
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
    return { x1: line.xConst, y1: -yPad, x2: line.xConst, y2: yPad };
  }
  const m = line.m ?? 0;
  const b = line.intercept ?? 0;
  return { x1: xMin, y1: m * xMin + b, x2: xMax, y2: m * xMax + b };
}

export function SystemGraph({ result, className = '' }: Props) {
  const width = 360;
  const height = 260;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  if (!result || result.size !== 2 || !result.line1 || !result.line2) {
    return (
      <div
        className={`flex h-[220px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No graph data"
      >
        <div className="text-center text-sm text-muted-foreground">
          <p className="font-medium text-accent">System graph</p>
          <p className="mt-1">
            {result?.size === 3
              ? 'Graph available for two-variable systems'
              : 'Enter coefficients to plot both lines'}
          </p>
        </div>
      </div>
    );
  }

  let span = 5;
  const x = result.values[0];
  const y = result.values[1];
  if (x != null) span = Math.max(span, Math.abs(x) * 1.4);
  if (y != null) span = Math.max(span, Math.abs(y) * 1.4);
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
  const p = result.precision;

  const caption =
    result.kind === 'unique' && x != null && y != null
      ? `Intersection ≈ (${formatNum(x, p)}, ${formatNum(y, p)})`
      : result.kind === 'infinite'
        ? 'Overlapping / coincident lines'
        : result.kind === 'none'
          ? 'Parallel — no intersection'
          : '';

  return (
    <div className={className}>
      <p className="mb-2 text-xs font-medium text-accent">
        Graph of the system of equations
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full max-w-md rounded-xl border border-border bg-white"
        role="img"
        aria-label={caption || 'System graph'}
      >
        <line
          x1={pad}
          y1={oy}
          x2={width - pad}
          y2={oy}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        <line
          x1={ox}
          y1={pad}
          x2={ox}
          y2={height - pad}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        {s1 ? (
          <line
            x1={toX(s1.x1)}
            y1={toY(s1.y1)}
            x2={toX(s1.x2)}
            y2={toY(s1.y2)}
            stroke="#0ea5e9"
            strokeWidth={2}
          />
        ) : null}
        {s2 ? (
          <line
            x1={toX(s2.x1)}
            y1={toY(s2.y1)}
            x2={toX(s2.x2)}
            y2={toY(s2.y2)}
            stroke="#f59e0b"
            strokeWidth={2}
          />
        ) : null}
        {result.kind === 'unique' && x != null && y != null ? (
          <circle cx={toX(x)} cy={toY(y)} r={5} fill="#0f766e" />
        ) : null}
      </svg>
      {caption ? (
        <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
      ) : null}
    </div>
  );
}
