'use client';

import { useState } from 'react';
import { SofaDiagram } from './SofaDiagram';
import {
  CLEARANCE_LABELS,
  FIT_LABELS,
  fromMeters,
  roundN,
} from './calculation';
import {
  LENGTH_UNIT_LABELS,
  SOFA_CONFIG_LABELS,
  SOFA_TYPE_LABELS,
  type SofaSizeInput,
  type SofaSizeResult,
} from './types';

interface Props {
  result: SofaSizeResult | null;
  input: SofaSizeInput;
}

export function SofaSizeResults({ result, input }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter sofa dimensions to estimate seating, footprint, and room fit.
      </div>
    );
  }

  const b = result.breakdown;
  const u = LENGTH_UNIT_LABELS[result.unit];
  const len = (m: number) => `${roundN(fromMeters(m, result.unit), 2)} ${u}`;

  return (
    <div className="space-y-3" aria-live="polite">
      <SofaDiagram breakdown={b} input={input} />

      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {SOFA_TYPE_LABELS[result.sofaType]} ·{' '}
          {SOFA_CONFIG_LABELS[result.config]}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Overall W × D × H</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {len(b.overallWidthM)} × {len(b.overallDepthM)} ×{' '}
            {len(b.overallHeightM)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Usable seat width</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {len(b.usableSeatWidthM)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Seat width / person
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {len(b.seatPerPersonM)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Est. seating capacity
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.estimatedSeats} (floor estimate)
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Footprint</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundN(b.footprintM2, 3)} m² · {roundN(b.footprintFt2, 2)} ft²
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Seat H / depth</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {len(b.seatHeightM)} · {len(b.seatDepthM)}
          </dd>
        </div>
      </dl>

      {b.roomAreaM2 != null && b.roomFit ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Room area</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.roomAreaM2, 3)} m²
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Coverage</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.coveragePercent ?? 0, 2)}%
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Remaining floor area
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundN(b.remainingAreaM2 ?? 0, 3)} m²
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Best orientation</dt>
            <dd className="text-sm font-semibold text-accent">
              {b.roomFit.best}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-muted-foreground">
              Orientation A / B
            </dt>
            <dd className="text-sm text-accent">
              {FIT_LABELS[b.roomFit.orientationA]} /{' '}
              {FIT_LABELS[b.roomFit.orientationB]}
            </dd>
            <p className="mt-1 text-xs text-muted-foreground">
              {b.roomFit.limitingNote} Remaining area is total floor, not
              contiguous walkways.
            </p>
          </div>
        </dl>
      ) : null}

      {input.showDelivery ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Doorway</dt>
            <dd className="text-sm text-accent">
              {CLEARANCE_LABELS[b.doorway]}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Hallway</dt>
            <dd className="text-sm text-accent">
              {CLEARANCE_LABELS[b.hallway]}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Staircase</dt>
            <dd className="text-sm text-accent">
              {CLEARANCE_LABELS[b.staircase]}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Elevator</dt>
            <dd className="text-sm text-accent">
              {CLEARANCE_LABELS[b.elevator]}
            </dd>
          </div>
          {b.deliveryNotes.map((n) => (
            <p
              key={n}
              className="sm:col-span-2 text-xs text-muted-foreground"
            >
              {n}
            </p>
          ))}
        </dl>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border bg-white px-3 py-3">
        <p className="text-xs font-semibold text-accent">
          Indicative standard size ranges (cm)
        </p>
        <table className="mt-2 w-full min-w-[18rem] text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1.5 pr-2 font-medium">Type</th>
              <th className="py-1.5 pr-2 font-medium">Width</th>
              <th className="py-1.5 font-medium">Depth</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Armchair', '80–100', '80–95'],
              ['Loveseat', '130–160', '80–95'],
              ['Two-seater', '140–170', '80–95'],
              ['Three-seater', '180–230', '85–100'],
              ['Four-seater', '240–280', '90–105'],
              ['Sectional', '250–400+', '150–250'],
              ['Sleeper', '180–230', '90–100'],
            ].map(([t, w, d]) => (
              <tr key={t} className="border-b border-border/60">
                <td className="py-1.5 pr-2 text-accent">{t}</td>
                <td className="py-1.5 pr-2 tabular-nums text-accent">{w}</td>
                <td className="py-1.5 tabular-nums text-accent">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Ranges are approximate — not fixed manufacturer standards.
        </p>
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
