'use client';

import { useState } from 'react';
import { fmt } from './calculation';
import type { GeneratorSizingResult } from './types';

interface Props {
  result: GeneratorSizingResult | null;
}

export function GeneratorWattageResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Add appliances with running and starting watts to size a generator.
      </div>
    );
  }

  const maxBar = Math.max(
    ...result.chartPoints.map((p) => Math.abs(p.value)),
    1e-9,
  );

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended continuous generator rating
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          At least {fmt(result.recommendedRunningWatts, 0)} W
        </p>
        <p className="mt-1 text-sm text-accent">
          ≈ {fmt(result.recommendedRunningKW, 3)} kW
          {result.recommendedKVA != null
            ? ` · ≈ ${fmt(result.recommendedKVA, 3)} kVA @ PF ${fmt(result.powerFactor, 2)}`
            : ''}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Recommended surge rating: at least{' '}
          {fmt(result.recommendedSurgeWatts, 0)} W (≈{' '}
          {fmt(result.recommendedSurgeKW, 3)} kW)
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">Load comparison</p>
        <ul className="mt-2 space-y-1.5">
          {result.chartPoints.map((row) => (
            <li
              key={row.label}
              className="grid grid-cols-[5rem_1fr_auto] items-center gap-2 text-xs"
            >
              <span className="text-muted-foreground">{row.label}</span>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{
                    width: `${Math.min(100, (Math.abs(row.value) / maxBar) * 100)}%`,
                  }}
                />
              </div>
              <span className="tabular-nums text-accent">
                {fmt(row.value, 0)} W
              </span>
            </li>
          ))}
        </ul>
        <table className="mt-3 w-full text-left text-xs">
          <caption className="sr-only">Generator load comparison</caption>
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-1 font-medium">Metric</th>
              <th className="py-1 font-medium">Watts</th>
            </tr>
          </thead>
          <tbody className="tabular-nums text-accent">
            {result.chartPoints.map((row) => (
              <tr key={`t-${row.label}`}>
                <td className="py-0.5">{row.label}</td>
                <td>{fmt(row.value, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Total running load</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.totalRunningWatts, 1)} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Max additional surge
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.maximumAdditionalSurgeWatts, 1)} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Estimated peak</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.estimatedPeakStartingWatts, 1)} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Margins</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            run {fmt(result.runningMarginPercent, 0)}% · surge{' '}
            {fmt(result.surgeMarginPercent, 0)}%
          </dd>
        </div>
      </dl>

      <p className="text-xs text-muted-foreground">{result.peakScenarioLabel}</p>

      <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">Per-appliance load</p>
        <table className="mt-2 w-full min-w-[28rem] text-left text-xs">
          <thead>
            <tr className="text-muted-foreground">
              <th className="py-1 font-medium">Appliance</th>
              <th className="py-1 font-medium">Qty</th>
              <th className="py-1 font-medium">Running</th>
              <th className="py-1 font-medium">Extra surge</th>
              <th className="py-1 font-medium">On?</th>
            </tr>
          </thead>
          <tbody className="tabular-nums text-accent">
            {result.lines.map((line) => (
              <tr key={line.id}>
                <td className="py-0.5">{line.name}</td>
                <td>{line.quantity}</td>
                <td>{fmt(line.contributionRunningWatts, 0)} W</td>
                <td>{fmt(line.contributionAdditionalSurgeWatts, 0)} W</td>
                <td>{line.enabled ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {result.compatibility ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">Generator compatibility</p>
          <p className="mt-1 tabular-nums text-accent">
            Running:{' '}
            {result.compatibility.runningCapacityPass ? 'PASS' : 'FAIL'} ·
            Surge: {result.compatibility.surgeCapacityPass ? 'PASS' : 'FAIL'}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Running headroom {fmt(result.compatibility.runningHeadroomWatts, 0)}{' '}
            W · Surge headroom{' '}
            {fmt(result.compatibility.surgeHeadroomWatts, 0)} W
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {result.compatibility.message}
          </p>
        </div>
      ) : null}

      {result.energy ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="font-semibold text-accent">
            Estimated energy demand (electrical)
          </p>
          <p className="mt-1 tabular-nums text-accent">
            {fmt(result.energy.dailyKWh, 3)} kWh/day ·{' '}
            {fmt(result.energy.monthlyKWh, 2)} kWh/month
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Based on running load × hours × duty cycle. Does not estimate fuel
            use — fuel depends on generator efficiency and load.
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
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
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
