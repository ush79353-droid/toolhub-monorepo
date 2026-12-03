'use client';

import { formatCurrencyValue } from '@/tools/shared/currency';
import { formatDays, formatSheets } from './calculation';
import type { ToiletPaperTariffResult } from './types';

interface Props {
  result: ToiletPaperTariffResult | null;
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

export function ToiletPaperTariffResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter household and tariff scenario inputs to see estimates.
      </div>
    );
  }

  const before = result.totalCostBeforeTariff ?? 0;
  const after = result.totalCostAfterTariff ?? 0;
  const chartMax = Math.max(before, after, 1);

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Daily household use
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {formatSheets(result.dailyConsumption)} sheets
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {formatSheets(result.sheetsPerPersonPerDay)} / person / day · 30-day
          month {formatSheets(result.monthlyConsumption)} · year{' '}
          {formatSheets(result.yearlyConsumption)}
        </p>
      </div>

      {result.mode === 'rolls-needed' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Rolls required"
            value={String(result.rollsRequired ?? 0)}
          />
          <Metric
            label="Packs required"
            value={String(result.packsRequired ?? 0)}
          />
          <Metric
            label="Sheets required"
            value={formatSheets(result.requiredSheets ?? 0)}
          />
          <Metric
            label="Leftover sheets"
            value={formatSheets(result.leftoverSheets ?? 0)}
          />
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <Metric
            label="Available sheets"
            value={formatSheets(result.availableSheets ?? 0)}
          />
          <Metric
            label="Days remaining"
            value={formatDays(result.supplyDurationDays ?? 0)}
          />
          <Metric
            label="Weeks remaining"
            value={formatDays(result.supplyDurationWeeks ?? 0)}
          />
          {result.estimatedDepletionDate ? (
            <Metric
              label="Estimated depletion"
              value={result.estimatedDepletionDate}
            />
          ) : null}
        </div>
      )}

      {result.baselinePricePerPack != null ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric
              label="Cost before tariff impact"
              value={formatCurrencyValue(
                result.totalCostBeforeTariff ?? 0,
                result.currency
              )}
            />
            <Metric
              label="Modeled cost after"
              value={formatCurrencyValue(
                result.totalCostAfterTariff ?? 0,
                result.currency
              )}
            />
            <Metric
              label="Additional household cost"
              value={formatCurrencyValue(
                result.additionalHouseholdCost ?? 0,
                result.currency
              )}
            />
            <Metric
              label="Modeled pack price"
              value={formatCurrencyValue(
                result.adjustedPricePerPack ?? 0,
                result.currency
              )}
              hint={`Duty ${formatCurrencyValue(result.tariffAmountPerPack ?? 0, result.currency)} · pass-through ${result.tariffPassThroughPercent ?? 0}%`}
            />
            <Metric
              label="Customs value / pack"
              value={formatCurrencyValue(
                result.customsValuePerPack ?? 0,
                result.currency
              )}
            />
            <Metric
              label="Tariff rate"
              value={`${result.tariffRatePercent ?? 0}%`}
            />
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-white p-3">
            <p className="text-sm font-semibold text-accent">
              Before vs after (purchase total)
            </p>
            <Bar
              label="Before"
              value={before}
              max={chartMax * 1.15}
              display={formatCurrencyValue(before, result.currency)}
            />
            <Bar
              label="After (modeled)"
              value={after}
              max={chartMax * 1.15}
              display={formatCurrencyValue(after, result.currency)}
            />
          </div>

          {result.monthlyCostDifference != null ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Metric
                label="Monthly consumption Δ"
                value={formatCurrencyValue(
                  result.monthlyCostDifference,
                  result.currency
                )}
                hint="Sheet-based, not pack rounding"
              />
              <Metric
                label="Annual consumption Δ"
                value={formatCurrencyValue(
                  result.yearlyCostDifference ?? 0,
                  result.currency
                )}
              />
            </div>
          ) : null}
        </>
      ) : null}

      {result.usCanadaRows ? (
        <div className="space-y-2 rounded-xl border border-border bg-white p-3">
          <p className="text-sm font-semibold text-accent">US vs Canada</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {result.usCanadaRows.map((row) => (
              <div
                key={row.label}
                className="rounded-lg border border-border px-3 py-2 text-sm"
              >
                <p className="font-medium text-accent">{row.label}</p>
                <p className="tabular-nums">
                  {formatCurrencyValue(row.pricePer100Sheets, result.currency)}{' '}
                  / 100 sheets
                </p>
                <p className="text-xs text-muted-foreground">
                  {row.packsNeeded} packs ·{' '}
                  {formatCurrencyValue(row.totalCost, result.currency)}
                </p>
                <p className="text-xs text-muted-foreground">{row.currencyNote}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {result.domesticImportedRows ? (
        <div className="space-y-2 rounded-xl border border-border bg-white p-3">
          <p className="text-sm font-semibold text-accent">
            Domestic vs imported
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {result.domesticImportedRows.map((row) => (
              <div
                key={row.label}
                className="rounded-lg border border-border px-3 py-2 text-sm"
              >
                <p className="font-medium text-accent">{row.label}</p>
                <p className="tabular-nums">
                  {formatCurrencyValue(row.totalCost, result.currency)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatCurrencyValue(row.pricePer100Sheets, result.currency)}{' '}
                  / 100 sheets
                </p>
              </div>
            ))}
          </div>
          {result.estimatedSavings != null && result.savingsLabel ? (
            <p className="text-xs text-muted-foreground">
              Choosing domestic vs modeled import:{' '}
              {result.savingsLabel === 'savings' ? 'savings' : 'extra expense'}{' '}
              of{' '}
              {formatCurrencyValue(result.estimatedSavings, result.currency)}.
            </p>
          ) : null}
        </div>
      ) : null}

      {result.scenarioRows ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-white p-3">
          <p className="mb-2 text-sm font-semibold text-accent">
            Hypothetical tariff rates
          </p>
          <table className="w-full min-w-[28rem] text-left text-xs">
            <thead>
              <tr className="text-muted-foreground">
                <th className="py-1 pr-2 font-medium">Scenario</th>
                <th className="py-1 pr-2 font-medium">Duty</th>
                <th className="py-1 pr-2 font-medium">Modeled pack</th>
                <th className="py-1 font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {result.scenarioRows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="py-1.5 pr-2 text-accent">{row.label}</td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {formatCurrencyValue(row.dutyPerPack, result.currency)}
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {formatCurrencyValue(
                      row.adjustedPricePerPack,
                      result.currency
                    )}
                  </td>
                  <td className="py-1.5 tabular-nums">
                    {formatCurrencyValue(row.totalCost, result.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {result.passThroughRows ? (
        <div className="overflow-x-auto rounded-xl border border-border bg-white p-3">
          <p className="mb-2 text-sm font-semibold text-accent">
            Pass-through scenarios
          </p>
          <table className="w-full min-w-[28rem] text-left text-xs">
            <thead>
              <tr className="text-muted-foreground">
                <th className="py-1 pr-2 font-medium">Scenario</th>
                <th className="py-1 pr-2 font-medium">Consumer Δ</th>
                <th className="py-1 font-medium">Modeled pack</th>
              </tr>
            </thead>
            <tbody>
              {result.passThroughRows.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="py-1.5 pr-2 text-accent">{row.label}</td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {formatCurrencyValue(
                      row.consumerIncreasePerPack,
                      result.currency
                    )}
                  </td>
                  <td className="py-1.5 tabular-nums">
                    {formatCurrencyValue(
                      row.adjustedPricePerPack,
                      result.currency
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
