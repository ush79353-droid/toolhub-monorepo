'use client';

import type { CubeRootResult } from './types';

interface Props {
  result: CubeRootResult | null;
  className?: string;
}

/**
 * Continuous curve y = ∛x for educational display.
 */
export function CubeRootGraph({ result, className = '' }: Props) {
  const width = 360;
  const height = 240;
  const pad = 32;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;
  const xMin = -30;
  const xMax = 70;
  const yMin = -4;
  const yMax = 5;

  const toX = (vx: number) =>
    pad + ((vx - xMin) / (xMax - xMin)) * plotW;
  const toY = (vy: number) =>
    pad + plotH - ((vy - yMin) / (yMax - yMin)) * plotH;

  const ox = toX(0);
  const oy = toY(0);

  const points: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const vx = xMin + ((xMax - xMin) * i) / 200;
    const vy = Math.cbrt(vx);
    if (vy < yMin - 0.5 || vy > yMax + 0.5) continue;
    points.push(`${toX(vx)},${toY(vy)}`);
  }

  const markers = [
    [-27, -3],
    [-8, -2],
    [-1, -1],
    [0, 0],
    [1, 1],
    [8, 2],
    [27, 3],
    [64, 4],
  ] as const;

  const highlight =
    result &&
    result.x >= xMin &&
    result.x <= xMax &&
    result.root >= yMin &&
    result.root <= yMax
      ? { x: result.x, y: result.root }
      : null;

  return (
    <div className={`space-y-1 ${className}`}>
      <p className="text-xs font-medium text-accent">
        Graph of the cube root · y = ∛x
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full max-w-md rounded-xl border border-border bg-white"
        role="img"
        aria-label="Graph of the cube root function"
      >
        {[-20, -10, 10, 20, 30, 40, 50, 60].map((v) => (
          <line
            key={`vx-${v}`}
            x1={toX(v)}
            y1={pad}
            x2={toX(v)}
            y2={pad + plotH}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
        ))}
        {[-3, -2, -1, 1, 2, 3, 4].map((v) => (
          <line
            key={`vy-${v}`}
            x1={pad}
            y1={toY(v)}
            x2={pad + plotW}
            y2={toY(v)}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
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
        <text x={pad + plotW - 12} y={oy - 6} className="fill-accent text-[10px]">
          x
        </text>
        <text x={ox + 6} y={pad + 12} className="fill-accent text-[10px]">
          y
        </text>
        <polyline
          fill="none"
          stroke="#E11D48"
          strokeWidth={2.5}
          points={points.join(' ')}
        />
        {markers.map(([mx, my]) => (
          <circle
            key={`${mx}-${my}`}
            cx={toX(mx)}
            cy={toY(my)}
            r={3}
            fill="#E11D48"
          />
        ))}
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
        Domain and range are all real numbers. The curve is continuous and
        increasing through the origin.
      </p>
    </div>
  );
}
