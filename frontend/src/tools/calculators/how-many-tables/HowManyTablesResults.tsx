'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { roundCm } from './calculation';
import {
  MODE_LABELS,
  SHAPE_LABELS,
  type HowManyTablesResult,
} from './types';

interface Props {
  result: HowManyTablesResult | null;
}

function fmtArea(cm2: number): string {
  if (!Number.isFinite(cm2) || cm2 <= 0) return '—';
  const m2 = cm2 / 10000;
  return `${roundCm(m2, 2)} m²`;
}

export function HowManyTablesResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter table dimensions or guest counts to plan seating and table
        quantities.
      </div>
    );
  }

  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {MODE_LABELS[result.mode]} · {SHAPE_LABELS[result.shape]}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {result.mode === 'tables-needed'
            ? `${b.tablesNeeded} tables`
            : result.mode === 'required-table-size'
              ? result.shape === 'round'
                ? `⌀ ${roundCm(b.requiredDiameterCm ?? 0)} cm`
                : `L ≈ ${roundCm(b.requiredLengthCm ?? 0)} cm`
              : result.mode === 'mixed-tables'
                ? `${b.mixedTotalSeats} seats`
                : `${b.seatsPerTable} seats`}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        {result.mode !== 'mixed-tables' ? (
          <div>
            <dt className="text-xs text-muted-foreground">Seats per table</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.seatsPerTable}
            </dd>
          </div>
        ) : null}
        {result.mode === 'tables-needed' || result.mode === 'mixed-tables' ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">Guests</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.guests}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                {result.mode === 'mixed-tables'
                  ? 'Total tables'
                  : 'Tables needed'}
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {result.mode === 'mixed-tables'
                  ? b.mixedTotalTables
                  : b.tablesNeeded}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Total seats</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.totalSeats}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Empty / unused</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.emptySeats}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Occupancy</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.occupancyPercent}%
              </dd>
            </div>
          </>
        ) : null}
        {result.mode === 'seating-capacity' && result.shape === 'rectangular' ? (
          <>
            <div>
              <dt className="text-xs text-muted-foreground">
                Seats per long side
              </dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.seatsPerLongSide}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">End seats</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {b.endSeats}
              </dd>
            </div>
          </>
        ) : null}
        {result.shape === 'round' && b.circumferenceCm != null ? (
          <div>
            <dt className="text-xs text-muted-foreground">Circumference</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {roundCm(b.circumferenceCm)} cm
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="text-xs text-muted-foreground">Space / person</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {roundCm(b.spacePerPersonCm)} cm
          </dd>
        </div>
      </dl>

      {result.mode === 'tables-needed' && b.availableTables > 0 ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Available tables</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.availableTables}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Additional tables needed
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.additionalTables}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Additional seats needed
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.additionalSeatsNeeded}
            </dd>
          </div>
        </dl>
      ) : null}

      {result.mode === 'mixed-tables' && b.mixedGroups.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-xs">
          <p className="font-semibold text-accent">Groups</p>
          <ul className="mt-2 space-y-1">
            {b.mixedGroups.map((g) => (
              <li key={g.id} className="flex justify-between gap-2">
                <span>
                  {g.label}: {g.quantity} × {g.seats}
                </span>
                <span className="tabular-nums">{g.subtotal} seats</span>
              </li>
            ))}
          </ul>
          {b.additionalSeatsNeeded > 0 ? (
            <p className="mt-2 text-rose-600">
              {b.additionalSeatsNeeded} additional seats required for{' '}
              {b.guests} guests.
            </p>
          ) : null}
        </div>
      ) : null}

      {b.rental ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Table rental</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.rental.tableCost)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Chair rental</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.rental.chairCost)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Setup / delivery</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.rental.fees)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Discount</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              −{money(b.rental.discount)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Tax</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.rental.tax)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Rental total</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.rental.total)}
            </dd>
          </div>
          {b.rental.costPerGuest != null ? (
            <div>
              <dt className="text-xs text-muted-foreground">Cost / guest</dt>
              <dd className="text-sm font-semibold tabular-nums text-accent">
                {money(b.rental.costPerGuest)}
              </dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      {b.venue ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">
              Footprint / table
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmtArea(b.venue.footprintPerTableCm2)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Combined footprint
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {fmtArea(b.venue.totalFootprintCm2)}
            </dd>
          </div>
          {b.venue.venueAreaCm2 > 0 ? (
            <>
              <div>
                <dt className="text-xs text-muted-foreground">Venue area</dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {fmtArea(b.venue.venueAreaCm2)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Surplus / deficit
                </dt>
                <dd className="text-sm font-semibold tabular-nums text-accent">
                  {fmtArea(Math.abs(b.venue.surplusCm2))}
                  {b.venue.surplusCm2 < 0 ? ' short' : ' spare'}
                </dd>
              </div>
            </>
          ) : null}
        </dl>
      ) : null}

      {result.warnings.length > 0 ? (
        <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs text-amber-900">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowSteps((v) => !v)}
      >
        {showSteps ? 'Hide' : 'Show'} formula steps
      </button>
      {showSteps ? (
        <ol className="list-decimal space-y-1 rounded-xl border border-border bg-white px-4 py-3 pl-8 text-xs text-accent">
          {result.formulaSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
