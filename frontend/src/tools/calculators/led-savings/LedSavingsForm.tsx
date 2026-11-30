'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  PERIOD_UNIT_LABELS,
  REGULAR_PRESETS,
  REGULAR_TYPE_LABELS,
  type LedSavingsFieldErrors,
  type LedSavingsInput,
  type LedSavingsResult,
  type PeriodUnit,
  type RegularBulbType,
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
  input: LedSavingsInput;
  errors: LedSavingsFieldErrors;
  result: LedSavingsResult | null;
  onChange: (next: LedSavingsInput) => void;
}

export function LedSavingsForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<LedSavingsInput>) =>
    onChange({ ...input, ...patch });

  const applyRegularType = (regularType: RegularBulbType) => {
    if (regularType === 'custom') {
      set({ regularType });
      return;
    }
    const preset = REGULAR_PRESETS[regularType];
    set({
      regularType,
      regularPrice: preset.price,
      regularWatts: preset.watts,
      regularLifetimeHours: preset.lifetimeHours,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="led-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="led-currency"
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
        <h3 className="text-sm font-semibold text-accent">LED bulb</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="led-price">
              Purchase price
            </label>
            <FieldShell error={errors.ledPrice}>
              <input
                id="led-price"
                className={inputClass}
                inputMode="decimal"
                value={input.ledPrice}
                onChange={(e) => set({ ledPrice: e.target.value })}
              />
            </FieldShell>
            {errors.ledPrice ? (
              <p className="mt-1 text-xs text-rose-600">{errors.ledPrice}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="led-watts">
              Power consumption
            </label>
            <FieldShell error={errors.ledWatts}>
              <input
                id="led-watts"
                className={inputClass}
                inputMode="decimal"
                value={input.ledWatts}
                onChange={(e) => set({ ledWatts: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">W</span>
            </FieldShell>
            {errors.ledWatts ? (
              <p className="mt-1 text-xs text-rose-600">{errors.ledWatts}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="led-life">
              Lifetime
            </label>
            <FieldShell error={errors.ledLifetimeHours}>
              <input
                id="led-life"
                className={inputClass}
                inputMode="decimal"
                value={input.ledLifetimeHours}
                onChange={(e) => set({ ledLifetimeHours: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">hours</span>
            </FieldShell>
            {errors.ledLifetimeHours ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.ledLifetimeHours}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="led-lumens">
              Lumens (optional)
            </label>
            <FieldShell error={errors.ledLumens}>
              <input
                id="led-lumens"
                className={inputClass}
                inputMode="decimal"
                value={input.ledLumens}
                onChange={(e) => set({ ledLumens: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">lm</span>
            </FieldShell>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Regular bulb</h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Choosing a type loads illustrative defaults (editable — not market
          claims).
        </p>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="reg-type">
              Bulb type
            </label>
            <select
              id="reg-type"
              className={selectClass}
              value={input.regularType}
              onChange={(e) =>
                applyRegularType(e.target.value as RegularBulbType)
              }
            >
              {(Object.keys(REGULAR_TYPE_LABELS) as RegularBulbType[]).map(
                (k) => (
                  <option key={k} value={k}>
                    {REGULAR_TYPE_LABELS[k]}
                  </option>
                )
              )}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="reg-price">
              Purchase price
            </label>
            <FieldShell error={errors.regularPrice}>
              <input
                id="reg-price"
                className={inputClass}
                inputMode="decimal"
                value={input.regularPrice}
                onChange={(e) =>
                  set({ regularPrice: e.target.value, regularType: 'custom' })
                }
              />
            </FieldShell>
            {errors.regularPrice ? (
              <p className="mt-1 text-xs text-rose-600">{errors.regularPrice}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="reg-watts">
              Power consumption
            </label>
            <FieldShell error={errors.regularWatts}>
              <input
                id="reg-watts"
                className={inputClass}
                inputMode="decimal"
                value={input.regularWatts}
                onChange={(e) =>
                  set({ regularWatts: e.target.value, regularType: 'custom' })
                }
              />
              <span className="pr-3 text-xs text-muted-foreground">W</span>
            </FieldShell>
            {errors.regularWatts ? (
              <p className="mt-1 text-xs text-rose-600">{errors.regularWatts}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="reg-life">
              Lifetime
            </label>
            <FieldShell error={errors.regularLifetimeHours}>
              <input
                id="reg-life"
                className={inputClass}
                inputMode="decimal"
                value={input.regularLifetimeHours}
                onChange={(e) =>
                  set({
                    regularLifetimeHours: e.target.value,
                    regularType: 'custom',
                  })
                }
              />
              <span className="pr-3 text-xs text-muted-foreground">hours</span>
            </FieldShell>
            {errors.regularLifetimeHours ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.regularLifetimeHours}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="reg-lumens">
              Lumens (optional)
            </label>
            <FieldShell error={errors.regularLumens}>
              <input
                id="reg-lumens"
                className={inputClass}
                inputMode="decimal"
                value={input.regularLumens}
                onChange={(e) => set({ regularLumens: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">lm</span>
            </FieldShell>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Usage &amp; energy price
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showTou}
              onChange={(e) => set({ showTou: e.target.checked })}
            />
            Use peak / off-peak rates (weighted average)
          </label>
          {!input.showTou ? (
            <div>
              <label className={labelClass} htmlFor="led-rate">
                Electricity price
              </label>
              <FieldShell error={errors.electricityRate}>
                <input
                  id="led-rate"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.electricityRate}
                  onChange={(e) => set({ electricityRate: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">/kWh</span>
              </FieldShell>
              {errors.electricityRate ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.electricityRate}
                </p>
              ) : null}
            </div>
          ) : (
            <div className="grid gap-2 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Peak rate</label>
                <FieldShell error={errors.peakRate}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.peakRate}
                    onChange={(e) => set({ peakRate: e.target.value })}
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass}>Off-peak rate</label>
                <FieldShell error={errors.offPeakRate}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.offPeakRate}
                    onChange={(e) => set({ offPeakRate: e.target.value })}
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass}>Peak hours / day</label>
                <FieldShell error={errors.peakHoursPerDay}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.peakHoursPerDay}
                    onChange={(e) => set({ peakHoursPerDay: e.target.value })}
                  />
                </FieldShell>
              </div>
            </div>
          )}
          <div>
            <label className={labelClass} htmlFor="led-hours">
              Daily usage hours
            </label>
            <FieldShell error={errors.hoursPerDay}>
              <input
                id="led-hours"
                className={inputClass}
                inputMode="decimal"
                value={input.hoursPerDay}
                onChange={(e) => set({ hoursPerDay: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">h/day</span>
            </FieldShell>
            {errors.hoursPerDay ? (
              <p className="mt-1 text-xs text-rose-600">{errors.hoursPerDay}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="led-count">
              Number of bulbs
            </label>
            <div className="flex flex-wrap gap-2">
              {['1', '5', '10', '20', '50', '100'].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => set({ numberOfBulbs: n })}
                  className={`h-9 rounded-lg border px-3 text-xs font-medium ${
                    input.numberOfBulbs === n
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <FieldShell error={errors.numberOfBulbs}>
              <input
                id="led-count"
                className={inputClass}
                inputMode="numeric"
                value={input.numberOfBulbs}
                onChange={(e) => set({ numberOfBulbs: e.target.value })}
              />
            </FieldShell>
            {errors.numberOfBulbs ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.numberOfBulbs}
              </p>
            ) : null}
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="led-period">
                Calculation period
              </label>
              <FieldShell error={errors.periodValue}>
                <input
                  id="led-period"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.periodValue}
                  onChange={(e) => set({ periodValue: e.target.value })}
                />
              </FieldShell>
              {errors.periodValue ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.periodValue}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="led-period-unit">
                Period unit
              </label>
              <select
                id="led-period-unit"
                className={selectClass}
                value={input.periodUnit}
                onChange={(e) =>
                  set({ periodUnit: e.target.value as PeriodUnit })
                }
              >
                {(Object.keys(PERIOD_UNIT_LABELS) as PeriodUnit[]).map((k) => (
                  <option key={k} value={k}>
                    {PERIOD_UNIT_LABELS[k]}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-muted-foreground">
                Months use 365.2425/12 days; years use 365 days.
              </p>
            </div>
          </div>
        </div>
      </section>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Optional CO₂e estimate
        </summary>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showEmissions}
              onChange={(e) => set({ showEmissions: e.target.checked })}
            />
            Estimate avoided emissions
          </label>
          {input.showEmissions ? (
            <div>
              <label className={labelClass} htmlFor="led-ef">
                Emissions factor
              </label>
              <FieldShell error={errors.emissionsFactor}>
                <input
                  id="led-ef"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.emissionsFactor}
                  onChange={(e) => set({ emissionsFactor: e.target.value })}
                />
                <span className="whitespace-nowrap pr-3 text-xs text-muted-foreground">
                  kg CO₂e/kWh
                </span>
              </FieldShell>
              <p className="mt-1 text-xs text-muted-foreground">
                Enter a local grid factor — results only apply with the factor
                you provide.
              </p>
            </div>
          ) : null}
        </div>
      </details>
    </div>
  );
}
