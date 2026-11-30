'use client';

import { useState } from 'react';
import { fmt, formatMoney } from './calculation';
import type { SingleUsageResult } from './types';

interface SingleUsageResultsProps {
  result: SingleUsageResult | null;
}

export function SingleUsageResults({ result }: SingleUsageResultsProps) {
  const [showSteps, setShowSteps] = useState(true);
  const [showCompare, setShowCompare] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter power, usage time, and energy price for this single session to see
        kWh and cost.
      </div>
    );
  }

  const money = (v: number) => formatMoney(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Single-session electricity cost
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(result.totalCost)}
        </p>
        <p className="mt-1 text-sm text-accent">
          Energy consumed: {fmt(result.energyKWh, 4)} kWh
        </p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Power</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.powerWatts, 2)} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Operating time</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.durationHours, 4)} h
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Energy price</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(result.ratePerKWh)}/kWh
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Equivalent Wh</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.energyWh, 2)} Wh
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Equivalent kJ</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.energyKJ, 2)} kJ
          </dd>
        </div>
      </dl>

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
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}

      {result.comparisons.length > 0 ? (
        <>
          <button
            type="button"
            className="text-xs font-medium text-primary underline"
            onClick={() => setShowCompare((s) => !s)}
          >
            {showCompare ? 'Hide' : 'Show'} hypothetical duration scenarios
          </button>
          {showCompare ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="min-w-full text-left text-xs sm:text-sm">
                <caption className="border-b border-border bg-muted/20 px-3 py-2 text-left text-xs text-muted-foreground">
                  Hypothetical only — does not replace the session result above
                </caption>
                <thead className="bg-muted/30 text-accent">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Duration</th>
                    <th className="px-3 py-2 font-semibold">Energy</th>
                    <th className="px-3 py-2 font-semibold">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {result.comparisons.map((row) => (
                    <tr key={row.label} className="border-t border-border">
                      <td className="px-3 py-1.5">{row.label}</td>
                      <td className="px-3 py-1.5 tabular-nums">
                        {fmt(row.energyKWh, 4)} kWh
                      </td>
                      <td className="px-3 py-1.5 tabular-nums">
                        {money(row.cost)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </>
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
