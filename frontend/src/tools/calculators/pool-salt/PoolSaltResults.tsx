'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundN } from './calculation';
import type { PoolSaltResult } from './types';

interface Props {
  result: PoolSaltResult | null;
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
          className="grid grid-cols-[6.5rem_1fr_auto] items-center gap-2 text-xs"
        >
          <span className="truncate text-muted-foreground">{row.label}</span>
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

export function PoolSaltResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter pool volume and current/desired salinity to estimate salt needed.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {b.status === 'high'
            ? 'High salinity'
            : b.status === 'ok'
              ? 'No salt needed'
              : 'Salt required'}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {b.status === 'add'
            ? `${roundN(b.productSaltKg, 2)} kg`
            : b.status === 'ok'
              ? '0 kg'
              : 'Do not add salt'}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      {b.status === 'high' ? (
        <div
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950"
          role="note"
        >
          Current salt concentration exceeds the desired level. Do not add salt.
          Never add chemicals to “remove” salt—only dilution/replacement under
          appropriate guidance can lower salinity.
        </div>
      ) : null}

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Pool volume</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.volumeLiters, 1)} L
            {b.helperVolumeLiters != null
              ? ' (from dimensions)'
              : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Δ concentration</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.deltaPpm, 1)} ppm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Current · Desired</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.currentPpm, 1)} · {roundN(b.targetPpm, 1)} ppm
          </dd>
        </div>
        {b.status === 'add' ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Salt mass</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(b.productSaltKg, 3)} kg · {roundN(b.saltGrams, 0)} g ·{' '}
                {roundN(b.saltPounds, 2)} lb
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Exact bag equivalents
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(b.exactBags, 3)} × {roundN(b.bagWeightKg, 2)} kg
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Whole bags to purchase
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.wholeBagsToPurchase}
                {b.additionalBagsToBuy !== b.wholeBagsToPurchase
                  ? ` (buy ${b.additionalBagsToBuy} more)`
                  : ''}
              </dd>
            </div>
          </>
        ) : null}
        {b.purchaseCost != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">
                Purchase cost (whole bags)
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {money(b.purchaseCost)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Prorated salt cost
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.proratedCost != null ? money(b.proratedCost) : '—'}
              </dd>
            </div>
          </>
        ) : null}
        {b.replacementFraction != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">
                Replacement fraction
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(b.replacementFraction * 100, 2)}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Water to replace
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(b.replacementLiters ?? 0, 1)} L
              </dd>
            </div>
          </>
        ) : null}
        {b.projectedPpmAfterAdd != null ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Estimated ppm after addition
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.projectedPpmAfterAdd, 1)} ppm
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Current vs desired concentration
        </p>
        <BarList points={b.chartConc} format={(v) => `${v} ppm`} />
      </div>

      {b.status === 'add' ? (
        <>
          <div className="rounded-xl border border-border bg-white px-3 py-3">
            <p className="text-xs font-semibold text-accent">Salt addition</p>
            <BarList
              points={b.chartSalt}
              format={(v) => `${roundN(v, 2)} kg`}
            />
          </div>
          <div className="rounded-xl border border-border bg-white px-3 py-3">
            <p className="text-xs font-semibold text-accent">
              Exact bag equivalents by size
            </p>
            <BarList
              points={b.chartBags}
              format={(v) => `${roundN(v, 2)} bags`}
            />
          </div>
        </>
      ) : null}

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
