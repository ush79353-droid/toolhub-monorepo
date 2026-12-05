'use client';

import { formatMoney, round2 } from './calculation';
import type { QuarantineSilverLiningResult } from './types';

interface Props {
  result: QuarantineSilverLiningResult | null;
}

export function QuarantineSilverLiningResults({ result }: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter a period and commute details to estimate potential time, cost, and
        emissions effects.
      </div>
    );
  }

  const moneyParts = [
    { label: 'Fuel', value: result.fuelCostSaved },
    { label: 'Parking', value: result.parkingSaved },
    { label: 'Tolls', value: result.tollSaved },
    { label: 'Tickets', value: result.ticketSaved },
    { label: 'Other commute', value: result.otherCommuteSaved },
    { label: 'Home extras', value: -result.homeExtraCost },
  ];
  const maxMoney = Math.max(
    1,
    ...moneyParts.map((p) => Math.abs(p.value))
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-xl border border-border bg-accent px-4 py-4 text-white sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-white/80">
          Avoided commute days (avg model)
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums sm:text-3xl">
          {round2(result.avoidedCommuteDays)}
        </p>
        <p className="mt-1 text-sm text-white/85">
          Period ≈ {round2(result.durationDays)} days · not a welfare score
        </p>
      </div>

      {result.showTime ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Metric label="Hours avoided" value={String(round2(result.savedHours))} />
          <Metric
            label="Minutes avoided"
            value={String(round2(result.savedMinutes))}
          />
          <Metric
            label="24h-day equiv."
            value={String(round2(result.savedDaysEquivalent))}
          />
          <Metric
            label="8h-workday equiv."
            value={String(round2(result.workdayEquivalents8h))}
          />
        </div>
      ) : null}

      {result.showTime ? (
        <div
          className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
          role="img"
          aria-label="Time savings comparison"
        >
          <p className="text-sm font-semibold text-accent">Time snapshot</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Daily round-trip: {result.dailyRoundTripMinutes} min · Typical week:{' '}
            {round2(result.averageWeeklyHoursAvoided)} h avoided if that schedule
            continues.
          </p>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent"
              style={{
                width: `${Math.min(100, (result.savedHours / Math.max(result.savedHours, 40)) * 100)}%`,
              }}
            />
          </div>
        </div>
      ) : null}

      {result.showFinancial ? (
        <>
          <div className="grid grid-cols-2 gap-2">
            <Metric
              label="Gross savings"
              value={formatMoney(result.grossFinancialSavings, result.currency)}
            />
            <Metric
              label="Net savings"
              value={formatMoney(result.netFinancialSavings, result.currency)}
            />
          </div>
          <div
            className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
            role="img"
            aria-label="Financial savings breakdown"
          >
            <p className="text-sm font-semibold text-accent">Cost breakdown</p>
            <ul className="mt-3 space-y-2">
              {moneyParts.map((row) => (
                <li key={row.label}>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{row.label}</span>
                    <span>
                      {formatMoney(row.value, result.currency)}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${row.value < 0 ? 'bg-destructive/70' : 'bg-primary/80'}`}
                      style={{
                        width: `${Math.min(100, (Math.abs(row.value) / maxMoney) * 100)}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}

      {result.showEcological ? (
        <>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Metric
              label="Distance avoided"
              value={`${round2(result.avoidedDistanceKm)} km`}
            />
            <Metric
              label="Fuel saved (est.)"
              value={
                result.estimatedFuelSavedLiters == null
                  ? '—'
                  : `${round2(result.estimatedFuelSavedLiters)} L`
              }
            />
            <Metric
              label="CO₂ avoided (est.)"
              value={
                result.estimatedCO2AvoidedKg == null
                  ? '—'
                  : `${round2(result.estimatedCO2AvoidedKg)} kg`
              }
            />
          </div>
          <div
            className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
            role="img"
            aria-label="CO2 reduction estimate"
          >
            <p className="text-sm font-semibold text-accent">
              Ecological estimate
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.emissionsAssumptions}
            </p>
            {result.estimatedCO2AvoidedKg != null ? (
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent/80"
                  style={{
                    width: `${Math.min(100, (result.estimatedCO2AvoidedKg / Math.max(result.estimatedCO2AvoidedKg, 180)) * 100)}%`,
                  }}
                />
              </div>
            ) : null}
          </div>
        </>
      ) : null}

      <p className="text-sm text-muted-foreground">{result.explanation}</p>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}
