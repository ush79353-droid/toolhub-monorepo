'use client';

import { useState } from 'react';
import { formatKg, formatLb, fmt } from './calculation';
import { MODE_LABELS, type WeightedBlanketResult } from './types';

interface WeightedBlanketResultsProps {
  result: WeightedBlanketResult | null;
}

export function WeightedBlanketResults({
  result,
}: WeightedBlanketResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter body weight to estimate a starting weighted blanket weight.
      </div>
    );
  }

  if (result.safetyBlocked) {
    return (
      <div className="space-y-3" aria-live="polite">
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-4">
          <p className="text-sm font-semibold text-rose-900">
            No adult shopping estimate
          </p>
          <p className="mt-2 text-xs leading-relaxed text-rose-900">
            {result.explanation}
          </p>
        </div>
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated weighted blanket weight
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {formatKg(result.estimatedBlanketWeightKg, 1)}
        </p>
        <p className="mt-1 text-sm text-accent">
          ≈ {formatLb(result.estimatedBlanketWeightKg)}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {MODE_LABELS[result.mode]} · {fmt(result.preferencePercent, 1)}% of
          body weight
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        {result.mode === 'single' ? (
          <div>
            <dt className="text-xs text-muted-foreground">Body weight</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatKg(result.person1Kg)}
            </dd>
          </div>
        ) : (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Person 1</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatKg(result.person1Kg)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Person 2</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.person2Kg != null
                  ? formatKg(result.person2Kg)
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Combined weight</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatKg(result.totalBodyWeightKg)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Individual @ same %
              </dt>
              <dd className="text-sm font-medium text-accent">
                {formatKg(result.individual1Kg, 1)}
                {result.individual2Kg != null
                  ? ` · ${formatKg(result.individual2Kg, 1)}`
                  : ''}
              </dd>
            </div>
          </>
        )}
        <div>
          <dt className="text-xs text-muted-foreground">Shopping range (~±10%)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatKg(result.shoppingRangeMinKg, 1)} –{' '}
            {formatKg(result.shoppingRangeMaxKg, 1)}
          </dd>
        </div>
        {result.closest ? (
          <div>
            <dt className="text-xs text-muted-foreground">Closest retail size</dt>
            <dd className="text-sm font-semibold text-accent">
              {result.closest.label}
            </dd>
          </div>
        ) : null}
        {result.lighter ? (
          <div>
            <dt className="text-xs text-muted-foreground">Lighter option</dt>
            <dd className="text-sm font-medium text-accent">
              {result.lighter.label}
            </dd>
          </div>
        ) : null}
        {result.heavier ? (
          <div>
            <dt className="text-xs text-muted-foreground">Heavier option</dt>
            <dd className="text-sm font-medium text-accent">
              {result.heavier.label}
            </dd>
          </div>
        ) : null}
      </dl>

      {result.suggestSeparateBlankets ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Large weight difference — consider separate blankets rather than one
          shared estimate.
        </p>
      ) : null}

      {result.fitNotes.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-border bg-white px-3 py-2 text-xs text-accent">
          {result.fitNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      ) : null}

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
