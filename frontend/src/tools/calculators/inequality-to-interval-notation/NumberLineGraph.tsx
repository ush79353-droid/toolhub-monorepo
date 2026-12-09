'use client';

import type { ReactNode } from 'react';
import { formatNum } from './calculation';
import type { InequalityToIntervalResult, SolutionRay } from './types';

interface Props {
  result: InequalityToIntervalResult | null;
  className?: string;
}

function ticks(min: number, max: number): number[] {
  const span = max - min;
  let step = 1;
  if (span > 20) step = 5;
  else if (span > 12) step = 2;
  else if (span < 4) step = 0.5;
  const start = Math.ceil(min / step) * step;
  const out: number[] = [];
  for (let t = start; t <= max + 1e-9; t += step) {
    out.push(Math.abs(t) < 1e-10 ? 0 : Number(t.toFixed(4)));
  }
  return out;
}

export function NumberLineGraph({ result, className = '' }: Props) {
  const width = 420;
  const height = 110;
  const padX = 28;
  const y = 55;

  if (!result) {
    return (
      <div
        className={`flex h-[110px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No number line yet"
      >
        <p className="text-sm text-muted-foreground">
          Enter an inequality or interval to graph
        </p>
      </div>
    );
  }

  const min = result.viewMin;
  const max = result.viewMax;
  const toX = (v: number) =>
    padX + ((v - min) / (max - min || 1)) * (width - padX * 2);

  const shadeRay = (ray: SolutionRay) => {
    const x1 = ray.left == null ? padX : toX(ray.left);
    const x2 = ray.right == null ? width - padX : toX(ray.right);
    const left = Math.min(x1, x2);
    const w = Math.max(0, Math.abs(x2 - x1));
    return { left, w };
  };

  const marks = ticks(min, max);

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Number line for ${result.intervalNotation}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-xl border border-border bg-white"
      >
        {result.rays.map((ray, i) => {
          const s = shadeRay(ray);
          return (
            <rect
              key={`shade-${i}`}
              x={s.left}
              y={y - 10}
              width={s.w}
              height={20}
              fill="#087E8B"
              opacity={0.25}
            />
          );
        })}
        <line
          x1={padX}
          y1={y}
          x2={width - padX}
          y2={y}
          stroke="#334155"
          strokeWidth={2}
        />
        <polygon
          points={`${padX},${y} ${padX + 8},${y - 5} ${padX + 8},${y + 5}`}
          fill="#334155"
        />
        <polygon
          points={`${width - padX},${y} ${width - padX - 8},${y - 5} ${width - padX - 8},${y + 5}`}
          fill="#334155"
        />
        {marks.map((t) => (
          <g key={t}>
            <line
              x1={toX(t)}
              y1={y - 6}
              x2={toX(t)}
              y2={y + 6}
              stroke="#64748B"
              strokeWidth={1.5}
            />
            <text
              x={toX(t)}
              y={y + 22}
              textAnchor="middle"
              fontSize={11}
              fill="#475569"
            >
              {formatNum(t)}
            </text>
          </g>
        ))}
        {result.rays.map((ray, i) => {
          const nodes: ReactNode[] = [];
          if (ray.left != null) {
            nodes.push(
              <circle
                key={`L-${i}`}
                cx={toX(ray.left)}
                cy={y}
                r={7}
                fill={ray.leftInclusive ? '#087E8B' : '#FFFFFF'}
                stroke="#087E8B"
                strokeWidth={2.5}
              />,
            );
          }
          if (ray.right != null) {
            nodes.push(
              <circle
                key={`R-${i}`}
                cx={toX(ray.right)}
                cy={y}
                r={7}
                fill={ray.rightInclusive ? '#087E8B' : '#FFFFFF'}
                stroke="#087E8B"
                strokeWidth={2.5}
              />,
            );
          }
          return <g key={`ends-${i}`}>{nodes}</g>;
        })}
      </svg>
      <p className="text-xs text-muted-foreground">
        Filled = included · Hollow = excluded · Shade = solution
      </p>
    </div>
  );
}
