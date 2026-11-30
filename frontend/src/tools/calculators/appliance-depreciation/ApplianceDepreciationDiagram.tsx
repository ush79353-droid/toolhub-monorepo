'use client';

import type { ApplianceDepreciationResult } from './types';

interface ApplianceDepreciationDiagramProps {
  result: ApplianceDepreciationResult | null;
}

export function ApplianceDepreciationDiagram({
  result,
}: ApplianceDepreciationDiagramProps) {
  const points = result?.chartPoints ?? [
    { year: 0, value: 1000 },
    { year: 1, value: 900 },
    { year: 2, value: 810 },
    { year: 3, value: 729 },
    { year: 4, value: 656 },
  ];
  const maxV = Math.max(...points.map((p) => p.value), 1);
  const maxY = Math.max(...points.map((p) => p.year), 1);
  const w = 220;
  const h = 120;
  const pad = 20;
  const toX = (year: number) => pad + (year / maxY) * (w - pad * 2);
  const toY = (value: number) => h - pad - (value / maxV) * (h - pad * 2);
  const path = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.year)},${toY(p.value)}`)
    .join(' ');

  const age = result?.ageYears ?? 4;
  const cur = result?.currentValue ?? 656.1;
  const ageX = toX(Math.min(age, maxY));
  const ageY = toY(cur);

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        Depreciation over time
      </p>
      <svg
        viewBox={`0 0 ${w} ${h + 16}`}
        className="mx-auto h-auto w-full max-w-[240px]"
        role="img"
        aria-label="Line chart of remaining appliance value versus years."
      >
        <line
          x1={pad}
          y1={h - pad}
          x2={w - pad}
          y2={h - pad}
          stroke="#94a3b8"
          strokeWidth="1"
        />
        <line
          x1={pad}
          y1={pad}
          x2={pad}
          y2={h - pad}
          stroke="#94a3b8"
          strokeWidth="1"
        />
        <path d={path} fill="none" stroke="#163c43" strokeWidth="2" />
        <circle cx={ageX} cy={ageY} r="3.5" fill="#c45c26" />
        <text x={w / 2} y={h + 12} textAnchor="middle" fontSize="9" fill="#163c43">
          Years → value remaining
        </text>
      </svg>
    </div>
  );
}
