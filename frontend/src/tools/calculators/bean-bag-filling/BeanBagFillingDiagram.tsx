'use client';

import type { BeanBagFillingResult } from './types';
import { fmt } from './calculation';

interface BeanBagFillingDiagramProps {
  result: BeanBagFillingResult | null;
}

export function BeanBagFillingDiagram({ result }: BeanBagFillingDiagramProps) {
  if (!result) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-sm text-muted-foreground">
        Enter dimensions to preview fill level.
      </div>
    );
  }

  const fill =
    result.mode === 'refill'
      ? Math.min(
          100,
          Math.max(
            result.currentFillPercent ?? 0,
            result.targetFillPercent,
          ),
        )
      : result.targetFillPercent;
  const fillH = Math.max(4, (fill / 100) * 90);

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <svg
        viewBox="0 0 280 160"
        className="h-auto w-full"
        role="img"
        aria-label={`${result.shape} bean bag at about ${fmt(fill, 0)}% fill`}
      >
        {result.shape === 'spherical' ? (
          <>
            <circle
              cx={140}
              cy={80}
              r={55}
              fill="#f1f5f9"
              stroke="#64748b"
              strokeWidth={2}
            />
            <clipPath id="bb-sphere">
              <circle cx={140} cy={80} r={53} />
            </clipPath>
            <rect
              x={85}
              y={135 - fillH}
              width={110}
              height={fillH}
              fill="#fcd34d"
              opacity={0.85}
              clipPath="url(#bb-sphere)"
            />
          </>
        ) : result.shape === 'cylindrical' ? (
          <>
            <ellipse cx={140} cy={35} rx={50} ry={12} fill="#e2e8f0" stroke="#64748b" />
            <path
              d="M90 35 V120 Q140 145 190 120 V35"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth={2}
            />
            <rect
              x={92}
              y={120 - fillH * 0.85}
              width={96}
              height={fillH * 0.85}
              fill="#fcd34d"
              opacity={0.85}
            />
            <ellipse cx={140} cy={120} rx={50} ry={12} fill="#cbd5e1" stroke="#64748b" />
          </>
        ) : (
          <>
            <path
              d="M70 40 L200 30 L230 110 L90 130 Z"
              fill="#f8fafc"
              stroke="#64748b"
              strokeWidth={2}
            />
            <path
              d={`M70 ${40 + (90 - fillH) * 0.7} L200 ${30 + (90 - fillH) * 0.7} L230 ${110} L90 ${130} Z`}
              fill="#fcd34d"
              opacity={0.8}
            />
            <text x={95} y={148} style={{ fontSize: 9 }} className="fill-muted-foreground">
              L · W · H (rectangular approx.)
            </text>
          </>
        )}
        <text
          x={140}
          y={18}
          textAnchor="middle"
          style={{ fontSize: 11 }}
          className="fill-accent"
        >
          ~{fmt(fill, 0)}% fill · {fmt(result.requiredFillMassKg, 2)} kg
        </text>
      </svg>
      <p className="mt-1 text-center text-[11px] text-muted-foreground">
        Illustrative — not a fabric deformation model.
      </p>
    </div>
  );
}
