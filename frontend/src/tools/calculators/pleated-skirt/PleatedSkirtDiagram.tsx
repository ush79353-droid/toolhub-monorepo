'use client';

import type { PleatType } from './types';
import { PLEAT_TYPE_LABELS } from './types';

interface PleatedSkirtDiagramProps {
  pleatType: PleatType;
  waistLabel: string;
  lengthLabel: string;
  pleatWidthLabel: string;
  fabricWidthLabel: string;
  wbLengthLabel: string;
  wbWidthLabel: string;
}

export function PleatedSkirtDiagram({
  pleatType,
  waistLabel,
  lengthLabel,
  pleatWidthLabel,
  fabricWidthLabel,
  wbLengthLabel,
  wbWidthLabel,
}: PleatedSkirtDiagramProps) {
  const isKnife = pleatType === 'knife';

  return (
    <div className="space-y-3 rounded-xl border border-border bg-white p-3">
      <p className="text-[13px] font-semibold text-accent">
        Measurement guide · {PLEAT_TYPE_LABELS[pleatType]}
      </p>
      <svg
        viewBox="0 0 320 200"
        className="mx-auto h-auto w-full max-w-[320px]"
        role="img"
        aria-label={`Pleated skirt fabric diagram for ${PLEAT_TYPE_LABELS[pleatType]}. Waist ${waistLabel}, length ${lengthLabel}, fabric width ${fabricWidthLabel}.`}
      >
        {/* Flat fabric panel */}
        <rect
          x="20"
          y="30"
          width="200"
          height="120"
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="2"
          rx="4"
        />
        {/* Pleat fold lines */}
        {isKnife
          ? [50, 80, 110, 140, 170].map((x) => (
              <g key={x}>
                <line
                  x1={x}
                  y1="30"
                  x2={x}
                  y2="150"
                  stroke="#163c43"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <path
                  d={`M ${x - 8} 40 L ${x} 48 L ${x - 8} 56`}
                  fill="none"
                  stroke="#c45c6a"
                  strokeWidth="1.5"
                />
              </g>
            ))
          : [55, 95, 135, 175].map((x) => (
              <g key={x}>
                <line
                  x1={x - 12}
                  y1="30"
                  x2={x - 12}
                  y2="150"
                  stroke="#163c43"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <line
                  x1={x + 12}
                  y1="30"
                  x2={x + 12}
                  y2="150"
                  stroke="#163c43"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <path
                  d={`M ${x - 12} 45 L ${x} 52 L ${x + 12} 45`}
                  fill="none"
                  stroke="#c45c6a"
                  strokeWidth="1.5"
                />
              </g>
            ))}
        {/* Length arrow */}
        <line
          x1="12"
          y1="30"
          x2="12"
          y2="150"
          stroke="#c45c6a"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />
        <text x="8" y="95" fill="#163c43" fontSize="9" textAnchor="end">
          L
        </text>
        {/* Width arrow */}
        <line
          x1="20"
          y1="168"
          x2="220"
          y2="168"
          stroke="#c45c6a"
          strokeWidth="1.5"
        />
        <text x="120" y="182" fill="#163c43" fontSize="9" textAnchor="middle">
          Fabric W
        </text>
        {/* Waistband strip */}
        <rect
          x="240"
          y="50"
          width="60"
          height="24"
          fill="#f5e6e8"
          stroke="#163c43"
          strokeWidth="1.5"
          rx="2"
        />
        <text x="270" y="45" fill="#163c43" fontSize="8" textAnchor="middle">
          Waistband
        </text>
        <defs>
          <marker
            id="arrow"
            markerWidth="6"
            markerHeight="6"
            refX="3"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#c45c6a" />
          </marker>
        </defs>
      </svg>
      <dl className="grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground sm:grid-cols-3">
        <div>
          <dt className="font-medium text-accent">Waist</dt>
          <dd className="tabular-nums">{waistLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Skirt length</dt>
          <dd className="tabular-nums">{lengthLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Pleat width</dt>
          <dd className="tabular-nums">{pleatWidthLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Fabric width</dt>
          <dd className="tabular-nums">{fabricWidthLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">WB length</dt>
          <dd className="tabular-nums">{wbLengthLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">WB width</dt>
          <dd className="tabular-nums">{wbWidthLabel}</dd>
        </div>
      </dl>
      <p className="text-[11px] text-muted-foreground">
        {isKnife
          ? 'Knife: folds face one direction.'
          : 'Box: folds meet symmetrically at the center of each pleat.'}
      </p>
    </div>
  );
}
