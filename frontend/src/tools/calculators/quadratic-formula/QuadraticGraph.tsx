'use client';

import { evaluateQuadratic, formatNum } from './calculation';
import type { QuadraticFormulaResult } from './types';

interface Props {
  result: QuadraticFormulaResult | null;
  className?: string;
}

function niceTicks(min: number, max: number, count: number): number[] {
  const span = max - min || 1;
  const step = span / Math.max(count - 1, 1);
  const out: number[] = [];
  for (let i = 0; i < count; i++) out.push(min + step * i);
  return out;
}

export function QuadraticGraph({ result, className = '' }: Props) {
  const width = 400;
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
        <p className="text-sm text-muted-foreground">
          Enter coefficients to plot the parabola
        </p>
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
  const vx = toX(result.vertexH);
  const vy = toY(result.vertexK);
  const tickXs = niceTicks(xMin, xMax, 6);
  const tickYs = niceTicks(yMin, yMax, 5);

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Graph of ${result.standardForm}`}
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
        {/* Axis of symmetry */}
        <line
          x1={vx}
          y1={pad}
          x2={vx}
          y2={pad + plotH}
          stroke="#087E8B"
          strokeWidth={1}
          strokeDasharray="4 3"
          opacity={0.7}
        />
        <path d={pathD} fill="none" stroke="#087E8B" strokeWidth={2.25} />
        {/* Vertex */}
        <circle cx={vx} cy={vy} r={4} fill="#0B3954" />
        {/* Y-intercept */}
        <circle cx={ox} cy={toY(result.c)} r={3.5} fill="#F0A202" />
        {/* Real roots */}
        {result.realRoots.map((r) => (
          <circle
            key={`root-${r}`}
            cx={toX(r)}
            cy={oy}
            r={4}
            fill="#E63946"
          />
        ))}
        <text x={pad + plotW - 8} y={oy - 6} fontSize={10} fill="#64748B" textAnchor="end">
          x
        </text>
        <text x={ox + 6} y={pad + 12} fontSize={10} fill="#64748B">
          y
        </text>
      </svg>
      <p className="text-xs text-muted-foreground">
        Vertex {result.vertexFormatted} · y-intercept {result.yIntercept}
        {result.realRoots.length
          ? ` · roots ${result.realRoots.map((r) => formatNum(r)).join(', ')}`
          : ' · no real x-intercepts'}
      </p>
    </div>
  );
}
