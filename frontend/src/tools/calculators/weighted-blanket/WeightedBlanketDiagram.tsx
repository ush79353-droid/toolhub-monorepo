'use client';

import type { BlanketMode } from './types';
import { MODE_LABELS } from './types';

interface WeightedBlanketDiagramProps {
  mode: BlanketMode;
}

export function WeightedBlanketDiagram({ mode }: WeightedBlanketDiagramProps) {
  const couple = mode === 'couple';

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        {MODE_LABELS[mode]} preview
      </p>
      <svg
        viewBox="0 0 240 160"
        className="mx-auto h-auto w-full max-w-[240px]"
        role="img"
        aria-label={`Conceptual ${MODE_LABELS[mode]} weighted blanket on a bed.`}
      >
        {/* Bed frame */}
        <rect
          x="30"
          y="50"
          width="180"
          height="90"
          rx="6"
          fill="#e8eef0"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        {/* Mattress */}
        <rect
          x="40"
          y="58"
          width="160"
          height="70"
          rx="4"
          fill="#f8fafb"
          stroke="#163c43"
          strokeWidth="1"
        />
        {/* Weighted blanket */}
        <rect
          x={couple ? 48 : 55}
          y="70"
          width={couple ? 144 : 130}
          height="48"
          rx="3"
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="1.4"
        />
        {/* Weight bead dots */}
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: couple ? 8 : 7 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={(couple ? 58 : 65) + col * 16}
              cy={78 + row * 8}
              r="1.6"
              fill="#163c43"
              opacity="0.35"
            />
          )),
        )}
        {/* Pillows / people marks */}
        <ellipse
          cx={couple ? 85 : 120}
          cy="64"
          rx="18"
          ry="8"
          fill="#c45c26"
          opacity="0.35"
        />
        {couple ? (
          <ellipse
            cx="155"
            cy="64"
            rx="18"
            ry="8"
            fill="#c45c26"
            opacity="0.35"
          />
        ) : null}
        <text x="120" y="150" textAnchor="middle" fontSize="9" fill="#163c43">
          Conceptual — not to scale
        </text>
      </svg>
    </div>
  );
}
