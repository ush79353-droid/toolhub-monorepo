'use client';

import type { PalletResult } from './types';

interface Props {
  result: PalletResult;
}

/** Compact 2D top-view of the primary layer grid. */
export function PalletStackViz({ result }: Props) {
  const pL = result.vizPalletL;
  const pW = result.vizPalletW;
  const alongL = result.vizAlongL;
  const alongW = result.vizAlongW;
  const fL = result.vizFootprintL;
  const fW = result.vizFootprintW;

  if (!(pL > 0) || !(pW > 0) || alongL <= 0 || alongW <= 0) {
    return (
      <p className="text-xs text-muted-foreground">
        No layer layout to preview.
      </p>
    );
  }

  const viewW = 280;
  const viewH = Math.max(80, (viewW * pW) / pL);
  const scaleX = viewW / pL;
  const scaleY = viewH / pW;

  const cells: { x: number; y: number; w: number; h: number; i: number }[] =
    [];
  let i = 0;
  for (let row = 0; row < alongW; row++) {
    for (let col = 0; col < alongL; col++) {
      cells.push({
        x: col * fL * scaleX,
        y: row * fW * scaleY,
        w: fL * scaleX,
        h: fW * scaleY,
        i: i++,
      });
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">
        Top view · {alongL}×{alongW} on layer · {result.layers} layers · load
        height {result.maxLoadHeightM.toFixed(3)} m
      </p>
      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className="w-full max-w-sm rounded-lg border border-border bg-white"
        role="img"
        aria-label={`Pallet layer grid ${alongL} by ${alongW}`}
      >
        <rect
          x={0}
          y={0}
          width={viewW}
          height={viewH}
          fill="#f8fafc"
          stroke="#163c43"
          strokeWidth={1.5}
        />
        {cells.map((c) => (
          <rect
            key={c.i}
            x={c.x + 0.5}
            y={c.y + 0.5}
            width={Math.max(0, c.w - 1)}
            height={Math.max(0, c.h - 1)}
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth={0.75}
          />
        ))}
      </svg>
    </div>
  );
}
