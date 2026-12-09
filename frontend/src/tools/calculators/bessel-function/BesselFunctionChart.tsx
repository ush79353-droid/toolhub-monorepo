'use client';

import { generateBesselGraphData } from './calculation';

const COLORS = ['#087E8B', '#F59E0B', '#7C3AED', '#DC2626'] as const;

interface Props {
  kind: 'J' | 'Y';
  orders?: readonly number[];
  xMin?: number;
  xMax?: number;
  className?: string;
}

export function BesselFunctionChart({
  kind,
  orders = kind === 'J' ? [0, 1, 2, 3] : [0, 1, 2],
  xMin = kind === 'Y' ? 0.15 : 0,
  xMax = 20,
  className = '',
}: Props) {
  const data = generateBesselGraphData(kind, orders, xMin, xMax, 180);
  const width = 560;
  const height = 260;
  const padL = 44;
  const padR = 14;
  const padT = 16;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  let minY = 0;
  let maxY = 0;
  for (const row of data) {
    for (const n of orders) {
      const v = row.values[String(n)];
      if (v == null || !Number.isFinite(v)) continue;
      if (kind === 'Y' && Math.abs(v) > 4) continue;
      minY = Math.min(minY, v);
      maxY = Math.max(maxY, v);
    }
  }
  if (minY === maxY) {
    minY -= 1;
    maxY += 1;
  }
  const pad = 0.08 * (maxY - minY);
  minY -= pad;
  maxY += pad;

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) =>
    padT + plotH - ((y - minY) / (maxY - minY)) * plotH;

  const zeroY = toY(0);

  return (
    <div
      className={`space-y-2 ${className}`}
      role="img"
      aria-label={`${kind}ₙ(x) for orders ${orders.join(', ')}`}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={`h-${f}`}
            x1={padL}
            y1={padT + plotH * f}
            x2={padL + plotW}
            y2={padT + plotH * f}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
        ))}
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={`v-${f}`}
            x1={padL + plotW * f}
            y1={padT}
            x2={padL + plotW * f}
            y2={padT + plotH}
            stroke="#E2E8F0"
            strokeWidth={1}
          />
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
        {zeroY >= padT && zeroY <= padT + plotH ? (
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
        {orders.map((n, idx) => {
          const pts: string[] = [];
          for (const row of data) {
            const v = row.values[String(n)];
            if (v == null || !Number.isFinite(v)) continue;
            if (kind === 'Y' && Math.abs(v) > 4) continue;
            pts.push(`${toX(row.x).toFixed(1)},${toY(v).toFixed(1)}`);
          }
          if (pts.length < 2) return null;
          return (
            <polyline
              key={n}
              fill="none"
              stroke={COLORS[idx % COLORS.length]}
              strokeWidth={2}
              points={pts.join(' ')}
            />
          );
        })}
        <text
          x={padL + plotW / 2}
          y={height - 10}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={11}
        >
          x
        </text>
        <text
          x={14}
          y={padT + 8}
          className="fill-muted-foreground"
          fontSize={11}
        >
          {kind}ₙ(x)
        </text>
      </svg>
      <ul className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        {orders.map((n, idx) => (
          <li key={n} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-4 rounded-sm"
              style={{ background: COLORS[idx % COLORS.length] }}
            />
            {kind}
            <sub>{n}</sub>
          </li>
        ))}
      </ul>
    </div>
  );
}
