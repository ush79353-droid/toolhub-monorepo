'use client';

import type { ReactNode } from 'react';
import { evaluateQuadratic, formatNum } from './calculation';
import type { GraphingQuadraticInequalitiesResult } from './types';

interface Props {
  result: GraphingQuadraticInequalitiesResult | null;
  className?: string;
}

export function QuadraticInequalityGraph({
  result,
  className = '',
}: Props) {
  const width = 400;
  const height = 280;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  if (!result) {
    return (
      <div
        className={`flex h-[240px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No graph data"
      >
        <div className="text-center text-sm text-muted-foreground">
          <p className="font-medium text-accent">Parabola graph</p>
          <p className="mt-1">Enter a, b, c to plot the quadratic</p>
        </div>
      </div>
    );
  }

  const { viewXMin: xMin, viewXMax: xMax, viewYMin: yMin, viewYMax: yMax } =
    result;
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;

  const toX = (vx: number) => pad + ((vx - xMin) / xSpan) * plotW;
  const toY = (vy: number) => pad + plotH - ((vy - yMin) / ySpan) * plotH;

  const samples = 120;
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = xMin + (xSpan * i) / samples;
    const y = evaluateQuadratic(result.a, result.b, result.c, x);
    pts.push(`${toX(x)},${toY(y)}`);
  }
  const pathD = `M ${pts.join(' L ')}`;

  const ox = toX(0);
  const oy = toY(0);

  // X-axis solution shading (band just above/below x-axis)
  const shadeH = 10;
  const shades: ReactNode[] = [];
  result.intervals.forEach((iv, idx) => {
    const left = iv.left == null ? xMin : iv.left;
    const right = iv.right == null ? xMax : iv.right;
    const x1 = toX(Math.max(left, xMin));
    const x2 = toX(Math.min(right, xMax));
    if (x2 <= x1) return;
    shades.push(
      <rect
        key={`shade-${idx}`}
        x={x1}
        y={oy - shadeH / 2}
        width={x2 - x1}
        height={shadeH}
        fill="#087E8B"
        opacity={0.28}
      />,
    );
  });

  const tickXs = niceTicks(xMin, xMax, 6);
  const tickYs = niceTicks(yMin, yMax, 5);

  const caption = result.empty
    ? 'Empty solution set'
    : result.allReals
      ? 'All real x'
      : result.intervalNotation;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Quadratic inequality graph: ${caption}`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-xl border border-border bg-white"
      >
        {tickXs.map((t) => (
          <line
            key={`gx-${t}`}
            x1={toX(t)}
            y1={pad}
            x2={toX(t)}
            y2={pad + plotH}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
        ))}
        {tickYs.map((t) => (
          <line
            key={`gy-${t}`}
            x1={pad}
            y1={toY(t)}
            x2={pad + plotW}
            y2={toY(t)}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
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

        {shades}

        <path d={pathD} fill="none" stroke="#DC2626" strokeWidth={2.25} />

        {/* Vertex */}
        <circle
          cx={toX(result.vertexX)}
          cy={toY(result.vertexY)}
          r={4}
          fill="#F59E0B"
          stroke="#92400E"
          strokeWidth={1}
        />

        {/* Roots */}
        {result.roots.map((r, i) => {
          const inclusive =
            result.op === 'gte' || result.op === 'lte'
              ? result.intervals.some(
                  (iv) =>
                    (iv.left != null &&
                      Math.abs(iv.left - r) < 1e-9 &&
                      iv.leftInclusive) ||
                    (iv.right != null &&
                      Math.abs(iv.right - r) < 1e-9 &&
                      iv.rightInclusive),
                )
              : false;
          // For strict ops roots are open if they are boundary of a solution; for empty/all they may not be solution endpoints
          const isBoundary = result.intervals.some(
            (iv) =>
              (iv.left != null && Math.abs(iv.left - r) < 1e-9) ||
              (iv.right != null && Math.abs(iv.right - r) < 1e-9),
          );
          const closed = isBoundary && inclusive;
          return (
            <g key={`root-${i}`}>
              <circle
                cx={toX(r)}
                cy={oy}
                r={5}
                fill={closed ? '#087E8B' : '#FFFFFF'}
                stroke="#087E8B"
                strokeWidth={2}
              />
              <text
                x={toX(r)}
                y={oy + 18}
                textAnchor="middle"
                fontSize={10}
                fill="#163C43"
              >
                {formatNum(r)}
              </text>
            </g>
          );
        })}

        {tickXs
          .filter((t) => Math.abs(t) > 1e-9)
          .map((t) => (
            <text
              key={`xl-${t}`}
              x={toX(t)}
              y={oy + 14}
              textAnchor="middle"
              fontSize={9}
              fill="#94A3B8"
            >
              {formatNum(t)}
            </text>
          ))}
      </svg>
      <p className="text-xs text-muted-foreground">
        Red parabola · teal band = solution on the x-axis · amber = vertex
      </p>
    </div>
  );
}

function niceTicks(min: number, max: number, count: number): number[] {
  const span = max - min;
  if (!(span > 0)) return [min];
  const raw = span / Math.max(count, 1);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step =
    norm < 1.5 ? mag : norm < 3.5 ? 2 * mag : norm < 7.5 ? 5 * mag : 10 * mag;
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 1e-9; v += step) {
    ticks.push(Math.abs(v) < 1e-12 ? 0 : Number(v.toPrecision(12)));
  }
  return ticks;
}
