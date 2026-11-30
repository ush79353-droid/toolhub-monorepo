'use client';

import { useState } from 'react';
import { RollDiagram } from './RollDiagram';
import { roundN } from './calculation';
import type { RollLengthInput, RollLengthResult } from './types';
import {
  DIAMETER_UNIT_LABELS,
  LENGTH_UNIT_LABELS,
  THICKNESS_UNIT_LABELS,
} from './types';

interface Props {
  result: RollLengthResult | null;
  input: RollLengthInput;
}

export function RollLengthResults({ result, input }: Props) {
  const [showSteps, setShowSteps] = useState(false);
  const [showDetails, setShowDetails] = useState(true);

  return (
    <div className="space-y-3" aria-live="polite">
      <RollDiagram
        breakdown={result?.breakdown ?? null}
        outerUnit={DIAMETER_UNIT_LABELS[input.outerUnit]}
        innerUnit={DIAMETER_UNIT_LABELS[input.innerUnit]}
        thicknessUnit={THICKNESS_UNIT_LABELS[input.thicknessUnit]}
        lengthUnit={LENGTH_UNIT_LABELS[input.lengthUnit]}
      />

      {!result ? (
        <div
          className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
          role="status"
        >
          Enter three known values to solve for the remaining roll variable.
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Result · {result.breakdown.formulaUsed}
            </p>
            <p className="mt-1 text-sm text-accent">{result.explanation}</p>
          </div>

          <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Outer diameter</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(result.breakdown.outerDisplay, 6)}{' '}
                {DIAMETER_UNIT_LABELS[input.outerUnit]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Inner diameter</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(result.breakdown.innerDisplay, 6)}{' '}
                {DIAMETER_UNIT_LABELS[input.innerUnit]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Thickness</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(result.breakdown.thicknessDisplay, 6)}{' '}
                {THICKNESS_UNIT_LABELS[input.thicknessUnit]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Material length</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {roundN(result.breakdown.lengthDisplay, 6)}{' '}
                {LENGTH_UNIT_LABELS[input.lengthUnit]}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            className="text-xs font-semibold text-accent underline-offset-2 hover:underline"
            onClick={() => setShowDetails((s) => !s)}
          >
            {showDetails ? 'Hide' : 'Show'} roll details
          </button>
          {showDetails ? (
            <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Outer radius</dt>
                <dd className="text-sm tabular-nums text-accent">
                  {roundN(result.breakdown.outerRadiusM, 6)} m
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Inner radius</dt>
                <dd className="text-sm tabular-nums text-accent">
                  {roundN(result.breakdown.innerRadiusM, 6)} m
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Radial material depth
                </dt>
                <dd className="text-sm tabular-nums text-accent">
                  {roundN(result.breakdown.radialDepthM, 6)} m
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Approx. number of turns
                </dt>
                <dd className="text-sm tabular-nums text-accent">
                  {roundN(result.breakdown.approxTurns, 2)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Cross-sectional area
                </dt>
                <dd className="text-sm tabular-nums text-accent">
                  {roundN(result.breakdown.crossSectionAreaM2, 8)} m²
                </dd>
              </div>
              {result.breakdown.volumeM3 != null ? (
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Approx. volume (A×W)
                  </dt>
                  <dd className="text-sm tabular-nums text-accent">
                    {roundN(result.breakdown.volumeM3, 8)} m³
                  </dd>
                </div>
              ) : null}
              {result.breakdown.massKg != null ? (
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Approx. mass (L×T×W×ρ)
                  </dt>
                  <dd className="text-sm tabular-nums text-accent">
                    {roundN(result.breakdown.massKg, 6)} kg
                  </dd>
                </div>
              ) : null}
            </dl>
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
        </>
      )}
    </div>
  );
}
