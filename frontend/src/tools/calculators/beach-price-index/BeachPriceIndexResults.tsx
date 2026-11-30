'use client';

import { formatMoney } from './calculation';
import type { BeachPriceIndexResult } from './types';

interface Props {
  result: BeachPriceIndexResult | null;
}

export function BeachPriceIndexResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter beach basket prices to calculate the Beach Price Index.
      </div>
    );
  }

  const maxAmount = Math.max(...result.breakdown.map((r) => r.amount), 0.01);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          {result.complete ? 'Beach Price Index' : 'Partial subtotal'}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {formatMoney(result.total, result.currency)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          {result.filledCount}/6 items filled
          {result.largestCategory
            ? ` · largest: ${result.breakdown.find((b) => b.category === result.largestCategory)?.label}`
            : ''}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[280px] text-left text-sm">
          <caption className="bg-muted/40 px-3 py-2 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Your beach expense breakdown
          </caption>
          <thead>
            <tr className="border-t border-border text-xs text-muted-foreground">
              <th className="px-3 py-2 font-medium">Category</th>
              <th className="px-3 py-2 font-medium">Amount</th>
              <th className="px-3 py-2 font-medium">Share</th>
            </tr>
          </thead>
          <tbody>
            {result.breakdown.map((row) => (
              <tr key={row.category} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{row.label}</td>
                <td className="px-3 py-2 tabular-nums">
                  {formatMoney(row.amount, result.currency)}
                </td>
                <td className="px-3 py-2 tabular-nums text-muted-foreground">
                  {row.percentage != null ? `${row.percentage.toFixed(2)}%` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="space-y-2 rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4"
        role="img"
        aria-label="Expense distribution bars"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Distribution
        </p>
        {result.breakdown.map((row) => (
          <div key={row.category}>
            <div className="mb-0.5 flex justify-between text-xs text-accent">
              <span>{row.label}</span>
              <span>{formatMoney(row.amount, result.currency)}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${(row.amount / maxAmount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {result.compare?.aTotal != null && result.compare.bTotal != null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
          <p className="font-semibold">Destination comparison</p>
          <p className="mt-1">
            {result.compare.aName}:{' '}
            {formatMoney(result.compare.aTotal, result.currency)}
            {!result.compare.aComplete ? ' (partial)' : ''}
          </p>
          <p>
            {result.compare.bName}:{' '}
            {formatMoney(result.compare.bTotal, result.currency)}
            {!result.compare.bComplete ? ' (partial)' : ''}
          </p>
          <p className="mt-2">
            Difference:{' '}
            {formatMoney(
              Math.abs(result.compare.difference ?? 0),
              result.currency
            )}
            {result.compare.percentDifference != null
              ? ` (${result.compare.percentDifference > 0 ? '+' : ''}${result.compare.percentDifference.toFixed(2)}% vs ${result.compare.bName})`
              : ''}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.compare.cheaper === 'tie'
              ? 'Same basket total.'
              : result.compare.cheaper === 'A'
                ? `${result.compare.aName} has the lower six-item total.`
                : `${result.compare.bName} has the lower six-item total.`}{' '}
            Relative labels use your entered destinations only—not universal
            thresholds.
          </p>
        </div>
      ) : null}

      {result.vacation ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
          <p className="font-semibold">Vacation estimate</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {formatMoney(result.vacation.vacationTotal, result.currency)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.vacation.travelers} traveler
            {result.vacation.travelers === 1 ? '' : 's'} ·{' '}
            {result.vacation.beachDays} day
            {result.vacation.beachDays === 1 ? '' : 's'} · quantities applied
            separately from the BPI basket
          </p>
        </div>
      ) : null}

      {result.budget ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <Metric
            label="Budget"
            value={formatMoney(result.budget.totalBudget, result.currency)}
          />
          <Metric
            label="Remaining"
            value={formatMoney(result.budget.remaining, result.currency)}
          />
          <Metric
            label="Utilization"
            value={
              result.budget.utilizationPercent != null
                ? `${result.budget.utilizationPercent.toFixed(1)}%`
                : 'N/A (zero budget)'
            }
          />
        </div>
      ) : null}

      <p className="text-sm text-muted-foreground">{result.explanation}</p>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}
