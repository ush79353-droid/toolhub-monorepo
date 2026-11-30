'use client';

import { useState } from 'react';
import { formatMeasurement, fmt } from './calculation';
import {
  BIAS_METHOD_LABELS,
  BINDING_TYPE_LABELS,
  type LengthUnit,
  type QuiltBindingResult,
} from './types';

interface QuiltBindingResultsProps {
  result: QuiltBindingResult | null;
  displayUnit: LengthUnit;
}

export function QuiltBindingResults({
  result,
  displayUnit,
}: QuiltBindingResultsProps) {
  const [showSteps, setShowSteps] = useState(false);
  const u = displayUnit;

  if (!result) {
    return (
      <div className="rounded-xl border border-border bg-muted/20 p-4 text-sm text-muted-foreground">
        Enter quilt size, strip width, and fabric width to calculate binding
        length and yardage.
      </div>
    );
  }

  const m = (inches: number) => formatMeasurement(inches, u);

  return (
    <div
      className="space-y-3 rounded-xl border border-border bg-muted/20 p-4"
      aria-live="polite"
    >
      <h3 className="text-sm font-semibold text-accent">
        Length of binding · {BINDING_TYPE_LABELS[result.bindingType]}
      </h3>
      <p className="text-xs text-muted-foreground">{result.explanation}</p>

      <div className="rounded-lg border border-border bg-white px-4 py-3">
        <p className="text-xs text-muted-foreground">Required binding length</p>
        <p className="text-3xl font-bold tracking-tight text-accent tabular-nums">
          {m(result.requiredBindingLengthIn)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Perimeter {m(result.perimeterIn)} + allowance {m(result.allowanceIn)}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Fabric yardage</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {fmt(result.fabricYardageYd, 2)} yd
          </dd>
        </div>
        <div className="rounded-lg border border-border bg-white px-3 py-2">
          <dt className="text-xs text-muted-foreground">Cutting length</dt>
          <dd className="font-semibold text-accent tabular-nums">
            {m(result.fabricLengthIn)}
          </dd>
        </div>
        {result.numberOfStrips != null ? (
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-xs text-muted-foreground">Number of strips</dt>
            <dd className="font-semibold text-accent tabular-nums">
              {result.numberOfStrips}
            </dd>
          </div>
        ) : null}
        {result.assembledLengthIn != null ? (
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-xs text-muted-foreground">Assembled length</dt>
            <dd className="font-semibold text-accent tabular-nums">
              {m(result.assembledLengthIn)}
            </dd>
          </div>
        ) : null}
        {result.biasTheoreticalAreaIn2 != null ? (
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-xs text-muted-foreground">
              Theoretical strip area
            </dt>
            <dd className="font-semibold text-accent tabular-nums">
              {fmt(result.biasTheoreticalAreaIn2, 0)} in²
            </dd>
          </div>
        ) : null}
        {result.biasCuttingSquareIn != null ? (
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-xs text-muted-foreground">
              Continuous cut square
            </dt>
            <dd className="font-semibold text-accent tabular-nums">
              {m(result.biasCuttingSquareIn)}
            </dd>
          </div>
        ) : null}
        {result.biasTheoreticalSquareIn != null ? (
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-xs text-muted-foreground">
              Min √area (theoretical)
            </dt>
            <dd className="font-semibold text-accent tabular-nums">
              {m(result.biasTheoreticalSquareIn)}
            </dd>
          </div>
        ) : null}
        {result.biasMethod != null ? (
          <div className="rounded-lg border border-border bg-white px-3 py-2">
            <dt className="text-xs text-muted-foreground">Bias method</dt>
            <dd className="font-semibold text-accent">
              {BIAS_METHOD_LABELS[result.biasMethod]}
            </dd>
          </div>
        ) : null}
      </dl>

      {result.purchaseYardageYd !== result.fabricYardageYd ? (
        <div className="rounded-lg border border-border bg-white px-3 py-2 text-sm">
          <p className="text-xs text-muted-foreground">Rounded purchase</p>
          <p className="font-semibold text-accent tabular-nums">
            {fmt(result.purchaseYardageYd, 2)} yd ({m(result.purchaseLengthIn)})
          </p>
        </div>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        onClick={() => setShowSteps((s) => !s)}
        className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent hover:bg-muted/30"
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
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
