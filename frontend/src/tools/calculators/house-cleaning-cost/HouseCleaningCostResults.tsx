'use client';

import { useState } from 'react';
import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  FREQUENCY_LABELS,
  MODE_LABELS,
  type HouseCleaningResult,
} from './types';

interface Props {
  result: HouseCleaningResult | null;
}

export function HouseCleaningCostResults({ result }: Props) {
  const [showSteps, setShowSteps] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);

  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter cleaning rates, hours, area, or rooms to estimate house cleaning
        costs.
      </div>
    );
  }

  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const b = result.breakdown;
  const maxBar = Math.max(...b.chartPoints.map((p) => Math.abs(p.value)), 1e-9);

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Estimated cleaning cost · {MODE_LABELS[result.mode]}
        </p>
        <p className="mt-1 text-2xl font-semibold text-accent">
          {money(b.finalCost)}
        </p>
        <p className="mt-1 text-sm text-accent">{result.explanation}</p>
      </div>

      {b.chartPoints.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3">
          <p className="text-xs font-semibold text-accent">Cost composition</p>
          <ul className="mt-2 space-y-1.5">
            {b.chartPoints.map((row) => (
              <li
                key={row.label}
                className="grid grid-cols-[5rem_1fr_auto] items-center gap-2 text-xs"
              >
                <span className="text-muted-foreground">{row.label}</span>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{
                      width: `${Math.min(
                        100,
                        (Math.abs(row.value) / maxBar) * 100
                      )}%`,
                    }}
                  />
                </div>
                <span className="tabular-nums text-accent">
                  {money(row.value)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Base cleaning</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.baseCost)}
          </dd>
        </div>
        {b.serviceSurcharge > 0 ? (
          <div>
            <dt className="text-xs text-muted-foreground">Service surcharge</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.serviceSurcharge)}
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="text-xs text-muted-foreground">Additional services</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.extrasCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Supplies</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.suppliesCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Fees</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.additionalFees)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Discount</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            −{money(b.discountAmount)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Tax</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.taxAmount)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Final total</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.finalCost)}
          </dd>
        </div>
      </dl>

      {result.mode === 'hourly' ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Cleaners</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.cleaners}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Elapsed cleaning time
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.elapsedHours} h
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Person-hours</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.personHours}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              Avg cost / person-hour
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {b.costPerPersonHour != null ? money(b.costPerPersonHour) : '—'}
            </dd>
          </div>
        </dl>
      ) : null}

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">
            Avg cost / room (estimate)
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.costPerRoom != null ? money(b.costPerRoom) : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">
            Cost / sq ft (incl. extras/tax when present)
          </dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.costPerSqFt != null ? money(b.costPerSqFt) : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Cost / m²</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.costPerSqM != null ? money(b.costPerSqM) : '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Frequency</dt>
          <dd className="text-sm font-semibold text-accent">
            {FREQUENCY_LABELS[result.frequency]}
          </dd>
        </div>
      </dl>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-muted-foreground">Cost per visit</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.costPerVisit)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Visits / year</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {b.annualVisits}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Est. monthly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.averageMonthlyCost)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Est. yearly</dt>
          <dd className="text-sm font-semibold tabular-nums text-accent">
            {money(b.annualCost)}
          </dd>
        </div>
      </dl>

      {b.budgetRemaining != null || (b.overBudget != null && b.overBudget > 0) ? (
        <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Budget remaining</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.budgetRemaining ?? 0)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Over budget</dt>
            <dd className="text-sm font-semibold tabular-nums text-accent">
              {money(b.overBudget ?? 0)}
            </dd>
          </div>
        </dl>
      ) : null}

      {b.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
          <p className="text-xs font-semibold">Quote comparison</p>
          <ul className="mt-2 space-y-1 text-xs">
            <li>Hourly: {money(b.compare.hourly)}</li>
            <li>Area: {money(b.compare.area)}</li>
            <li>Rooms: {money(b.compare.rooms)}</li>
            <li>
              Cheapest:{' '}
              {b.compare.cheapest === 'tie'
                ? 'Tie / incomplete'
                : b.compare.cheapest}
              {b.compare.savingsPercent != null
                ? ` · spread ${b.compare.savingsPercent}%`
                : ''}
            </li>
          </ul>
        </div>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline"
        onClick={() => setShowBreakdown((v) => !v)}
      >
        {showBreakdown ? 'Hide' : 'Show'} itemized lines
      </button>
      {showBreakdown ? (
        <div className="space-y-2 rounded-xl border border-border bg-white px-4 py-3 text-xs">
          {b.roomLines.length > 0 ? (
            <div>
              <p className="font-semibold text-accent">Rooms</p>
              <ul className="mt-1 space-y-0.5">
                {b.roomLines.map((r) => (
                  <li key={r.id} className="flex justify-between gap-2">
                    <span>
                      {r.name} × {r.quantity}
                    </span>
                    <span className="tabular-nums">{money(r.total)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {b.extraLines.length > 0 ? (
            <div>
              <p className="font-semibold text-accent">Extras</p>
              <ul className="mt-1 space-y-0.5">
                {b.extraLines.map((e) => (
                  <li key={e.id} className="flex justify-between gap-2">
                    <span>
                      {e.name} × {e.quantity}
                    </span>
                    <span className="tabular-nums">{money(e.total)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {b.minimumApplied ? (
            <p className="text-muted-foreground">
              Minimum booking floor applied to raise the payable amount (not
              stacked as an extra fee).
            </p>
          ) : null}
        </div>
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
