'use client';

import { useState } from 'react';
import { formatMoney, fmt } from './calculation';
import {
  APPLIANCE_LABELS,
  CONDITION_LABELS,
  METHOD_LABELS,
  type ApplianceDepreciationResult,
} from './types';

interface ApplianceDepreciationResultsProps {
  result: ApplianceDepreciationResult | null;
}

export function ApplianceDepreciationResults({
  result,
}: ApplianceDepreciationResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter cost, age, and rate to estimate current appliance value.
      </div>
    );
  }

  const c = result.currency;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated current appliance value
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatMoney(result.currentValue, c)}
        </p>
        <p className="mt-1 text-sm text-accent">
          Approx. ACV under selected assumptions — not an insurer payout
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {APPLIANCE_LABELS[result.applianceType]} ·{' '}
          {METHOD_LABELS[result.method]} · {fmt(result.ageYears, 2)} yr
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Replacement cost</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.startingValue, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Annual rate</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.annualRate * 100, 2)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Accumulated depreciation
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.accumulatedDepreciation, c)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Value remaining</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.remainingPercentage, 2)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Value lost</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.depreciatedPercentage, 2)}%
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Residual floor</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.residualValue, c)}
          </dd>
        </div>
        {result.originalPurchasePrice != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              Original purchase price
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMoney(result.originalPurchasePrice, c)}
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="text-xs text-muted-foreground">Condition note</dt>
          <dd className="text-sm font-medium text-accent">
            {CONDITION_LABELS[result.condition]} (qualitative)
          </dd>
        </div>
      </dl>

      <div className="rounded-lg border border-border bg-white px-3 py-2 text-xs text-muted-foreground">
        <p>
          <span className="font-medium text-accent">Replacement cost</span> —
          price of a comparable new unit today.
        </p>
        <p className="mt-1">
          <span className="font-medium text-accent">Estimated ACV</span> —
          model output after depreciation assumptions; insurers may differ.
        </p>
        <p className="mt-1">
          <span className="font-medium text-accent">Book value</span> — accounting
          figure under the selected method, not necessarily market price.
        </p>
      </div>

      {/* Simple value breakdown bars */}
      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <p className="text-xs font-medium text-accent">Value breakdown</p>
        <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full bg-accent"
            style={{
              width: `${Math.max(0, Math.min(100, result.remainingPercentage))}%`,
            }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Remaining {fmt(result.remainingPercentage, 1)}% · Depreciated{' '}
          {fmt(result.depreciatedPercentage, 1)}%
        </p>
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      <button
        type="button"
        className="text-xs font-medium text-primary underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
        aria-expanded={showSteps}
      >
        {showSteps ? 'Hide' : 'Show'} formulas
      </button>
      {showSteps ? (
        <ul className="list-disc space-y-1 pl-5 font-mono text-xs text-accent">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
