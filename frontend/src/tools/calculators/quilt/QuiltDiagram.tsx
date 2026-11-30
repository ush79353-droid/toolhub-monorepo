'use client';

import type { QuiltFabricType } from './types';
import { FABRIC_TYPE_LABELS } from './types';

interface QuiltDiagramProps {
  fabricType: QuiltFabricType;
  panelCount: number;
  quiltLabel: string;
  layerLabel: string;
  overhangLabel: string;
  boltLabel: string;
}

export function QuiltDiagram({
  fabricType,
  panelCount,
  quiltLabel,
  layerLabel,
  overhangLabel,
  boltLabel,
}: QuiltDiagramProps) {
  const panels = Math.min(Math.max(panelCount || 1, 1), 6);
  const panelW = 180 / panels;

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        {FABRIC_TYPE_LABELS[fabricType]} layout guide
      </p>
      <svg
        viewBox="0 0 280 180"
        className="mx-auto h-auto w-full max-w-[280px]"
        role="img"
        aria-label={`Quilt ${FABRIC_TYPE_LABELS[fabricType]} diagram with ${panels} panel${panels === 1 ? '' : 's'}, overhang, and quilt top.`}
      >
        {/* Layer with overhang */}
        <rect
          x="30"
          y="20"
          width="200"
          height="140"
          fill="#f5e6e8"
          stroke="#c45c6a"
          strokeWidth="1.5"
          strokeDasharray="4 2"
          rx="3"
        />
        {/* Panels */}
        {Array.from({ length: panels }).map((_, i) => (
          <rect
            key={i}
            x={40 + i * panelW}
            y="30"
            width={panelW - 2}
            height="120"
            fill="#d4e4e8"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        ))}
        {/* Quilt top */}
        <rect
          x="55"
          y="45"
          width="150"
          height="90"
          fill="none"
          stroke="#163c43"
          strokeWidth="2"
        />
        <text x="130" y="95" textAnchor="middle" fill="#163c43" fontSize="10">
          Quilt top
        </text>
        <text x="130" y="168" textAnchor="middle" fill="#163c43" fontSize="9">
          Overhang
        </text>
      </svg>
      <dl className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground sm:grid-cols-4">
        <div>
          <dt className="font-medium text-accent">Quilt</dt>
          <dd className="tabular-nums">{quiltLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Layer</dt>
          <dd className="tabular-nums">{layerLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Overhang/side</dt>
          <dd className="tabular-nums">{overhangLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Bolt</dt>
          <dd className="tabular-nums">{boltLabel}</dd>
        </div>
      </dl>
    </div>
  );
}
