'use client';

import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { BackToSchoolDiagram } from './BackToSchoolDiagram';
import { CATEGORY_LABELS, type BackToSchoolResult } from './types';
import { formatMoney, fmt } from './calculation';

interface BackToSchoolResultsProps {
  result: BackToSchoolResult | null;
}

export function BackToSchoolResults({ result }: BackToSchoolResultsProps) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter your budget and shopping items to see totals.
      </div>
    );
  }

  const c = result.currency;
  const statusIcon =
    result.budgetStatus === 'over' ? (
      <AlertCircle className="h-4 w-4 text-rose-600" aria-hidden />
    ) : (
      <CheckCircle2 className="h-4 w-4 text-teal-700" aria-hidden />
    );

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Total back-to-school cost
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatMoney(result.totalCost, c)}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-accent">
          {statusIcon}
          <span>{result.statusMessage}</span>
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Planned budget</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.plannedBudget, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Remaining budget</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.remainingBudget, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Over budget</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.overBudgetAmount, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Budget utilization</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.utilizationPercent == null
              ? 'Unavailable'
              : `${fmt(result.utilizationPercent, 1)}%`}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Students</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.numberOfStudents}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Cost per student</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.costPerStudent, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Discount savings</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.discountSavings, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Current savings</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.currentSavings, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Still need to save</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.savingsRequired, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Weekly savings target</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.weeklySavingsTarget == null
              ? result.schoolStartDate
                ? 'Unavailable'
                : 'Set a school start date'
              : formatMoney(result.weeklySavingsTarget, c)}
          </dd>
        </div>
        {result.highestCategory ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Highest spending category
            </dt>
            <dd className="text-sm font-medium text-accent">
              {CATEGORY_LABELS[result.highestCategory]} (
              {formatMoney(result.categoryTotals[result.highestCategory], c)})
            </dd>
          </div>
        ) : null}
      </dl>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
        <BackToSchoolDiagram result={result} />
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Shopping checklist progress
        </p>
        <p className="mt-1 text-accent">
          Purchased {result.purchasedCount} · remaining {result.remainingCount}
        </p>
        <p className="text-xs text-muted-foreground">
          Estimated purchased {formatMoney(result.purchasedSpending, c)} · still
          to buy {formatMoney(result.remainingShoppingCost, c)} (estimate, not
          actual receipts)
        </p>
      </div>
    </div>
  );
}
