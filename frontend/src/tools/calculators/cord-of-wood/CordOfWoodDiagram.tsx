'use client';

import type { CordOfWoodResult } from './types';
import { fmt } from './calculation';

interface CordOfWoodDiagramProps {
  result: CordOfWoodResult | null;
}

export function CordOfWoodDiagram({ result }: CordOfWoodDiagramProps) {
  if (!result) {
    return (
      <div
        className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-sm text-muted-foreground"
        role="img"
        aria-label="Firewood stack preview unavailable"
      >
        Enter stack dimensions to preview firewood volume.
      </div>
    );
  }

  const W = 320;
  const H = 240;
  // Proportional box within bounds using first stack ratios via cube root of volume
  const side = Math.cbrt(Math.max(result.totalVolumeFt3, 1));
  const maxDraw = 140;
  const scale = maxDraw / Math.max(side * 1.2, 1);
  const depth = Math.min(70, side * scale * 0.55);
  const width = Math.min(160, side * scale);
  const height = Math.min(110, side * scale * 0.85);
  const x = 70;
  const y = 160 - height;

  const logs = Array.from({ length: 5 }).map((_, i) => {
    const ly = y + height - 14 - i * 12;
    return (
      <ellipse
        key={i}
        cx={x + width / 2}
        cy={ly}
        rx={width * 0.42}
        ry={7}
        fill={i % 2 === 0 ? '#b45309' : '#92400e'}
        stroke="#78350f"
        strokeWidth={1}
        opacity={0.85}
      />
    );
  });

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label={`Firewood stack ${fmt(result.totalVolumeFt3, 2)} cubic feet, ${fmt(result.fullCords, 3)} full cords`}
      >
        <text
          x={W / 2}
          y={20}
          textAnchor="middle"
          fontSize={12}
          fontWeight={600}
          className="fill-amber-900"
        >
          1 Full Cord = 128 ft³
        </text>

        {/* isometric-ish stack block */}
        <polygon
          points={`${x + depth},${y - depth * 0.35} ${x + width + depth},${y - depth * 0.35} ${x + width},${y} ${x},${y}`}
          fill="#fef3c7"
          stroke="#b45309"
          strokeWidth={1.5}
        />
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="#fde68a"
          stroke="#b45309"
          strokeWidth={1.5}
        />
        <polygon
          points={`${x + width},${y} ${x + width + depth},${y - depth * 0.35} ${x + width + depth},${y + height - depth * 0.35} ${x + width},${y + height}`}
          fill="#fbbf24"
          stroke="#b45309"
          strokeWidth={1.5}
        />
        {logs}

        <text
          x={x + width / 2}
          y={y + height + 18}
          textAnchor="middle"
          fontSize={11}
          className="fill-slate-700"
        >
          V {fmt(result.totalVolumeFt3, 2)} ft³
        </text>
        <text
          x={x + width / 2}
          y={y + height + 34}
          textAnchor="middle"
          fontSize={11}
          className="fill-slate-600"
        >
          {fmt(result.fullCords, 3)} cord(s) · {fmt(result.faceCords, 3)} face
        </text>
      </svg>
    </div>
  );
}
