'use client';

import { ChevronDown } from 'lucide-react';
import * as React from 'react';
import { BabyCostChart } from './BabyCostChart';
import { formatMoney } from './calculation';
import type { BabyCostResult } from './types';

interface Props {
  result: BabyCostResult | null;
  ratesWarning: string | null;
}

export function BabyCostResults({ result, ratesWarning }: Props) {
  const [open, setOpen] = React.useState(true);

  if (!result) {
    return (
      <div
        className="rounded-2xl border border-dashed border-border bg-muted/20 px-4 py-5 text-sm text-muted-foreground"
        role="status"
      >
        Fix validation errors to see totals.
      </div>
    );
  }

  const c = result.displayCurrency;
  const rows = [
    { label: 'Nursery', value: result.nurseryTotal },
    { label: 'Feeding', value: result.feedingTotal },
    { label: 'Bath', value: result.bathTotal },
    { label: 'Transportation', value: result.transportationTotal },
    { label: 'Other', value: result.otherTotal },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 text-left"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <h3 className="text-[15px] font-semibold text-accent">In total</h3>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>

        <p
          className="mt-2 text-2xl font-semibold tabular-nums text-accent"
          aria-live="polite"
        >
          {formatMoney(result.grandTotal, c)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          The sum of all one-time costs.
        </p>

        {open ? (
          <ul className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm">
            {rows.map((row) => (
              <li
                key={row.label}
                className="flex justify-between gap-2 text-muted-foreground"
              >
                <span>{row.label}</span>
                <span className="tabular-nums text-accent">
                  {formatMoney(row.value, c)}
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {(ratesWarning || result.conversionWarning) && (
          <p className="mt-3 text-[11px] text-amber-800" role="status">
            {ratesWarning ?? result.conversionWarning}
          </p>
        )}

        <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
          {result.modelNote} Recurring costs (diapers, formula, childcare,
          clothing as the child grows) may be additional. This result reflects
          the expenses you entered—not a guaranteed lifetime cost of raising a
          child.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <BabyCostChart result={result} />
      </div>

      <p className="text-[11px] text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
