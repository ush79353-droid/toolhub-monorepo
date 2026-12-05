'use client';

import type { StatisticCategory, StatisticDisplayRow } from './types';
import { EverySecondStatRow } from './EverySecondStatRow';

interface Props {
  category: StatisticCategory;
  rows: StatisticDisplayRow[];
  open: boolean;
  onToggle: () => void;
}

export function EverySecondCategoryCard({
  category,
  rows,
  open,
  onToggle,
}: Props) {
  return (
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-accent">
          <span aria-hidden className="mr-1.5">
            {category.icon}
          </span>
          {category.title}
        </span>
        <span className="text-xs font-normal text-muted-foreground">
          {open ? '▴' : '▾'}
        </span>
      </button>
      {open ? (
        <div className="space-y-1 border-t border-border px-3 pb-3 pt-1">
          <p className="text-[11px] text-muted-foreground">
            {category.description}
          </p>
          {rows.map((row) => (
            <EverySecondStatRow key={row.id} row={row} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
