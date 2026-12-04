'use client';

import type { DiamondShape } from './types';
import { DIAMOND_SHAPE_LABELS } from './types';

interface Props {
  shape: DiamondShape;
}

/** Simple SVG gem silhouettes — decorative, not to scale. */
export function DiamondIllustration({ shape }: Props) {
  const label = DIAMOND_SHAPE_LABELS[shape];

  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-muted/20 px-4 py-5">
      <svg
        viewBox="0 0 160 160"
        className="h-36 w-36 max-w-full"
        role="img"
        aria-label={`${label} diamond illustration`}
      >
        <title>{label} diamond</title>
        {shape === 'round' ? <RoundFacet /> : <FancySilhouette shape={shape} />}
      </svg>
      <p className="text-xs text-muted-foreground">{label} · illustrative only</p>
    </div>
  );
}

function RoundFacet() {
  return (
    <g>
      <circle cx="80" cy="80" r="58" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="2" />
      <circle cx="80" cy="80" r="42" fill="#bfdbfe" opacity="0.9" />
      <polygon
        points="80,28 112,68 80,132 48,68"
        fill="#60a5fa"
        opacity="0.85"
      />
      <polygon points="80,28 112,68 80,80" fill="#dbeafe" opacity="0.95" />
      <polygon points="48,68 80,80 80,132" fill="#3b82f6" opacity="0.7" />
      <polygon points="112,68 80,80 80,132" fill="#2563eb" opacity="0.65" />
      <line x1="80" y1="28" x2="80" y2="132" stroke="#1e40af" strokeWidth="0.75" opacity="0.5" />
      <line x1="48" y1="68" x2="112" y2="68" stroke="#1e40af" strokeWidth="0.75" opacity="0.5" />
    </g>
  );
}

function FancySilhouette({ shape }: { shape: DiamondShape }) {
  const common = {
    fill: '#93c5fd',
    stroke: '#1d4ed8',
    strokeWidth: 2 as const,
  };

  switch (shape) {
    case 'oval':
      return <ellipse cx="80" cy="80" rx="42" ry="58" {...common} />;
    case 'princess':
    case 'asscher':
      return (
        <rect x="36" y="36" width="88" height="88" rx="4" {...common} />
      );
    case 'emerald':
    case 'radiant':
      return (
        <rect x="28" y="44" width="104" height="72" rx="6" {...common} />
      );
    case 'baguette':
      return (
        <rect x="48" y="30" width="64" height="100" rx="3" {...common} />
      );
    case 'cushion':
      return (
        <rect x="40" y="40" width="80" height="80" rx="18" {...common} />
      );
    case 'pear':
      return (
        <path
          d="M80 24 C108 48 118 92 80 140 C42 92 52 48 80 24 Z"
          {...common}
        />
      );
    case 'marquise':
      return (
        <path
          d="M80 18 C118 60 118 100 80 142 C42 100 42 60 80 18 Z"
          {...common}
        />
      );
    case 'heart':
      return (
        <path
          d="M80 138 C40 104 24 78 40 52 C52 34 72 38 80 54 C88 38 108 34 120 52 C136 78 120 104 80 138 Z"
          {...common}
        />
      );
    case 'trillion':
      return (
        <polygon points="80,26 132,128 28,128" {...common} />
      );
    default:
      return <circle cx="80" cy="80" r="50" {...common} />;
  }
}
