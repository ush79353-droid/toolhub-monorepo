'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundN } from './calculation';
import type { PoolShockResult } from './types';

interface Props {
  result: PoolShockResult | null;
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
          className="grid grid-cols-[7rem_1fr_auto] items-center gap-2 text-xs"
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

export function PoolShockResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter volume, chlorine readings, and product strength for a theoretical
        shock estimate.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated product needed
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {b.productMassG != null
            ? `${roundN(b.productMassG, 1)} g`
            : `${roundN(b.productVolumeL ?? 0, 3)} L`}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <div
        className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-950"
        role="note"
      >
        Safety: never mix chlorine products; store in original containers; keep
        away from children/pets; follow label PPE. This estimate does not
        guarantee safe swimming—retest and obey product/local guidance. Wait
        times after shocking are product- and condition-specific.
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Combined chlorine</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.cacPpm, 2)} ppm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Estimated Cl increase
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.chlorineIncreasePpm, 2)} ppm
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Available chlorine required
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.availableChlorineG, 2)} g · {roundN(b.availableChlorineKg, 4)}{' '}
            kg · {roundN(b.availableChlorineOz, 2)} oz ·{' '}
            {roundN(b.availableChlorineLb, 4)} lb
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Pool volume</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.volumeLiters, 1)} L
            {b.helperVolumeLiters != null ? ' (from dimensions)' : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">TC · FC</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.tacPpm, 2)} · {roundN(b.facPpm, 2)} ppm
          </dd>
        </div>
        {b.productMassG != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Granular product</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.productMassG, 2)} g · {roundN(b.productMassKg ?? 0, 4)} kg
              · {roundN(b.productMassOz ?? 0, 2)} oz ·{' '}
              {roundN(b.productMassLb ?? 0, 4)} lb
            </dd>
          </div>
        ) : null}
        {b.productVolumeL != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Liquid product</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.productVolumeMl ?? 0, 0)} mL ·{' '}
              {roundN(b.productVolumeL, 3)} L ·{' '}
              {roundN(b.productVolumeFlOz ?? 0, 1)} fl oz ·{' '}
              {roundN(b.productVolumeGal ?? 0, 4)} gal
            </dd>
          </div>
        ) : null}
        {b.packagesToBuy != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Packages</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                exact {roundN(b.packagesExact ?? 0, 3)} · buy {b.packagesToBuy}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Purchase cost</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.purchaseCost != null ? money(b.purchaseCost) : '—'}
              </dd>
            </div>
          </>
        ) : null}
      </dl>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Chlorine measurements (FC + CC = TC)
        </p>
        <BarList points={b.chartChlorine} format={(v) => `${v} ppm`} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Estimated chlorine requirement
        </p>
        <BarList points={b.chartIncrease} format={(v) => `${v} ppm`} />
      </div>

      <div className="rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Chemical product amount
        </p>
        <BarList
          points={b.chartProduct}
          format={(v) =>
            result.shockType === 'cal-hypo'
              ? `${roundN(v, 1)} g`
              : `${roundN(v, 0)} mL`
          }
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
