'use client';

import type { BedSizeResult } from './types';
import { formatMeasurement, fmt } from './calculation';

interface BedSizeDiagramProps {
  result: BedSizeResult | null;
}

export function BedSizeDiagram({ result }: BedSizeDiagramProps) {
  if (!result?.recommended) {
    return (
      <div
        className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-sm text-muted-foreground"
        role="img"
        aria-label="Bed preview unavailable"
      >
        Enter height to preview a recommended mattress footprint.
      </div>
    );
  }

  const bed = result.recommended;
  const unit = result.heightUnit;
  const W = 320;
  const H = 240;
  const pad = 36;
  const maxDrawW = W - pad * 2;
  const maxDrawH = H - pad * 2 - 20;
  const aspect = bed.widthCm / bed.lengthCm;
  let drawW = maxDrawW;
  let drawH = drawW / aspect;
  if (drawH > maxDrawH) {
    drawH = maxDrawH;
    drawW = drawH * aspect;
  }
  const x = (W - drawW) / 2;
  const y = pad;
  const fillH = drawH * 0.55;
  const sleepers = result.sleeperCount;

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label={`${bed.name} mattress ${formatMeasurement(bed.widthCm, unit)} by ${formatMeasurement(bed.lengthCm, unit)}`}
      >
        <rect
          x={x}
          y={y}
          width={drawW}
          height={drawH}
          rx={10}
          fill="#ecfdf5"
          stroke="#0d9488"
          strokeWidth={2}
        />
        {/* stylized pillows / sleepers */}
        {Array.from({ length: sleepers }).map((_, i) => {
          const sw = drawW / (sleepers + 0.4);
          const gap = (drawW - sleepers * sw) / (sleepers + 1);
          const sx = x + gap + i * (sw + gap);
          return (
            <g key={i}>
              <ellipse
                cx={sx + sw / 2}
                cy={y + 18}
                rx={sw * 0.28}
                ry={10}
                fill="#99f6e4"
                stroke="#0f766e"
                strokeWidth={1}
              />
              <rect
                x={sx + sw * 0.15}
                y={y + 28}
                width={sw * 0.7}
                height={fillH}
                rx={8}
                fill="#5eead4"
                opacity={0.55}
              />
            </g>
          );
        })}
        {/* width label */}
        <line
          x1={x}
          y1={y + drawH + 12}
          x2={x + drawW}
          y2={y + drawH + 12}
          stroke="#64748b"
          strokeWidth={1}
        />
        <text
          x={W / 2}
          y={y + drawH + 26}
          textAnchor="middle"
          className="fill-slate-600"
          fontSize={11}
        >
          W {fmt(convertForLabel(bed.widthCm, unit), unit === 'cm' ? 1 : 2)}{' '}
          {unit}
        </text>
        {/* length label */}
        <text
          x={x + drawW + 10}
          y={y + drawH / 2}
          textAnchor="start"
          className="fill-slate-600"
          fontSize={11}
          transform={`rotate(90 ${x + drawW + 10} ${y + drawH / 2})`}
        >
          L {fmt(convertForLabel(bed.lengthCm, unit), unit === 'cm' ? 1 : 2)}{' '}
          {unit}
        </text>
        <text
          x={W / 2}
          y={16}
          textAnchor="middle"
          className="fill-teal-800"
          fontSize={12}
          fontWeight={600}
        >
          {bed.name}
        </text>
      </svg>
      {result.compareBed && result.compareDiff ? (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          vs {result.compareBed.name}: ΔW{' '}
          {fmt(result.compareDiff.widthCm, 1)} cm · ΔL{' '}
          {fmt(result.compareDiff.lengthCm, 1)} cm · ΔA{' '}
          {fmt(result.compareDiff.areaIn2, 0)} in²
        </p>
      ) : null}
    </div>
  );
}

function convertForLabel(cm: number, unit: BedSizeResult['heightUnit']): number {
  if (unit === 'cm') return cm;
  if (unit === 'm') return cm / 100;
  if (unit === 'in') return cm / 2.54;
  return cm / 30.48;
}
