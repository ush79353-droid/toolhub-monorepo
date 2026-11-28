'use client';

import type { TieKnot, TipPosition } from './types';
import { KNOT_LABELS, TIP_LABELS } from './types';

interface TieLengthDiagramProps {
  knot: TieKnot;
  tipPosition: TipPosition;
  fitHint?: 'ok' | 'short' | 'long';
}

export function TieLengthDiagram({
  knot,
  tipPosition,
  fitHint = 'ok',
}: TieLengthDiagramProps) {
  const tipY =
    tipPosition === 'top-buckle'
      ? 128
      : tipPosition === 'bottom-buckle'
        ? 148
        : tipPosition === 'custom'
          ? 140
          : 138;

  const knotLabel =
    knot === 'full-windsor' ? 'Wide' : knot === 'half-windsor' ? 'Med' : 'Slim';

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        {KNOT_LABELS[knot]} · {TIP_LABELS[tipPosition]}
      </p>
      <svg
        viewBox="0 0 200 180"
        className="mx-auto h-auto w-full max-w-[220px]"
        role="img"
        aria-label={`Necktie diagram: ${KNOT_LABELS[knot]} knot, tip near ${TIP_LABELS[tipPosition]}. Conceptual fit guide.`}
      >
        {/* Collar */}
        <ellipse
          cx="100"
          cy="28"
          rx="36"
          ry="14"
          fill="#e8eef0"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <text x="100" y="18" textAnchor="middle" fontSize="8" fill="#163c43">
          Collar
        </text>

        {/* Knot */}
        <path
          d={
            knot === 'full-windsor'
              ? 'M78 40 L100 72 L122 40 Z'
              : knot === 'half-windsor'
                ? 'M82 42 L100 68 L118 42 Z'
                : 'M86 44 L100 64 L114 44 Z'
          }
          fill="#163c43"
          opacity="0.85"
        />
        <text x="148" y="58" fontSize="8" fill="#163c43">
          Knot ({knotLabel})
        </text>

        {/* Front blade */}
        <path
          d={`M100 68 L88 ${tipY} L100 ${tipY + 10} L112 ${tipY} Z`}
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="1.3"
        />
        {/* Back blade peek */}
        <path
          d={`M100 70 L96 ${tipY - 8} L100 ${tipY - 2} L104 ${tipY - 8} Z`}
          fill="#b8ced4"
          stroke="#163c43"
          strokeWidth="0.8"
          opacity="0.7"
        />

        {/* Belt buckle */}
        <rect
          x="78"
          y="132"
          width="44"
          height="18"
          rx="2"
          fill="none"
          stroke="#c45c26"
          strokeWidth="1.5"
        />
        <text x="100" y="144" textAnchor="middle" fontSize="7" fill="#c45c26">
          Buckle
        </text>

        {/* Tip marker */}
        <circle cx="100" cy={tipY + 10} r="3" fill="#c45c26" />
        <text
          x="155"
          y={tipY + 12}
          fontSize="8"
          fill="#c45c26"
        >
          Tip
        </text>

        {fitHint === 'short' ? (
          <text x="100" y="172" textAnchor="middle" fontSize="8" fill="#b91c1c">
            Too short — tip above buckle
          </text>
        ) : fitHint === 'long' ? (
          <text x="100" y="172" textAnchor="middle" fontSize="8" fill="#b91c1c">
            Too long — tip below belt
          </text>
        ) : (
          <text x="100" y="172" textAnchor="middle" fontSize="8" fill="#163c43">
            Aim tip at buckle
          </text>
        )}
      </svg>
    </div>
  );
}
