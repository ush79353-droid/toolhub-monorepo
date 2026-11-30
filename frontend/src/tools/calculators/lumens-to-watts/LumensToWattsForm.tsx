'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  BULB_EFFICACY_PRESETS,
  BULB_TYPE_LABELS,
  EFFICACY_RANGE_ROWS,
  MODE_LABELS,
  type BulbType,
  type CalculationMode,
  type FluxUnit,
  type LumensWattsFieldErrors,
  type LumensWattsInput,
  type LumensWattsResult,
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
  input: LumensWattsInput;
  errors: LumensWattsFieldErrors;
  result: LumensWattsResult | null;
  onChange: (next: LumensWattsInput) => void;
}

export function LumensToWattsForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<LumensWattsInput>) =>
    onChange({ ...input, ...patch });

  const applyBulbType = (bulbType: BulbType) => {
    if (bulbType === 'custom') {
      set({ bulbType });
      return;
    }
    set({
      bulbType,
      efficacy: String(BULB_EFFICACY_PRESETS[bulbType]),
    });
  };

  const showFlux =
    input.mode === 'lumens-to-watts' || input.mode === 'calculate-efficacy';
  const showWatts =
    input.mode === 'watts-to-lumens' || input.mode === 'calculate-efficacy';
  const showEfficacy = input.mode !== 'calculate-efficacy';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {(Object.keys(MODE_LABELS) as CalculationMode[]).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => set({ mode })}
            className={`h-11 rounded-lg border px-2 text-xs font-semibold sm:text-sm ${
              input.mode === mode
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/30'
            }`}
          >
            {MODE_LABELS[mode]}
          </button>
        ))}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Bulb efficiency for producing visible light
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="l2w-bulb-type">
              Bulb type
            </label>
            <select
              id="l2w-bulb-type"
              className={selectClass}
              value={input.bulbType}
              onChange={(e) => applyBulbType(e.target.value as BulbType)}
            >
              {(Object.keys(BULB_TYPE_LABELS) as BulbType[]).map((key) => (
                <option key={key} value={key}>
                  {BULB_TYPE_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
          {showEfficacy ? (
            <div>
              <label className={labelClass} htmlFor="l2w-efficacy">
                Luminous efficacy
                <InfoTooltip content="Editable planning value in lm/W. Not a fixed product rating." />
              </label>
              <FieldShell error={errors.efficacy}>
                <input
                  id="l2w-efficacy"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.efficacy}
                  onChange={(e) => set({ efficacy: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">lm/W</span>
              </FieldShell>
              {errors.efficacy ? (
                <p className="mt-1 text-xs text-rose-600">{errors.efficacy}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {showFlux ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Bulb brightness
          </h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="l2w-flux">
                Luminous flux
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.lumens}>
                  <input
                    id="l2w-flux"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.lumens}
                    onChange={(e) => set({ lumens: e.target.value })}
                  />
                </FieldShell>
                <select
                  aria-label="Flux unit"
                  className={`${selectClass} w-28 shrink-0`}
                  value={input.fluxUnit}
                  onChange={(e) =>
                    set({ fluxUnit: e.target.value as FluxUnit })
                  }
                >
                  <option value="lm">lm</option>
                  <option value="klm">klm</option>
                </select>
              </div>
              {errors.lumens ? (
                <p className="mt-1 text-xs text-rose-600">{errors.lumens}</p>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {showWatts ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Power requirements
          </h3>
          <div className="mt-3">
            <label className={labelClass} htmlFor="l2w-watts">
              Electrical power
            </label>
            <FieldShell error={errors.watts}>
              <input
                id="l2w-watts"
                className={inputClass}
                inputMode="decimal"
                value={input.watts}
                onChange={(e) => set({ watts: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">W</span>
            </FieldShell>
            {errors.watts ? (
              <p className="mt-1 text-xs text-rose-600">{errors.watts}</p>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showComparison}
            onChange={(e) => set({ showComparison: e.target.checked })}
          />
          Equal-brightness bulb comparison
        </label>
        {input.showComparison ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="l2w-cmp-lm">
              Target brightness
            </label>
            <FieldShell error={errors.comparisonBrightness}>
              <input
                id="l2w-cmp-lm"
                className={inputClass}
                inputMode="decimal"
                value={input.comparisonBrightness}
                onChange={(e) =>
                  set({ comparisonBrightness: e.target.value })
                }
              />
              <span className="pr-3 text-xs text-muted-foreground">lm</span>
            </FieldShell>
            {errors.comparisonBrightness ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.comparisonBrightness}
              </p>
            ) : null}
            <p className="mt-2 text-xs text-muted-foreground">
              Illustrative estimates using editable example efficacies.
            </p>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showEnergy}
            onChange={(e) => set({ showEnergy: e.target.checked })}
          />
          Electricity usage &amp; cost
        </label>
        {input.showEnergy ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="l2w-currency">
                Currency
                <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
              </label>
              <CurrencySelect
                id="l2w-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="l2w-count">
                Number of bulbs
              </label>
              <FieldShell error={errors.bulbCount}>
                <input
                  id="l2w-count"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.bulbCount}
                  onChange={(e) => set({ bulbCount: e.target.value })}
                />
              </FieldShell>
              {errors.bulbCount ? (
                <p className="mt-1 text-xs text-rose-600">{errors.bulbCount}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="l2w-hours">
                Daily usage
              </label>
              <FieldShell error={errors.dailyUsageHours}>
                <input
                  id="l2w-hours"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.dailyUsageHours}
                  onChange={(e) => set({ dailyUsageHours: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">h/day</span>
              </FieldShell>
              {errors.dailyUsageHours ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.dailyUsageHours}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="l2w-days">
                Days in period
              </label>
              <FieldShell error={errors.days}>
                <input
                  id="l2w-days"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.days}
                  onChange={(e) => set({ days: e.target.value })}
                />
              </FieldShell>
              {errors.days ? (
                <p className="mt-1 text-xs text-rose-600">{errors.days}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="l2w-rate">
                Electricity rate
              </label>
              <FieldShell error={errors.electricityRate}>
                <input
                  id="l2w-rate"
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
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showSavings}
            onChange={(e) => set({ showSavings: e.target.checked })}
          />
          LED vs baseline savings
        </label>
        {input.showSavings ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="l2w-sav-lm">
                Required brightness
              </label>
              <FieldShell error={errors.savingsBrightness}>
                <input
                  id="l2w-sav-lm"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.savingsBrightness}
                  onChange={(e) =>
                    set({ savingsBrightness: e.target.value })
                  }
                />
                <span className="pr-3 text-xs text-muted-foreground">lm</span>
              </FieldShell>
              {errors.savingsBrightness ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.savingsBrightness}
                </p>
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="l2w-old-eff">
                  Baseline efficacy
                </label>
                <FieldShell error={errors.savingsOldEfficacy}>
                  <input
                    id="l2w-old-eff"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.savingsOldEfficacy}
                    onChange={(e) =>
                      set({ savingsOldEfficacy: e.target.value })
                    }
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    lm/W
                  </span>
                </FieldShell>
                {errors.savingsOldEfficacy ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.savingsOldEfficacy}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="l2w-new-eff">
                  Efficient efficacy
                </label>
                <FieldShell error={errors.savingsNewEfficacy}>
                  <input
                    id="l2w-new-eff"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.savingsNewEfficacy}
                    onChange={(e) =>
                      set({ savingsNewEfficacy: e.target.value })
                    }
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    lm/W
                  </span>
                </FieldShell>
                {errors.savingsNewEfficacy ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.savingsNewEfficacy}
                  </p>
                ) : null}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="l2w-sav-count">
                  Bulbs
                </label>
                <FieldShell error={errors.savingsBulbCount}>
                  <input
                    id="l2w-sav-count"
                    className={inputClass}
                    inputMode="numeric"
                    value={input.savingsBulbCount}
                    onChange={(e) =>
                      set({ savingsBulbCount: e.target.value })
                    }
                  />
                </FieldShell>
                {errors.savingsBulbCount ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.savingsBulbCount}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="l2w-sav-hours">
                  Hours/day
                </label>
                <FieldShell error={errors.savingsHours}>
                  <input
                    id="l2w-sav-hours"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.savingsHours}
                    onChange={(e) => set({ savingsHours: e.target.value })}
                  />
                </FieldShell>
                {errors.savingsHours ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.savingsHours}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="l2w-sav-rate">
                  Rate /kWh
                </label>
                <FieldShell error={errors.savingsRate}>
                  <input
                    id="l2w-sav-rate"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.savingsRate}
                    onChange={(e) => set({ savingsRate: e.target.value })}
                  />
                </FieldShell>
                {errors.savingsRate ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.savingsRate}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Typical efficacy ranges
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Illustrative planning bands. Fixture optics can differ from bare-bulb
          efficacy.
        </p>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[16rem] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-1.5 pr-2 font-medium">Technology</th>
                <th className="py-1.5 font-medium">Example range</th>
              </tr>
            </thead>
            <tbody>
              {EFFICACY_RANGE_ROWS.map((row) => (
                <tr key={row.label} className="border-b border-border/60">
                  <td className="py-1.5 pr-2 text-accent">{row.label}</td>
                  <td className="py-1.5 tabular-nums text-accent">
                    {row.range}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
