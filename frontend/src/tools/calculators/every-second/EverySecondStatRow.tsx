'use client';

import type { StatisticDisplayRow } from './types';

interface Props {
  row: StatisticDisplayRow;
}

export function EverySecondStatRow({ row }: Props) {
  const tip = [
    row.description,
    row.methodology,
    `Source: ${row.source} (${row.referenceYear})`,
    `Confidence: ${row.confidence}`,
    `Rate ≈ ${row.ratePerSecond.toExponential(3)} / s`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="flex items-start justify-between gap-3 border-b border-border/70 py-2.5 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="flex items-start gap-1.5">
          <p className="text-[13px] font-medium leading-snug text-accent">
            {row.label}
          </p>
          <span
            className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
            title={tip}
            aria-label={`About ${row.label}`}
          >
            i
          </span>
        </div>
        <p className="mt-0.5 text-[11px] text-muted-foreground">
          {row.confidence} · ref {row.referenceYear}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-[15px] font-semibold tabular-nums text-accent">
          {row.formattedValue}
        </p>
        <p className="max-w-[9.5rem] text-[10px] leading-tight text-muted-foreground">
          {row.unit}
        </p>
      </div>
    </div>
  );
}
