'use client';

import type { ReactNode } from 'react';
import type { ChristmasTreeResult } from './types';

interface Props {
  result: ChristmasTreeResult | null;
}

/** Lightweight SVG preview — decorative, not a CAD render. */
export function ChristmasTreePreview({ result }: Props) {
  const rotations = result?.rotations ?? 0;
  const baubles = result?.baubleCount ?? 0;
  const helixDots = Math.min(36, Math.max(0, Math.round(rotations * 2)));
  const baubleDots = Math.min(40, Math.max(0, Math.round(baubles / 8)));

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <PreviewCard label="Plain tree">
        <TreeSvg showHelix={false} helixCount={0} baubleCount={0} />
      </PreviewCard>
      <PreviewCard label="With strands">
        <TreeSvg
          showHelix={helixDots > 0}
          helixCount={helixDots}
          baubleCount={0}
        />
      </PreviewCard>
      <PreviewCard label="With baubles">
        <TreeSvg
          showHelix={helixDots > 0}
          helixCount={Math.min(12, helixDots)}
          baubleCount={baubleDots}
        />
      </PreviewCard>
    </div>
  );
}

function PreviewCard({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/20 px-2 py-3 text-center">
      <div className="mx-auto flex h-28 items-end justify-center">{children}</div>
      <p className="mt-2 text-xs font-medium text-accent">{label}</p>
    </div>
  );
}

function TreeSvg({
  showHelix,
  helixCount,
  baubleCount,
}: {
  showHelix: boolean;
  helixCount: number;
  baubleCount: number;
}) {
  const W = 80;
  const H = 100;
  const tipX = 40;
  const tipY = 8;
  const baseY = 82;
  const leftX = 12;
  const rightX = 68;

  const helix: { cx: number; cy: number }[] = [];
  for (let i = 0; i < helixCount; i++) {
    const t = (i + 0.5) / Math.max(1, helixCount);
    const y = tipY + t * (baseY - tipY);
    const half = ((y - tipY) / (baseY - tipY)) * ((rightX - leftX) / 2);
    const side = i % 2 === 0 ? -1 : 1;
    helix.push({ cx: tipX + side * half * 0.75, cy: y });
  }

  const baubles: { cx: number; cy: number }[] = [];
  for (let i = 0; i < baubleCount; i++) {
    const t = (i + 1) / (baubleCount + 1);
    const y = tipY + 10 + t * (baseY - tipY - 18);
    const half = ((y - tipY) / (baseY - tipY)) * ((rightX - leftX) / 2) * 0.7;
    const angle = (i * 2.4) % (Math.PI * 2);
    baubles.push({
      cx: tipX + Math.cos(angle) * half,
      cy: y + Math.sin(angle) * 2,
    });
  }

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden
      className="overflow-visible"
    >
      <polygon
        points={`${tipX},${tipY} ${leftX},${baseY} ${rightX},${baseY}`}
        fill="#2f6b4f"
        opacity={0.9}
      />
      <rect
        x={36}
        y={82}
        width={8}
        height={14}
        rx={1}
        fill="#8b5a2b"
      />
      {showHelix
        ? helix.map((p, i) => (
            <circle
              key={`h-${i}`}
              cx={p.cx}
              cy={p.cy}
              r={1.6}
              fill="#f5d76e"
            />
          ))
        : null}
      {baubles.map((p, i) => (
        <circle
          key={`b-${i}`}
          cx={p.cx}
          cy={p.cy}
          r={2.4}
          fill={i % 3 === 0 ? '#c0392b' : i % 3 === 1 ? '#2980b9' : '#f1c40f'}
        />
      ))}
    </svg>
  );
}
