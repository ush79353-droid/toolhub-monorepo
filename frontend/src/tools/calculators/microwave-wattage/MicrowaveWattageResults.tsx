'use client';

import { useState } from 'react';
import {
  formatCookingTime,
  formatMmSs,
  roundCookingSeconds,
  roundN,
} from './calculation';
import type { MicrowaveWattageResult } from './types';

interface Props {
  result: MicrowaveWattageResult | null;
}

function BarList({
  points,
  format,
}: {
  points: { label: string; value: number }[];
  format: (v: number) => string;
}) {
  const max = Math.max(...points.map((p) => Math.abs(p.value)), 1e-9);
  return (
    <ul className="mt-2 space-y-1.5">
      {points.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-2 text-xs"
        >
          <span className="text-muted-foreground">{row.label}</span>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent"
              style={{
                width: `${Math.min(100, (Math.abs(row.value) / max) * 100)}%`,
              }}
            />
          </div>
          <span className="tabular-nums text-accent">{format(row.value)}</span>
        </li>
      ))}
    </ul>
  );
}

export function MicrowaveWattageResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter label wattage, cooking time, and your microwave wattage to
        estimate an adjusted time.
      </div>
    );
  }

  const b = result.breakdown;
  const primary =
    result.mode === 'required-wattage'
      ? `${roundN(b.requiredWattage ?? 0, 1)} W`
      : result.mode === 'original-time'
        ? formatCookingTime(b.originalTimeSeconds)
        : formatCookingTime(b.adjustedTimeSeconds);

  const primaryLabel =
    result.mode === 'required-wattage'
      ? 'Estimated required wattage'
      : result.mode === 'original-time'
        ? 'Equivalent label cooking time'
        : 'Adjusted cooking time';

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {primaryLabel}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">{primary}</p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <div
        className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950"
        role="note"
      >
        Food-safety reminder: converted times are estimates only. Follow package
        standing instructions, stir when directed, and confirm food reaches a
        safe internal temperature. Do not rely on wattage math alone for frozen
        meals or critical reheating.
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Label wattage</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.originalWattage} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            {result.mode === 'required-wattage'
              ? 'Calculated wattage'
              : 'Your microwave'}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.targetWattage, 1)} W
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Original time</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatCookingTime(b.originalTimeSeconds)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Adjusted / target time</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatCookingTime(b.adjustedTimeSeconds)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Time difference</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.differenceLabel}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Percentage change</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.percentageChange, 1)}%
          </dd>
        </div>
      </dl>

      <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Wattage comparison (from label time)
        </p>
        <table className="mt-2 w-full min-w-[16rem] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1.5 pr-2 font-medium">Wattage</th>
              <th className="py-1.5 pr-2 font-medium">Adjusted time</th>
              <th className="py-1.5 font-medium">mm:ss</th>
            </tr>
          </thead>
          <tbody>
            {b.comparison.map((row) => {
              const highlight =
                Math.abs(row.wattage - b.targetWattage) < 0.5;
              return (
                <tr
                  key={row.wattage}
                  className={`border-b border-border/60 ${
                    highlight ? 'bg-accent/5 font-semibold' : ''
                  }`}
                >
                  <td className="py-1.5 pr-2 text-accent">
                    {row.wattage} W
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums text-accent">
                    {formatCookingTime(row.timeSeconds).replace(/ \(.+\)$/, '')}
                  </td>
                  <td className="py-1.5 tabular-nums text-accent">
                    {formatMmSs(row.timeSeconds)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Wattage vs cooking time
        </p>
        <BarList
          points={b.chartWattageTime}
          format={(v) => formatMmSs(v)}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Original vs adjusted time
        </p>
        <BarList
          points={b.chartOriginalVsAdjusted}
          format={(v) => formatMmSs(v)}
        />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Common wattage times (seconds)
        </p>
        <BarList
          points={b.comparison.map((row) => ({
            label: `${row.wattage} W`,
            value: roundCookingSeconds(row.timeSeconds),
          }))}
          format={(v) => `${v} s`}
        />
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
