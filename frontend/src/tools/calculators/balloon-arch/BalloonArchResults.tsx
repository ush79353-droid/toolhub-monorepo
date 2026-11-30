'use client';

import { useState } from 'react';
import { BalloonArchDiagram } from './BalloonArchDiagram';
import {
  ARCH_TYPE_LABELS,
  BALLOON_KIND_LABELS,
  GEOMETRY_LABELS,
  type BalloonArchResult,
} from './types';
import {
  formatDiameter,
  formatLength,
  formatMoney,
  fmt,
} from './calculation';

interface BalloonArchResultsProps {
  result: BalloonArchResult | null;
}

export function BalloonArchResults({ result }: BalloonArchResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter arch size and balloon settings to estimate quantity and cost.
      </div>
    );
  }

  const c = result.currency;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated balloons required
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {fmt(result.recommendedBalloons, 0)} balloons
        </p>
        <p className="mt-1 text-sm text-accent">
          Balloon cost {formatMoney(result.balloonCost, c)}
          {result.materialsCost > 0
            ? ` · project ${formatMoney(result.totalProjectCost, c)}`
            : ''}
        </p>
      </div>

      <BalloonArchDiagram result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Arch size</dt>
          <dd className="text-sm font-semibold text-accent">
            H {formatLength(result.heightMeters, result.dimUnit)} · W{' '}
            {formatLength(result.widthMeters, result.dimUnit)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Estimated arch length</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatLength(result.archLengthMeters, result.dimUnit, 3)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Geometry / type</dt>
          <dd className="text-sm font-medium text-accent">
            {GEOMETRY_LABELS[result.geometry]} ·{' '}
            {ARCH_TYPE_LABELS[result.archType]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Inflated diameter</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatDiameter(
              result.balloonDiameterMeters,
              result.diameterUnit,
            )}
          </dd>
        </div>
        {result.clusterCount != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Clusters</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.clusterCount} × {result.balloonsPerCluster}
              </dd>
            </div>
          </>
        ) : null}
        <div>
          <dt className="text-xs text-muted-foreground">Base / extras / total</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {result.baseBalloons} + {result.extraBalloons} ={' '}
            {result.recommendedBalloons}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Balloon type</dt>
          <dd className="text-sm font-medium text-accent">
            {BALLOON_KIND_LABELS[result.balloonKind]}
          </dd>
        </div>
        {result.pricePerBalloon != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Price per balloon</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMoney(result.pricePerBalloon, c)}
            </dd>
          </div>
        ) : null}
        {result.packsRequired != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Packs required</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.packsRequired} (
                {result.balloonsPurchased} purchased)
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Leftover balloons</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.unusedBalloons}
              </dd>
            </div>
          </>
        ) : null}
        {result.materialsCost > 0 ? (
          <div>
            <dt className="text-xs text-muted-foreground">Materials cost</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatMoney(result.materialsCost, c)}
            </dd>
          </div>
        ) : null}
        <div className="sm:col-span-2">
          <dt className="text-xs text-muted-foreground">
            Estimated total project cost
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatMoney(result.totalProjectCost, c)}
          </dd>
        </div>
      </dl>

      {result.colorAllocations.length > 1 ||
      (result.colorAllocations.length === 1 &&
        result.colorAllocations[0]!.percent < 100) ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Color plan (sums to recommended count)
          </p>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1 pr-2">Color</th>
                <th className="py-1 pr-2">Share</th>
                <th className="py-1">Count</th>
              </tr>
            </thead>
            <tbody>
              {result.colorAllocations.map((col) => (
                <tr key={col.id} className="border-b border-border/50">
                  <td className="py-1.5 pr-2">
                    <span
                      className="mr-1.5 inline-block h-2.5 w-2.5 rounded-sm"
                      style={{ background: col.hex }}
                    />
                    {col.label}
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {fmt(col.percent, 0)}%
                  </td>
                  <td className="py-1.5 tabular-nums">{col.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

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
