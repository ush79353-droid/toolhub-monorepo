'use client';

import { formatCurrencyValue } from '@/tools/shared/currency';
import type { BabyCostResult, CategoryBreakdown } from './types';

const COLORS: Record<string, string> = {
  nursery: '#087E8B',
  feeding: '#5B8DEE',
  bath: '#7C6CF0',
  transportation: '#E8A838',
  other: '#6B7280',
};

interface Props {
  result: BabyCostResult | null;
}

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const start = polar(cx, cy, r, endDeg);
  const end = polar(cx, cy, r, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${large} 0 ${end.x} ${end.y} Z`;
}

export function BabyCostChart({ result }: Props) {
  if (!result || result.grandTotal <= 0) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter expenses to see the category breakdown chart.
      </div>
    );
  }

  const parts = result.breakdown.filter((b) => b.total > 0);
  const cx = 100;
  const cy = 100;
  const r = 80;
  let angle = 0;

  const alt = `Expense breakdown totaling ${formatCurrencyValue(
    result.grandTotal,
    result.displayCurrency
  )}: ${parts
    .map(
      (p) =>
        `${p.title} ${formatCurrencyValue(p.total, result.displayCurrency)} (${p.percent}%)`
    )
    .join(', ')}.`;

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-accent">Expense breakdown</h4>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <svg
          viewBox="0 0 200 200"
          className="h-44 w-44 shrink-0"
          role="img"
          aria-label={alt}
        >
          {parts.length === 1 ? (
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={COLORS[parts[0]!.id] ?? '#087E8B'}
            />
          ) : (
            parts.map((p) => {
              const sweep = (p.total / result.grandTotal) * 360;
              const start = angle;
              const end = angle + sweep;
              angle = end;
              return (
                <path
                  key={p.id}
                  d={slicePath(cx, cy, r, start, end)}
                  fill={COLORS[p.id] ?? '#087E8B'}
                />
              );
            })
          )}
        </svg>
        <ul className="w-full space-y-2 text-xs">
          {parts.map((p: CategoryBreakdown) => (
            <li key={p.id} className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-muted-foreground">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ background: COLORS[p.id] ?? '#087E8B' }}
                  aria-hidden
                />
                {p.title}
              </span>
              <span className="tabular-nums text-accent">
                {formatCurrencyValue(p.total, result.displayCurrency)} ·{' '}
                {p.percent}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
