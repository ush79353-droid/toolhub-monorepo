'use client';

import { formatNum, generateHyperbolaPoints } from './calculation';

interface Props {
  k: number | null;
  x: number | null;
  y: number | null;
  hasData: boolean;
  className?: string;
}

export function InverseVariationGraph({
  k,
  x,
  y,
  hasData,
  className = '',
}: Props) {
  const width = 360;
  const height = 260;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  if (!hasData || k == null) {
    return (
      <div
        className={`flex h-[220px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No graph data"
      >
        <div className="text-center text-sm text-muted-foreground">
          <p className="font-medium text-accent">y = k / x</p>
          <p className="mt-1">Enter two values to graph the hyperbola</p>
        </div>
      </div>
    );
  }

  let span = 5;
  if (x != null && Math.abs(x) > span) span = Math.abs(x) * 1.4;
  if (y != null && Math.abs(y) > span) span = Math.abs(y) * 1.2;
  if (Math.abs(k) > 0) {
    span = Math.max(span, Math.sqrt(Math.abs(k)) * 1.5);
  }
  span = Math.max(span, 2);

  const toX = (vx: number) => pad + ((vx + span) / (2 * span)) * plotW;
  const toY = (vy: number) => pad + plotH - ((vy + span) / (2 * span)) * plotH;

  const ox = toX(0);
  const oy = toY(0);
  const { left, right } = generateHyperbolaPoints(k, span);

  const pathOf = (pts: { x: number; y: number }[]) =>
    pts
      .map((p, i) => {
        const yy = Math.max(-span * 1.2, Math.min(span * 1.2, p.y));
        return `${i === 0 ? 'M' : 'L'}${toX(p.x).toFixed(2)},${toY(yy).toFixed(2)}`;
      })
      .join(' ');

  const point =
    x != null && y != null && Math.abs(x) > 1e-12
      ? { px: toX(x), py: toY(y) }
      : null;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Inverse variation graph y = ${formatNum(k)}/x`}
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
        <path
          d={pathOf(left)}
          fill="none"
          stroke="#087E8B"
          strokeWidth={2.25}
        />
        <path
          d={pathOf(right)}
          fill="none"
          stroke="#087E8B"
          strokeWidth={2.25}
        />
        {point ? (
          <>
            <circle cx={point.px} cy={point.py} r={5} fill="#DC2626" />
            <text
              x={point.px + 8}
              y={point.py - 8}
              fontSize={11}
              fontWeight={600}
              fill="#DC2626"
            >
              ({formatNum(x!)}, {formatNum(y!)})
            </text>
          </>
        ) : null}
      </svg>
      <p className="text-xs text-muted-foreground">
        Hyperbola y = {formatNum(k)}/x · gap at x = 0 (undefined)
        {k > 0
          ? ' · branches in Q1 & Q3'
          : k < 0
            ? ' · branches in Q2 & Q4'
            : ' · degenerate k = 0'}
      </p>
    </div>
  );
}
