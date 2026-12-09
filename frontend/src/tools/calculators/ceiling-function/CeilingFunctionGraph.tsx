'use client';

import type { CeilingResult } from './types';

interface Props {
  result: CeilingResult | null;
  className?: string;
}

/**
 * Staircase graph y = ⌈x⌉.
 * For each integer n: open at (n−1, n), closed at (n, n), for n−1 < x ≤ n.
 */
export function CeilingFunctionGraph({ result, className = '' }: Props) {
  const width = 360;
  const height = 240;
  const pad = 32;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;
  const span = 4;

  const toX = (vx: number) => pad + ((vx + span) / (2 * span)) * plotW;
  const toY = (vy: number) => pad + plotH - ((vy + span) / (2 * span)) * plotH;

  const ox = toX(0);
  const oy = toY(0);

  // Segments for n from -(span-1) to span
  const segments: {
    n: number;
    x0: number;
    x1: number;
  }[] = [];
  for (let n = -(span - 1); n <= span; n++) {
    segments.push({ n, x0: n - 1, x1: n });
  }

  const highlight =
    result &&
    result.x >= -span &&
    result.x <= span &&
    result.ceiling >= -span &&
    result.ceiling <= span
      ? { x: result.x, y: result.ceiling }
      : null;

  return (
    <div className={`space-y-1 ${className}`}>
      <p className="text-xs font-medium text-accent">
        Graph of the ceiling function · y = ⌈x⌉
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full max-w-md rounded-xl border border-border bg-white"
        role="img"
        aria-label="Staircase graph of the ceiling function"
      >
        {[-3, -2, -1, 1, 2, 3].map((v) => (
          <g key={v}>
            <line
              x1={toX(v)}
              y1={pad}
              x2={toX(v)}
              y2={pad + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={pad}
              y1={toY(v)}
              x2={pad + plotW}
              y2={toY(v)}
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
          stroke="#94A3B8"
          strokeWidth={1.5}
        />
        <line
          x1={ox}
          y1={pad}
          x2={ox}
          y2={pad + plotH}
          stroke="#94A3B8"
          strokeWidth={1.5}
        />
        <text x={pad + plotW - 10} y={oy - 6} className="fill-accent text-[10px]">
          x
        </text>
        <text x={ox + 6} y={pad + 12} className="fill-accent text-[10px]">
          y
        </text>

        {segments.map(({ n, x0, x1 }) => {
          const y = toY(n);
          const xa = toX(Math.max(x0, -span));
          const xb = toX(Math.min(x1, span));
          if (xb <= xa) return null;
          return (
            <g key={n}>
              <line
                x1={xa}
                y1={y}
                x2={xb}
                y2={y}
                stroke="#0EA5E9"
                strokeWidth={2.5}
              />
              {/* open circle at left (excluded) */}
              <circle
                cx={xa}
                cy={y}
                r={4}
                fill="#fff"
                stroke="#0EA5E9"
                strokeWidth={2}
              />
              {/* closed circle at right (included) */}
              <circle cx={xb} cy={y} r={4} fill="#0EA5E9" stroke="#0EA5E9" />
            </g>
          );
        })}

        {highlight ? (
          <circle
            cx={toX(highlight.x)}
            cy={toY(highlight.y)}
            r={5}
            fill="#F59E0B"
            stroke="#fff"
            strokeWidth={1.5}
          />
        ) : null}
      </svg>
      <p className="text-xs text-muted-foreground">
        Open circle = excluded endpoint · filled = included. For each integer n,
        ⌈x⌉ = n when n−1 &lt; x ≤ n.
      </p>
    </div>
  );
}
