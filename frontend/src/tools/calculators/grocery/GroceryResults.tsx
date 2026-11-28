'use client';

import { useState } from 'react';
import { fmt, formatMoney } from './calculation';
import { CATEGORY_LABELS, type GroceryCategory, type GroceryResult } from './types';

interface Props {
  result: GroceryResult | null;
}

export function GroceryResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter household and budget details, or add shopping items, to see
        grocery estimates.
      </div>
    );
  }

  const money = (v: number) => formatMoney(v, result.currency);
  const b = result.budget;
  const s = result.shopping;

  return (
    <div className="space-y-3" aria-live="polite">
      {result.mode === 'budget' && b ? (
        <>
          <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {b.monthlyBudgetTarget != null
                ? 'Income-based grocery budget target'
                : 'Estimated monthly grocery spending'}
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {money(
                b.monthlyBudgetTarget ?? b.monthlySpending ?? 0,
              )}
              <span className="text-base font-medium"> / month</span>
            </p>
            <p className="mt-1 text-sm text-accent">
              Household {b.householdSize} (
              {b.adults} adult{b.adults === 1 ? '' : 's'}
              {b.children > 0
                ? `, ${b.children} child${b.children === 1 ? '' : 'ren'}`
                : ''}
              )
            </p>
          </div>

          <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
            {b.monthlySpending != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">Monthly spending</dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(b.monthlySpending)}
                </dd>
              </div>
            ) : null}
            {b.yearlySpending != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">Yearly spending</dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(b.yearlySpending)}
                </dd>
              </div>
            ) : null}
            {b.spendingPerPerson != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">Per person / month</dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(b.spendingPerPerson)}
                </dd>
              </div>
            ) : null}
            {b.spendingPercentageOfIncome != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">% of income</dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {fmt(b.spendingPercentageOfIncome, 2)}%
                </dd>
              </div>
            ) : null}
            {b.budgetDifference != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  {b.overBudget ? 'Over budget' : 'Under / on budget'}
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(Math.abs(b.budgetDifference))}
                  {b.budgetDifferencePercent != null
                    ? ` (${fmt(Math.abs(b.budgetDifferencePercent), 1)}%)`
                    : ''}
                </dd>
              </div>
            ) : null}
            {b.potentialAnnualSavings != null && b.overBudget ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  Potential annual savings if on target
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(b.potentialAnnualSavings)}
                </dd>
              </div>
            ) : null}
            {b.mealCost != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  Avg budget / meal (allocation)
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(b.mealCost)}
                </dd>
              </div>
            ) : null}
            {b.monthlySavingsFromTarget != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  Monthly savings vs target
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(b.monthlySavingsFromTarget)}
                  {b.yearlySavingsFromTarget != null
                    ? ` · year ${money(b.yearlySavingsFromTarget)}`
                    : ''}
                </dd>
              </div>
            ) : null}
          </dl>
        </>
      ) : null}

      {result.mode === 'shopping' && s ? (
        <>
          <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Final shopping cost
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {money(s.grandTotal)}
            </p>
            <p className="mt-1 text-sm text-accent">
              {s.itemCount} item{s.itemCount === 1 ? '' : 's'} · qty{' '}
              {fmt(s.totalQuantity, 2)}
            </p>
          </div>

          <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Subtotal</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {money(s.subtotal)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Discounts</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                −{money(s.totalDiscount)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Tax</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {money(s.totalTax)}
              </dd>
            </div>
            {s.remainingBudget != null ? (
              <div>
                <dt className="text-xs text-muted-foreground">
                  {s.remainingBudget >= 0 ? 'Remaining budget' : 'Over budget'}
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {money(Math.abs(s.remainingBudget))}
                </dd>
              </div>
            ) : null}
          </dl>

          {s.chartPoints.length > 0 ? (
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-xs font-semibold text-accent">
                Category breakdown
              </p>
              <ul className="mt-2 space-y-1.5">
                {(() => {
                  const max = Math.max(
                    ...s.chartPoints.map((p) => p.value),
                    1e-9,
                  );
                  return s.chartPoints.map((row) => (
                    <li
                      key={row.label}
                      className="grid grid-cols-[7rem_1fr_auto] items-center gap-2 text-xs"
                    >
                      <span className="truncate text-muted-foreground">
                        {CATEGORY_LABELS[row.label as GroceryCategory] ??
                          row.label}
                      </span>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{
                            width: `${Math.min(100, (row.value / max) * 100)}%`,
                          }}
                        />
                      </div>
                      <span className="tabular-nums text-accent">
                        {money(row.value)}
                      </span>
                    </li>
                  ));
                })()}
              </ul>
              <table className="mt-3 w-full text-left text-xs">
                <caption className="sr-only">Category spending</caption>
                <thead>
                  <tr className="text-muted-foreground">
                    <th className="py-1 font-medium">Category</th>
                    <th className="py-1 font-medium">Total</th>
                    <th className="py-1 font-medium">%</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums text-accent">
                  {s.chartPoints.map((row) => (
                    <tr key={`t-${row.label}`}>
                      <td className="py-0.5">
                        {CATEGORY_LABELS[row.label as GroceryCategory] ??
                          row.label}
                      </td>
                      <td>{money(row.value)}</td>
                      <td>
                        {s.grandTotal > 0
                          ? `${fmt((row.value / s.grandTotal) * 100, 1)}%`
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </>
      ) : null}

      {result.priceCompare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">Price comparison</p>
          <p className="mt-1 tabular-nums text-accent">
            A {money(result.priceCompare.unitA)}/unit · B{' '}
            {money(result.priceCompare.unitB)}/unit
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.priceCompare.message}
            {result.priceCompare.percentSavings != null
              ? ` · Δ ${money(result.priceCompare.differencePerUnit)}/unit (${fmt(result.priceCompare.percentSavings, 1)}%)`
              : ''}
          </p>
        </div>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} calculation steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 rounded-xl border border-border bg-white px-4 py-3 pl-8 text-xs text-muted-foreground">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
