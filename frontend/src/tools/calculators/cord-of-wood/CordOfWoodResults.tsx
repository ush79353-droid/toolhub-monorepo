'use client';

import { useState } from 'react';
import { CordOfWoodDiagram } from './CordOfWoodDiagram';
import { formatMoney, fmt } from './calculation';
import { WOOD_TYPE_LABELS, type CordOfWoodResult } from './types';

interface CordOfWoodResultsProps {
  result: CordOfWoodResult | null;
}

export function CordOfWoodResults({ result }: CordOfWoodResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter firewood stack dimensions to calculate cords and face cords.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Full cords
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {fmt(result.fullCords, 4)}
        </p>
        <p className="mt-1 text-sm text-accent">
          {fmt(result.fullCordPercentage, 2)}% of one full cord · Stack{' '}
          {fmt(result.totalVolumeFt3, 2)} ft³
        </p>
      </div>

      <CordOfWoodDiagram result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Volume (ft³)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.totalVolumeFt3, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Volume (m³)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.totalVolumeM3, 6)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Volume (yd³)</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.totalVolumeYd3, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Wood type</dt>
          <dd className="text-sm font-medium text-accent">
            {WOOD_TYPE_LABELS[result.woodType]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Reference face cords ({fmt(result.referenceLogLengthIn, 0)} in)
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.faceCords, 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Face cord %</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.faceCordPercentage, 2)}%
            <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
              May exceed 100% when more than one reference face cord.
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Reference face cord volume
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {fmt(result.referenceFaceCordVolumeFt3, 4)} ft³
          </dd>
        </div>
        {result.stacks.length > 1
          ? result.stacks.map((s, i) => (
              <div key={s.id}>
                <dt className="text-xs text-muted-foreground">
                  Stack {i + 1} volume
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {fmt(s.volumeFt3, 4)} ft³
                </dd>
              </div>
            ))
          : null}
        {result.woodCost != null ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Wood cost</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatMoney(result.woodCost, result.currency)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Delivery + stacking + other
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatMoney(
                  result.delivery + result.stackingFee + result.otherFees,
                  result.currency,
                )}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Tax</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatMoney(result.tax, result.currency)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Estimated total</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatMoney(result.estimatedTotalCost ?? 0, result.currency)}
              </dd>
            </div>
          </>
        ) : null}
        {result.estimatedWeightLb != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Est. weight</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmt(result.estimatedWeightLb, 0)} lb
            </dd>
          </div>
        ) : null}
        {result.estimatedEnergyBtu != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Est. energy</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmt(result.estimatedEnergyBtu, 0)} BTU
              {result.usefulEnergyBtu != null
                ? ` · useful ${fmt(result.usefulEnergyBtu, 0)} BTU`
                : ''}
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
