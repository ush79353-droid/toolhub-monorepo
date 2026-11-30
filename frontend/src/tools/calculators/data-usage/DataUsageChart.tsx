'use client';

import type { DataUsageResult } from './types';
import { fmt } from './calculation';

const COLORS = [
  '#0d9488',
  '#0284c7',
  '#7c3aed',
  '#db2777',
  '#ea580c',
  '#ca8a04',
  '#16a34a',
  '#475569',
  '#0891b2',
  '#9333ea',
  '#b45309',
];

interface DataUsageChartProps {
  result: DataUsageResult | null;
}

export function DataUsageChart({ result }: DataUsageChartProps) {
  if (!result || result.breakdown.length === 0) {
    return (
      <div
        className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-sm text-muted-foreground"
        role="img"
        aria-label="Usage chart unavailable"
      >
        Enable activities to see a usage breakdown.
      </div>
    );
  }

  const size = 180;
  const cx = size / 2;
  const cy = size / 2;
  const r = 70;
  const ir = 40;
  let angle = -Math.PI / 2;
  const slices = result.breakdown.map((item, i) => {
    const sweep = (item.percent / 100) * Math.PI * 2;
    const a0 = angle;
    const a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0);
    const yi0 = cy + ir * Math.sin(a0);
    const xi1 = cx + ir * Math.cos(a1);
    const yi1 = cy + ir * Math.sin(a1);
    const d = [
      `M ${x0} ${y0}`,
      `A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`,
      `L ${xi1} ${yi1}`,
      `A ${ir} ${ir} 0 ${large} 0 ${xi0} ${yi0}`,
      'Z',
    ].join(' ');
    return { d, color: COLORS[i % COLORS.length]!, item };
  });

  return (
    <div className="rounded-xl border border-border bg-muted/10 p-3">
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="mx-auto h-44 w-44 shrink-0"
          role="img"
          aria-label={`Monthly usage ${fmt(result.monthlyGB, 1)} gigabytes breakdown`}
        >
          {slices.map((s) => (
            <path key={s.item.id} d={s.d} fill={s.color} stroke="#fff" strokeWidth={1} />
          ))}
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            fontSize={12}
            fontWeight={600}
            className="fill-slate-800"
          >
            {fmt(result.monthlyGB, 1)}
          </text>
          <text
            x={cx}
            y={cy + 12}
            textAnchor="middle"
            fontSize={10}
            className="fill-slate-500"
          >
            GB/mo
          </text>
        </svg>
        <ul className="w-full space-y-1 text-xs">
          {result.breakdown.map((item, i) => (
            <li key={item.id} className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-accent">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ background: COLORS[i % COLORS.length] }}
                  aria-hidden
                />
                {item.label}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {fmt(item.monthlyGB, 1)} GB ({fmt(item.percent, 0)}%)
              </span>
            </li>
          ))}
        </ul>
      </div>
      {result.planUtilizationPercentage != null ? (
        <div className="mt-3">
          <p className="mb-1 text-xs text-muted-foreground">
            Plan utilization {fmt(result.planUtilizationPercentage, 0)}%
          </p>
          <div
            className="h-2 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuenow={Math.min(100, result.planUtilizationPercentage)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-teal-600"
              style={{
                width: `${Math.min(100, result.planUtilizationPercentage)}%`,
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
