'use client';

import { useState } from 'react';
import { DataUsageChart } from './DataUsageChart';
import { formatMoney, fmt } from './calculation';
import type { DataUsageResult } from './types';

interface DataUsageResultsProps {
  result: DataUsageResult | null;
}

export function DataUsageResults({ result }: DataUsageResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enable activities and enter usage to estimate monthly data consumption.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Monthly internet usage
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {fmt(result.monthlyGB, 2)} GB
        </p>
        <p className="mt-1 text-sm text-accent">
          ≈ {fmt(result.dailyAverageGB, 2)} GB/day ·{' '}
          {fmt(result.weeklyAverageGB, 1)} GB/week ·{' '}
          {fmt(result.annualEstimateGB, 0)} GB/year
        </p>
      </div>

      <DataUsageChart result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Video</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.videoGB, 2)} GB
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Music</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.musicGB, 2)} GB
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Gaming</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.gamingGB, 2)} GB
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Downloads</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.downloadGB, 2)} GB
          </dd>
        </div>
        {result.planUtilizationPercentage != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Plan used</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {fmt(result.planUtilizationPercentage, 1)}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Remaining</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {fmt(result.remainingAllowanceGB ?? 0, 2)} GB
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Overage</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {fmt(result.overageGB, 2)} GB
              </dd>
            </div>
          </>
        ) : null}
        {result.estimatedMonthlyCost != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Est. monthly cost</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMoney(result.estimatedMonthlyCost, result.currency)}
              {result.unlimited ? ' (unlimited base)' : ''}
            </dd>
          </div>
        ) : null}
      </dl>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.explanation}
      </p>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} calculation steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
