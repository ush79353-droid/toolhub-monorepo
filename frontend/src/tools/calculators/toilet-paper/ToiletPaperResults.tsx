'use client';

import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  formatDays,
  formatRolls,
  formatSheets,
} from './calculation';
import type { ToiletPaperResult } from './types';

interface Props {
  result: ToiletPaperResult | null;
}

function Metric({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
      {hint ? (
        <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

function Bar({
  label,
  value,
  max,
  display,
}: {
  label: string;
  value: number;
  max: number;
  display: string;
}) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2 text-xs text-accent">
        <span>{label}</span>
        <span className="tabular-nums text-muted-foreground">{display}</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={`${label}: ${display}`}
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ToiletPaperResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter household size, usage, and supply details to see estimates.
      </div>
    );
  }

  const daily = result.householdSheetsPerDay;
  const chartMax = Math.max(
    daily,
    result.sheetsPerWeek / 7,
    result.sheetsPerMonth / 30,
    1
  );

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Daily household use
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {formatSheets(result.householdSheetsPerDay)} sheets
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatSheets(result.sheetsPerPersonPerDay)} sheets / person / day ·
          weekly {formatSheets(result.sheetsPerWeek)} · 30-day month{' '}
          {formatSheets(result.sheetsPerMonth)}
        </p>
      </div>

      {result.mode === 'rolls-needed' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Rolls required"
            value={String(result.rollsRequired ?? 0)}
            hint={
              result.rollsRequiredExact != null
                ? `Exact ${formatRolls(result.rollsRequiredExact)} before ceil`
                : undefined
            }
          />
          <Metric
            label="Packs required"
            value={String(result.packsRequired ?? 0)}
          />
          <Metric
            label="Sheets required"
            value={formatSheets(result.estimatedSheetsRequired ?? 0)}
          />
          <Metric
            label="With safety stock"
            value={formatSheets(result.totalSheetsIncludingReserve ?? 0)}
            hint={
              result.reserveSheets && result.reserveSheets > 0
                ? `Reserve ${formatSheets(result.reserveSheets)} sheets`
                : 'No reserve'
            }
          />
          <Metric
            label="Sheets purchased"
            value={formatSheets(result.totalSheetsPurchased ?? 0)}
          />
          <Metric
            label="Leftover sheets"
            value={formatSheets(result.leftoverSheets ?? 0)}
            hint={
              result.leftoverRolls != null
                ? `≈ ${formatRolls(result.leftoverRolls)} rolls`
                : undefined
            }
          />
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Available sheets"
            value={formatSheets(result.availableSheets ?? 0)}
            hint={
              result.availableRollsEquivalent != null
                ? `≈ ${formatRolls(result.availableRollsEquivalent)} roll-equivalents`
                : undefined
            }
          />
          <Metric
            label="Days remaining"
            value={formatDays(result.supplyDurationDays ?? 0)}
          />
          <Metric
            label="Weeks remaining"
            value={formatDays(result.supplyDurationWeeks ?? 0)}
          />
          <Metric
            label="30-day months"
            value={formatDays(result.supplyDurationMonths ?? 0)}
          />
          {result.estimatedDepletionDate ? (
            <Metric
              label="Estimated depletion"
              value={result.estimatedDepletionDate}
            />
          ) : null}
        </div>
      )}

      <div className="space-y-3 rounded-xl border border-border bg-white p-3">
        <p className="text-sm font-semibold text-accent">Consumption snapshot</p>
        <Bar
          label="Daily"
          value={daily}
          max={chartMax * 1.2}
          display={`${formatSheets(daily)} sheets`}
        />
        <Bar
          label="Weekly (avg / day)"
          value={result.sheetsPerWeek / 7}
          max={chartMax * 1.2}
          display={`${formatSheets(result.sheetsPerWeek)} / wk`}
        />
        <Bar
          label="Monthly 30d (avg / day)"
          value={result.sheetsPerMonth / 30}
          max={chartMax * 1.2}
          display={`${formatSheets(result.sheetsPerMonth)} / mo`}
        />
      </div>

      {result.totalPurchaseCost != null || result.pricePerRoll != null ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {result.totalPurchaseCost != null ? (
            <Metric
              label="Purchase cost (packs)"
              value={formatCurrencyValue(
                result.totalPurchaseCost,
                result.currency
              )}
            />
          ) : null}
          {result.pricePerRoll != null ? (
            <Metric
              label="Price per roll"
              value={formatCurrencyValue(result.pricePerRoll, result.currency)}
            />
          ) : null}
          {result.pricePer100Sheets != null ? (
            <Metric
              label="Price per 100 sheets"
              value={formatCurrencyValue(
                result.pricePer100Sheets,
                result.currency
              )}
            />
          ) : null}
          {result.monthlyCost != null ? (
            <Metric
              label="Est. monthly consumption cost"
              value={formatCurrencyValue(result.monthlyCost, result.currency)}
              hint="Based on sheet use × pack price, not pack rounding"
            />
          ) : null}
        </div>
      ) : null}

      {result.compare ? (
        <div className="space-y-2 rounded-xl border border-border bg-white p-3">
          <p className="text-sm font-semibold text-accent">Product comparison</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {result.compare.map((row) => (
              <div
                key={row.label}
                className="rounded-lg border border-border px-3 py-2 text-sm"
              >
                <p className="font-medium text-accent">{row.label}</p>
                <p className="text-xs text-muted-foreground">
                  {formatSheets(row.sheetsPerPack)} sheets / pack
                </p>
                <p className="tabular-nums text-accent">
                  {formatCurrencyValue(row.pricePer100Sheets, result.currency)}{' '}
                  / 100 sheets
                </p>
                {row.packsNeeded != null && row.totalCost != null ? (
                  <p className="text-xs text-muted-foreground">
                    {row.packsNeeded} packs ·{' '}
                    {formatCurrencyValue(row.totalCost, result.currency)}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          {result.compareSavings != null ? (
            <p className="text-xs text-muted-foreground">
              Absolute cost difference:{' '}
              {formatCurrencyValue(result.compareSavings, result.currency)}
            </p>
          ) : null}
        </div>
      ) : null}

      {result.paperMassGrams != null ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <Metric
            label="Est. paper mass"
            value={`${formatSheets(result.paperMassGrams)} g`}
            hint="Illustrative"
          />
          {result.waterLiters != null ? (
            <Metric
              label="Est. water"
              value={`${formatSheets(result.waterLiters)} L`}
              hint="Your factor"
            />
          ) : null}
          {result.woodKg != null ? (
            <Metric
              label="Est. wood"
              value={`${formatSheets(result.woodKg)} kg`}
              hint="Your factor"
            />
          ) : null}
        </div>
      ) : null}

      <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        {result.recommendations.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
