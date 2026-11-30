'use client';

import { useState } from 'react';
import { roundN } from './calculation';
import { TIME_UNIT_LABELS, type CycleTimeResult } from './types';

interface Props {
  result: CycleTimeResult | null;
}

export function CycleTimeResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter production time and units (or weekly schedule) to estimate cycle
        time.
      </div>
    );
  }

  const b = result.breakdown;
  const max = Math.max(...b.chart.map((c) => c.value), 1e-9);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Average cycle time
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {roundN(b.cycleMinutes, 4)} min/unit
        </p>
        <p className="text-sm tabular-nums text-muted-foreground">
          ≈ {roundN(b.cycleSeconds, 2)} s/unit ·{' '}
          {roundN(b.cycleDisplay, 4)}{' '}
          {TIME_UNIT_LABELS[b.cycleDisplayUnit]}/unit
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">
            Net production time
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.netTimeMinutes, 2)} minutes
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Units produced</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.units.toLocaleString()}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Output rate</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.outputPerHour, 2)} units/hour
          </dd>
        </div>
        {b.weekly ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              Weekly scheduled / breaks / downtime
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {roundN(b.weekly.scheduledMinutes, 0)} /{' '}
              {roundN(b.weekly.breakMinutes, 0)} /{' '}
              {roundN(b.weekly.downtimeMinutes, 0)} min
            </dd>
          </div>
        ) : null}
      </dl>

      {b.taktMinutes != null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Takt vs cycle
          </p>
          <p className="mt-1 text-sm text-accent">
            Takt ≈ {roundN(b.taktMinutes, 4)} min/unit
            {b.taktCompare === 'below'
              ? ' — Cycle time is below takt time.'
              : b.taktCompare === 'above'
                ? ' — Cycle time exceeds takt time.'
                : ' — Cycle time equals takt time.'}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Diff ≈ {roundN(b.taktDiffMinutes ?? 0, 4)} min · Pace ratio ≈{' '}
            {roundN(b.paceRatioPercent ?? 0, 2)}% (custom indicator, not OEE).
            Required pace ≈ {roundN(b.requiredOutputPerHour ?? 0, 2)}{' '}
            units/hour.
          </p>
        </div>
      ) : null}

      {b.capacityComplete != null ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">
              Theoretical capacity
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {roundN(b.capacityTheoretical ?? 0, 4)} units
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Complete units · remainder
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {b.capacityComplete} ·{' '}
              {roundN(b.capacityRemainderMinutes ?? 0, 2)} min
            </dd>
          </div>
        </dl>
      ) : null}

      {b.improve ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">
              Cycle-time reduction
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {roundN(b.improve.reductionPercent, 2)}%
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Output-rate increase
            </dt>
            <dd className="text-sm tabular-nums text-accent">
              {roundN(b.improve.rateIncreasePercent, 2)}%
            </dd>
          </div>
        </dl>
      ) : null}

      {b.periods.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">Periods</p>
          <table className="mt-2 w-full min-w-[16rem] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-2 font-medium">Period</th>
                <th className="py-1.5 font-medium">CT (min/unit)</th>
              </tr>
            </thead>
            <tbody>
              {b.periods.map((p) => (
                <tr key={p.name} className="border-b border-border/60">
                  <td className="py-1.5 pr-2 text-accent">{p.name}</td>
                  <td className="py-1.5 tabular-nums text-accent">
                    {roundN(p.cycleMinutes, 4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {b.combinedCycleMinutes != null ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Combined (weighted) ≈ {roundN(b.combinedCycleMinutes, 4)}{' '}
              min/unit
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">Comparison bars</p>
        <ul className="mt-2 space-y-1.5">
          {b.chart.map((row) => (
            <li
              key={row.label}
              className="grid grid-cols-[7rem_1fr_auto] items-center gap-2 text-xs"
            >
              <span className="truncate text-muted-foreground">
                {row.label}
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
                {roundN(row.value, 3)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-semibold text-accent underline-offset-2 hover:underline"
        onClick={() => setShowSteps((s) => !s)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 pl-5 text-xs text-muted-foreground">
          {result.formulaSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
