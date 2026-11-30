'use client';

import type { BlindSizeResult } from './types';
import { formatFractionalInches, fmt } from './calculation';

interface BlindSizeDiagramProps {
  result: BlindSizeResult | null;
}

export function BlindSizeDiagram({ result }: BlindSizeDiagramProps) {
  if (!result) {
    return (
      <div
        className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-sm text-muted-foreground"
        role="img"
        aria-label="Window diagram unavailable"
      >
        Enter valid window measurements to preview mount layout.
      </div>
    );
  }

  const W = 320;
  const H = 260;
  const isInside = result.mountType === 'inside';
  const frameX = isInside ? 70 : 55;
  const frameY = isInside ? 40 : 50;
  const frameW = isInside ? 180 : 160;
  const frameH = isInside ? 160 : 140;
  const blindX = isInside ? frameX + 8 : frameX - 18;
  const blindY = isInside ? frameY + 6 : frameY - 22;
  const blindW = isInside ? frameW - 16 : frameW + 36;
  const blindH = isInside ? frameH - 12 : frameH + 40;

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto h-auto w-full max-w-sm"
        role="img"
        aria-label={`${result.mountType} mount window diagram, order ${formatFractionalInches(result.orderingWidthIn)} by ${formatFractionalInches(result.orderingHeightIn)} inches`}
      >
        <text
          x={W / 2}
          y={18}
          textAnchor="middle"
          className="fill-slate-700"
          fontSize={12}
          fontWeight={600}
        >
          {isInside ? 'Inside mount' : 'Outside mount'}
        </text>

        {/* Window opening */}
        <rect
          x={frameX}
          y={frameY}
          width={frameW}
          height={frameH}
          fill="#f8fafc"
          stroke="#334155"
          strokeWidth={3}
        />

        {/* Blind / headrail */}
        <rect
          x={blindX}
          y={blindY}
          width={blindW}
          height={Math.min(14, blindH)}
          fill="#0d9488"
          opacity={0.9}
        />
        <rect
          x={blindX}
          y={blindY + 12}
          width={blindW}
          height={Math.max(20, blindH - 14)}
          fill="#5eead4"
          opacity={0.45}
          stroke="#0f766e"
          strokeWidth={1}
        />

        {/* Width labels */}
        <text
          x={frameX + frameW / 2}
          y={frameY - 6}
          textAnchor="middle"
          fontSize={10}
          className="fill-slate-600"
        >
          W {formatFractionalInches(result.measuredWidthIn)} in
        </text>
        <text
          x={frameX + frameW + 8}
          y={frameY + frameH / 2}
          fontSize={10}
          className="fill-slate-600"
          transform={`rotate(90 ${frameX + frameW + 8} ${frameY + frameH / 2})`}
        >
          H {formatFractionalInches(result.measuredHeightIn)} in
        </text>

        {!isInside ? (
          <>
            <text
              x={blindX + blindW / 2}
              y={blindY + blindH + 16}
              textAnchor="middle"
              fontSize={10}
              className="fill-teal-800"
            >
              Order {fmt(result.orderingWidthIn, 2)} ×{' '}
              {fmt(result.orderingHeightIn, 2)} in
            </text>
          </>
        ) : (
          <text
            x={W / 2}
            y={H - 16}
            textAnchor="middle"
            fontSize={10}
            className="fill-teal-800"
          >
            Order W {formatFractionalInches(result.orderingWidthIn)} · H{' '}
            {formatFractionalInches(result.orderingHeightIn)} in
          </text>
        )}

        {isInside ? (
          <text
            x={W / 2}
            y={H - 32}
            textAnchor="middle"
            fontSize={9}
            className="fill-slate-500"
          >
            Recess · three-point W/H
          </text>
        ) : (
          <text
            x={W / 2}
            y={H - 32}
            textAnchor="middle"
            fontSize={9}
            className="fill-slate-500"
          >
            Overlaps beyond opening
          </text>
        )}
      </svg>
    </div>
  );
}
