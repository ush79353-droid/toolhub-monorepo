'use client';

import type { LightingGrid } from './types';

interface Props {
  grid: LightingGrid | null;
}

/** Original SVG planning grid — not a photometric layout. */
export function LightingLayoutDiagram({ grid }: Props) {
  if (!grid) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter room dimensions and a positive bulb count to preview a simple
        spacing grid.
      </p>
    );
  }

  const w = 320;
  const h = 200;
  const pad = 24;
  const scaleX = (grid.lengthCm > 0 ? (w - pad * 2) / grid.lengthCm : 1);
  const scaleY = (grid.widthCm > 0 ? (h - pad * 2) / grid.widthCm : 1);
  const markers: { x: number; y: number }[] = [];
  let placed = 0;
  for (let r = 0; r < grid.rows && placed < grid.bulbCount; r++) {
    for (let c = 0; c < grid.cols && placed < grid.bulbCount; c++) {
      const xCm = grid.marginXCm + c * grid.spacingXCm;
      const yCm = grid.marginYCm + r * grid.spacingYCm;
      markers.push({
        x: pad + xCm * scaleX,
        y: pad + yCm * scaleY,
      });
      placed += 1;
    }
  }

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-auto w-full max-w-md"
      role="img"
      aria-label={`Lighting layout ${grid.cols} by ${grid.rows} for ${grid.bulbCount} bulbs`}
    >
      <rect
        x={pad}
        y={pad}
        width={w - pad * 2}
        height={h - pad * 2}
        fill="#f8fafc"
        stroke="#163c43"
        strokeWidth={2}
        rx={4}
      />
      {markers.map((m, i) => (
        <circle key={i} cx={m.x} cy={m.y} r={6} fill="#163c43" />
      ))}
      <text
        x={w / 2}
        y={h - 6}
        textAnchor="middle"
        fontSize={10}
        className="fill-muted-foreground"
      >
        {grid.cols}×{grid.rows} grid · {grid.bulbCount} fixtures (planning only)
      </text>
    </svg>
  );
}
