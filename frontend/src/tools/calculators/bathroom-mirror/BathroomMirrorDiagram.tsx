'use client';

import type { BathroomMirrorResult } from './types';
import { convertMmToLength, formatMeasurement, fmt } from './calculation';

interface BathroomMirrorDiagramProps {
  result: BathroomMirrorResult | null;
  error?: boolean;
}

export function BathroomMirrorDiagram({
  result,
  error,
}: BathroomMirrorDiagramProps) {
  if (error || !result) {
    return (
      <div
        className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-sm text-muted-foreground"
        role="img"
        aria-label="Mirror preview unavailable"
      >
        Enter valid vanity and ceiling measurements to preview.
      </div>
    );
  }

  const u = result.unit;
  const W = 320;
  const H = 260;
  const floorY = 230;
  const ceilY = 20;
  const roomH = floorY - ceilY;
  const scale = roomH / result.ceilingHeightMm;
  const vanityTop = floorY - result.vanityHeightMm * scale;
  const vanityH = result.vanityHeightMm * scale;
  const vanityW = Math.min(220, result.vanityWidthMm * scale * 0.9);
  const vanityX = (W - vanityW) / 2;
  const mirrorBottom = floorY - result.bottomHeightMm * scale;
  const mirrorTop = floorY - result.topHeightMm * scale;

  const drawMirrors = () => {
    if (result.mirrorType === 'circular') {
      const d = (result.recommendedDiameterMm ?? 0) * scale;
      const cx = W / 2;
      const cy = (mirrorBottom + mirrorTop) / 2;
      return (
        <circle
          cx={cx}
          cy={cy}
          r={d / 2}
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth={2}
        />
      );
    }
    if (result.mirrorType === 'double') {
      const gap = (result.doubleMirrorGapMm ?? 0) * scale;
      const eachW =
        ((result.recommendedWidthMm ?? result.recommendedDiameterMm ?? 0) *
          scale);
      const eachH =
        (result.recommendedHeightMm ?? result.recommendedDiameterMm ?? 0) *
        scale;
      const total = 2 * eachW + gap;
      const start = (W - total) / 2;
      const y = mirrorBottom - eachH;
      if (result.doubleMirrorShape === 'circular') {
        const r = eachW / 2;
        return (
          <>
            <circle
              cx={start + r}
              cy={y + r}
              r={r}
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth={2}
            />
            <circle
              cx={start + eachW + gap + r}
              cy={y + r}
              r={r}
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth={2}
            />
          </>
        );
      }
      return (
        <>
          <rect
            x={start}
            y={y}
            width={eachW}
            height={eachH}
            rx={4}
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth={2}
          />
          <rect
            x={start + eachW + gap}
            y={y}
            width={eachW}
            height={eachH}
            rx={4}
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth={2}
          />
        </>
      );
    }
    const mw = (result.recommendedWidthMm ?? 0) * scale;
    const mh = (result.recommendedHeightMm ?? 0) * scale;
    return (
      <rect
        x={(W - mw) / 2}
        y={mirrorBottom - mh}
        width={mw}
        height={mh}
        rx={4}
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth={2}
      />
    );
  };

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Bathroom mirror layout: ${result.sizeLabel}`}
      >
        <line
          x1={24}
          y1={ceilY}
          x2={W - 24}
          y2={ceilY}
          stroke="#94a3b8"
          strokeWidth={2}
        />
        <text x={28} y={ceilY - 4} style={{ fontSize: 9 }} className="fill-muted-foreground">
          Ceiling
        </text>
        <line
          x1={24}
          y1={floorY}
          x2={W - 24}
          y2={floorY}
          stroke="#64748b"
          strokeWidth={2}
        />
        <rect
          x={vanityX}
          y={vanityTop}
          width={vanityW}
          height={vanityH}
          fill="#f1f5f9"
          stroke="#475569"
          strokeWidth={1.5}
        />
        <ellipse
          cx={W / 2}
          cy={vanityTop + vanityH * 0.28}
          rx={vanityW * 0.18}
          ry={vanityH * 0.12}
          fill="#cbd5e1"
          stroke="#64748b"
          strokeWidth={1}
        />
        {drawMirrors()}
        <text
          x={W / 2}
          y={floorY + 14}
          textAnchor="middle"
          style={{ fontSize: 9 }}
          className="fill-muted-foreground"
        >
          Vanity W {formatMeasurement(result.vanityWidthMm, u, 1)} · H{' '}
          {formatMeasurement(result.vanityHeightMm, u, 1)}
        </text>
        <text
          x={W / 2}
          y={mirrorTop - 6}
          textAnchor="middle"
          style={{ fontSize: 9 }}
          className="fill-accent"
        >
          {result.sizeLabel}
        </text>
        <text
          x={8}
          y={(vanityTop + floorY) / 2}
          style={{ fontSize: 8 }}
          className="fill-muted-foreground"
        >
          {fmt(convertMmToLength(result.vanityHeightMm, u), 1)}
          {u}
        </text>
      </svg>
      <p className="mt-1 text-center text-[11px] text-muted-foreground">
        Illustrative proportions — gap{' '}
        {formatMeasurement(result.vanityGapMm, u, 1)}, clearance{' '}
        {formatMeasurement(result.actualCeilingClearanceMm, u, 1)}
      </p>
    </div>
  );
}
