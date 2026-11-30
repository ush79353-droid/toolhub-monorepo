'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  CONSUMPTION_UNIT_LABELS,
  DURATION_UNIT_LABELS,
  SCHEDULE_LABELS,
  type ChartAxis,
  type ChartView,
  type ConsumptionUnit,
  type ContributionSchedule,
  type DurationUnit,
  type QuitSmokingFieldErrors,
  type QuitSmokingInput,
  type QuitSmokingResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: QuitSmokingInput;
  errors: QuitSmokingFieldErrors;
  result: QuitSmokingResult | null;
  onChange: (next: QuitSmokingInput) => void;
}

export function QuitSmokingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<QuitSmokingInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Financial planning tool only — not medical advice. Investment returns are
        hypothetical assumptions, not guarantees.
      </p>

      <div>
        <label className={labelClass} htmlFor="qs-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="qs-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Your current reality
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="qs-cig">
              Cigarettes smoked
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.cigarettes}>
                <input
                  id="qs-cig"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.cigarettes}
                  onChange={(e) => set({ cigarettes: e.target.value })}
                />
              </FieldShell>
              <select
                aria-label="Consumption unit"
                className={`${selectClass} w-40 shrink-0`}
                value={input.consumptionUnit}
                onChange={(e) =>
                  set({
                    consumptionUnit: e.target.value as ConsumptionUnit,
                  })
                }
              >
                {(Object.keys(CONSUMPTION_UNIT_LABELS) as ConsumptionUnit[]).map(
                  (u) => (
                    <option key={u} value={u}>
                      {CONSUMPTION_UNIT_LABELS[u]}
                    </option>
                  )
                )}
              </select>
            </div>
            {errors.cigarettes ? (
              <p className="mt-1 text-xs text-rose-600">{errors.cigarettes}</p>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="qs-pack">
                Cigarettes per pack
              </label>
              <FieldShell error={errors.packSize}>
                <input
                  id="qs-pack"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.packSize}
                  onChange={(e) => set({ packSize: e.target.value })}
                />
              </FieldShell>
              {errors.packSize ? (
                <p className="mt-1 text-xs text-rose-600">{errors.packSize}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="qs-cost">
                Cost per pack
              </label>
              <FieldShell error={errors.packCost}>
                <input
                  id="qs-cost"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.packCost}
                  onChange={(e) => set({ packCost: e.target.value })}
                />
              </FieldShell>
              {errors.packCost ? (
                <p className="mt-1 text-xs text-rose-600">{errors.packCost}</p>
              ) : null}
            </div>
          </div>

          {result ? (
            <dl className="grid gap-2 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Packs / day</dt>
                <dd className="font-semibold tabular-nums text-accent">
                  {result.breakdown.packsPerDay}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Money spent / day</dt>
                <dd className="font-semibold tabular-nums text-accent">
                  {result.breakdown.dailyCost}
                </dd>
              </div>
            </dl>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Your possible future
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Comparison period for projections — not a recommendation to keep
          smoking.
        </p>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="qs-dur">
              How long do you want to model?
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.durationValue}>
                <input
                  id="qs-dur"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.durationValue}
                  onChange={(e) => set({ durationValue: e.target.value })}
                />
              </FieldShell>
              <select
                aria-label="Duration unit"
                className={`${selectClass} w-32 shrink-0`}
                value={input.durationUnit}
                onChange={(e) =>
                  set({ durationUnit: e.target.value as DurationUnit })
                }
              >
                {(Object.keys(DURATION_UNIT_LABELS) as DurationUnit[]).map(
                  (u) => (
                    <option key={u} value={u}>
                      {DURATION_UNIT_LABELS[u]}
                    </option>
                  )
                )}
              </select>
            </div>
            {errors.durationValue ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.durationValue}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="qs-roi">
                Assumed annual return
                <InfoTooltip content="Hypothetical effective annual return — not guaranteed." />
              </label>
              <FieldShell error={errors.annualReturnPercent}>
                <input
                  id="qs-roi"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.annualReturnPercent}
                  onChange={(e) =>
                    set({ annualReturnPercent: e.target.value })
                  }
                />
                <span className="pr-3 text-xs text-muted-foreground">%</span>
              </FieldShell>
              {errors.annualReturnPercent ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.annualReturnPercent}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="qs-sched">
                Investment schedule
              </label>
              <select
                id="qs-sched"
                className={selectClass}
                value={input.contributionSchedule}
                onChange={(e) =>
                  set({
                    contributionSchedule: e.target
                      .value as ContributionSchedule,
                  })
                }
              >
                {(
                  Object.keys(SCHEDULE_LABELS) as ContributionSchedule[]
                ).map((k) => (
                  <option key={k} value={k}>
                    {SCHEDULE_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="qs-start">
                Starting balance (optional)
              </label>
              <FieldShell error={errors.startingBalance}>
                <input
                  id="qs-start"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.startingBalance}
                  onChange={(e) => set({ startingBalance: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="qs-alloc">
                % of avoided spend invested
              </label>
              <FieldShell error={errors.savingsAllocationPercent}>
                <input
                  id="qs-alloc"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.savingsAllocationPercent}
                  onChange={(e) =>
                    set({ savingsAllocationPercent: e.target.value })
                  }
                />
                <span className="pr-3 text-xs text-muted-foreground">%</span>
              </FieldShell>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="qs-chart">
                Chart view
              </label>
              <select
                id="qs-chart"
                className={selectClass}
                value={input.chartView}
                onChange={(e) =>
                  set({ chartView: e.target.value as ChartView })
                }
              >
                <option value="total">Total balance</option>
                <option value="detailed">Detailed breakdown</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="qs-axis">
                Show result in
              </label>
              <select
                id="qs-axis"
                className={selectClass}
                value={input.chartAxis}
                onChange={(e) =>
                  set({ chartAxis: e.target.value as ChartAxis })
                }
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Advanced options
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showPriceIncrease}
              onChange={(e) => set({ showPriceIncrease: e.target.checked })}
            />
            Annual cigarette price increase
          </label>
          {input.showPriceIncrease ? (
            <FieldShell error={errors.priceIncreasePercent}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.priceIncreasePercent}
                onChange={(e) =>
                  set({ priceIncreasePercent: e.target.value })
                }
                aria-label="Price increase percent"
              />
              <span className="pr-3 text-xs text-muted-foreground">%/yr</span>
            </FieldShell>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showInflation}
              onChange={(e) => set({ showInflation: e.target.checked })}
            />
            General inflation (purchasing power note)
          </label>
          {input.showInflation ? (
            <FieldShell error={errors.inflationPercent}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.inflationPercent}
                onChange={(e) => set({ inflationPercent: e.target.value })}
                aria-label="Inflation percent"
              />
              <span className="pr-3 text-xs text-muted-foreground">%/yr</span>
            </FieldShell>
          ) : null}

          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showQuitDate}
              onChange={(e) => set({ showQuitDate: e.target.checked })}
            />
            Track progress from a quit date
          </label>
          {input.showQuitDate ? (
            <div>
              <label className={labelClass} htmlFor="qs-quit">
                Quit date
              </label>
              <FieldShell error={errors.quitDate}>
                <input
                  id="qs-quit"
                  type="date"
                  className={inputClass}
                  value={input.quitDate}
                  onChange={(e) => set({ quitDate: e.target.value })}
                />
              </FieldShell>
              {errors.quitDate ? (
                <p className="mt-1 text-xs text-rose-600">{errors.quitDate}</p>
              ) : null}
              <p className="mt-1 text-xs text-muted-foreground">
                Stored only in this browser session unless you copy/share.
              </p>
            </div>
          ) : null}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          What could your savings pay for?
        </h3>
        <div className="mt-3 space-y-2">
          {input.goals.map((g, idx) => (
            <div key={g.id} className="grid gap-2 sm:grid-cols-2">
              <input
                className="h-11 rounded-lg border border-border px-3 text-sm"
                value={g.label}
                onChange={(e) => {
                  const goals = [...input.goals];
                  goals[idx] = { ...g, label: e.target.value };
                  set({ goals });
                }}
                aria-label={`Goal ${idx + 1} label`}
              />
              <FieldShell>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={g.amount}
                  onChange={(e) => {
                    const goals = [...input.goals];
                    goals[idx] = { ...g, amount: e.target.value };
                    set({ goals });
                  }}
                  aria-label={`Goal ${idx + 1} amount`}
                />
              </FieldShell>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
