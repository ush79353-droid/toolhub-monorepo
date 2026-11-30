'use client';

import type { BalloonArchResult, ColorAllocation } from './types';
import { formatDiameter, formatLength, fmt } from './calculation';

interface BalloonArchDiagramProps {
  result: BalloonArchResult;
}

/** Illustrative SVG — representative balloons, not one DOM node per balloon. */
export function BalloonArchDiagram({ result }: BalloonArchDiagramProps) {
  const w = 320;
  const h = 180;
  const pad = 28;
  const aspect =
    result.widthMeters > 0
      ? Math.min(2.2, Math.max(0.6, result.heightMeters / (result.widthMeters / 2)))
      : 1;
  const archW = w - pad * 2;
  const archH = Math.min(120, 70 * aspect);
  const cx = w / 2;
  const baseY = h - 24;
  const topY = baseY - archH;

  const colors =
    result.colorAllocations.length > 0
      ? result.colorAllocations
      : [{ hex: '#0d9488' } as ColorAllocation];

  const sample =
    result.archType === 'clustered'
      ? Math.min(18, Math.max(8, result.clusterCount ?? 12))
      : Math.min(24, Math.max(10, Math.round(result.baseBalloons / 3)));

  const balloons: { x: number; y: number; color: string; r: number }[] = [];
  for (let i = 0; i <= sample; i++) {
    const t = i / sample;
    const angle = Math.PI * (1 - t);
    const x = cx + (archW / 2) * Math.cos(angle);
    const y = baseY - archH * Math.sin(angle) * (archH / archH);
    const color = colors[i % colors.length]!.hex || '#0d9488';
    const r = result.archType === 'clustered' ? 7 : 6;
    balloons.push({ x, y: topY + (baseY - topY) * (1 - Math.sin(angle)), color, r });
    if (result.archType === 'clustered') {
      balloons.push({
        x: x + 5,
        y: topY + (baseY - topY) * (1 - Math.sin(angle)) + 4,
        color: colors[(i + 1) % colors.length]!.hex || '#0d9488',
        r: 5,
      });
    }
  }

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Illustrative ${result.archType} balloon arch`}
      >
        <line
          x1={pad}
          y1={baseY}
          x2={w - pad}
          y2={baseY}
          stroke="#94a3b8"
          strokeWidth={1}
        />
        <path
          d={`M ${pad} ${baseY} Q ${cx} ${topY - 10} ${w - pad} ${baseY}`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        {balloons.map((b, i) => (
          <circle
            key={i}
            cx={b.x}
            cy={b.y}
            r={b.r}
            fill={b.color}
            opacity={0.9}
            stroke="#fff"
            strokeWidth={0.5}
          />
        ))}
        <text
          x={cx}
          y={baseY + 14}
          textAnchor="middle"
          style={{ fontSize: 10 }}
          className="fill-muted-foreground"
        >
          W {formatLength(result.widthMeters, result.dimUnit, 2)}
        </text>
        <text
          x={10}
          y={(topY + baseY) / 2}
          style={{ fontSize: 10 }}
          className="fill-muted-foreground"
        >
          H {formatLength(result.heightMeters, result.dimUnit, 2)}
        </text>
        <text
          x={cx}
          y={18}
          textAnchor="middle"
          style={{ fontSize: 10 }}
          className="fill-accent"
        >
          Ø {formatDiameter(result.balloonDiameterMeters, result.diameterUnit)} · ~
          {fmt(result.recommendedBalloons, 0)} balloons
        </text>
      </svg>
      <p className="mt-1 text-center text-[11px] text-muted-foreground">
        Illustrative pattern — not every balloon is drawn.
      </p>
    </div>
  );
}
