'use client';

import { roundN } from './calculation';
import type { RollLengthBreakdown } from './types';

interface Props {
  breakdown: RollLengthBreakdown | null;
  outerUnit: string;
  innerUnit: string;
  thicknessUnit: string;
  lengthUnit: string;
}

/** Simplified concentric + spiral roll visualization (relative geometry). */
export function RollDiagram({
  breakdown,
  outerUnit,
  innerUnit,
  thicknessUnit,
  lengthUnit,
}: Props) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 90;

  if (!breakdown || !Number.isFinite(breakdown.outerM) || breakdown.outerM <= 0) {
    return (
      <div
        className="flex h-[220px] items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-xs text-muted-foreground"
        role="img"
        aria-label="Roll diagram placeholder"
      >
        Enter valid dimensions to preview the roll.
      </div>
    );
  }

  const D = breakdown.outerM;
  const d = Math.max(0, breakdown.innerM);
  const outerR = maxR;
  const innerR = d > 0 ? Math.max(6, (d / D) * maxR) : 6;
  const layers = Math.min(
    12,
    Math.max(2, Math.round(Number.isFinite(breakdown.approxTurns) ? breakdown.approxTurns / 8 : 4))
  );

  const rings: number[] = [];
  for (let i = 1; i < layers; i++) {
    rings.push(innerR + ((outerR - innerR) * i) / layers);
  }

  // Spiral path (simplified Archimedean spiral between inner and outer)
  const spiralPts: string[] = [];
  const turns = 3.5;
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ang = t * turns * Math.PI * 2;
    const r = innerR + (outerR - innerR) * t;
    const x = cx + r * Math.cos(ang);
    const y = cy + r * Math.sin(ang);
    spiralPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
  }

  return (
    <figure className="rounded-xl border border-border bg-white px-3 py-3">
      <figcaption className="text-xs font-semibold text-accent">
        Roll visualization
      </figcaption>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto mt-2 h-auto w-full max-w-[240px]"
        role="img"
        aria-label={`Roll with outer diameter ${roundN(breakdown.outerDisplay, 3)} ${outerUnit}, inner ${roundN(breakdown.innerDisplay, 3)} ${innerUnit}`}
      >
        <circle
          cx={cx}
          cy={cy}
          r={outerR}
          fill="#e8f0f2"
          stroke="#163c43"
          strokeWidth={2}
        />
        {rings.map((r) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#9bb5bb"
            strokeWidth={0.8}
            opacity={0.7}
          />
        ))}
        <path
          d={spiralPts.join(' ')}
          fill="none"
          stroke="#2a6b75"
          strokeWidth={1.2}
          opacity={0.85}
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerR}
          fill="#f8fafb"
          stroke="#163c43"
          strokeWidth={1.5}
        />
        {/* Diameter guides */}
        <line
          x1={cx - outerR}
          y1={cy}
          x2={cx + outerR}
          y2={cy}
          stroke="#163c43"
          strokeWidth={1}
          strokeDasharray="3 2"
        />
        <line
          x1={cx}
          y1={cy - innerR}
          x2={cx}
          y2={cy + innerR}
          stroke="#5a7a80"
          strokeWidth={1}
          strokeDasharray="2 2"
        />
        <text
          x={cx}
          y={cy - outerR - 8}
          textAnchor="middle"
          className="fill-accent"
          fontSize={10}
        >
          D
        </text>
        <text
          x={cx + innerR + 8}
          y={cy - 4}
          className="fill-muted-foreground"
          fontSize={9}
        >
          d
        </text>
      </svg>
      <ul className="mt-2 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
        <li>
          D: {roundN(breakdown.outerDisplay, 4)} {outerUnit}
        </li>
        <li>
          d: {roundN(breakdown.innerDisplay, 4)} {innerUnit}
        </li>
        <li>
          T: {roundN(breakdown.thicknessDisplay, 4)} {thicknessUnit}
        </li>
        <li>
          L: {roundN(breakdown.lengthDisplay, 4)} {lengthUnit}
        </li>
      </ul>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Simplified geometry — not a literal layer count. Approx. turns ≈{' '}
        {Number.isFinite(breakdown.approxTurns)
          ? roundN(breakdown.approxTurns, 1)
          : '—'}
        .
      </p>
    </figure>
  );
}
