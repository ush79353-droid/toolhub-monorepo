'use client';

import { useState } from 'react';
import { BlindSizeDiagram } from './BlindSizeDiagram';
import {
  convertFromInches,
  formatBlindMeasure,
  formatFractionalInches,
  fmt,
} from './calculation';
import {
  BLIND_TYPE_LABELS,
  MOUNT_LABELS,
  type BlindSizeResult,
} from './types';

interface BlindSizeResultsProps {
  result: BlindSizeResult | null;
}

export function BlindSizeResults({ result }: BlindSizeResultsProps) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter window measurements to calculate blind ordering size.
      </div>
    );
  }

  const u = result.unit;

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended blind ordering size
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {u === 'in'
            ? `${formatFractionalInches(result.orderingWidthIn)} × ${formatFractionalInches(result.orderingHeightIn)} in`
            : `${fmt(convertFromInches(result.orderingWidthIn, u), 2)} × ${fmt(convertFromInches(result.orderingHeightIn, u), 2)} ${u}`}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {u === 'in'
            ? `${fmt(convertFromInches(result.orderingWidthIn, 'cm'), 2)} × ${fmt(convertFromInches(result.orderingHeightIn, 'cm'), 2)} cm`
            : `${formatFractionalInches(result.orderingWidthIn)} × ${formatFractionalInches(result.orderingHeightIn)} in`}
        </p>
      </div>

      <BlindSizeDiagram result={result} />

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Mount</dt>
          <dd className="text-sm font-medium text-accent">
            {MOUNT_LABELS[result.mountType]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Blind type</dt>
          <dd className="text-sm font-medium text-accent">
            {BLIND_TYPE_LABELS[result.blindType]}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            {result.mountType === 'inside'
              ? 'Minimum measured width'
              : 'Opening width'}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatBlindMeasure(result.measuredWidthIn, u)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            {result.mountType === 'inside'
              ? 'Maximum measured height'
              : 'Opening height'}
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {formatBlindMeasure(result.measuredHeightIn, u)}
          </dd>
        </div>
        {result.mountType === 'inside' ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Average width</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatBlindMeasure(result.averageWidthIn, u)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Average height</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatBlindMeasure(result.averageHeightIn, u)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Width variation</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatFractionalInches(result.widthVariationIn)} in (
                {fmt(result.widthVariationIn, 3)})
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Height variation</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {formatFractionalInches(result.heightVariationIn)} in (
                {fmt(result.heightVariationIn, 3)})
              </dd>
            </div>
          </>
        ) : null}
        {result.manufacturedWidthIn != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">
              Manufactured width (manual)
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatBlindMeasure(result.manufacturedWidthIn, u)}
            </dd>
          </div>
        ) : null}
        {result.diagonalDifferenceIn != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Diagonal difference</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {formatBlindMeasure(result.diagonalDifferenceIn, u)}
            </dd>
          </div>
        ) : null}
        {result.recessStatus ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">Recess depth</dt>
            <dd className="text-sm font-medium text-accent">
              {result.recessStatus === 'meets'
                ? 'Meets entered requirement'
                : result.recessStatus === 'insufficient'
                  ? 'Insufficient recess depth'
                  : 'Cannot verify without product specifications'}
              {result.recessNote ? (
                <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                  {result.recessNote}
                </span>
              ) : null}
            </dd>
          </div>
        ) : null}
        {result.readyMadeMatch ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Illustrative ready-made
            </dt>
            <dd className="text-sm font-medium text-accent">
              {result.readyMadeMatch}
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
