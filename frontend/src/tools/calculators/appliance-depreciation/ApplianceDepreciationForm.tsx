'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { ApplianceDepreciationDiagram } from './ApplianceDepreciationDiagram';
import { APPLIANCE_DEFAULTS, getApplianceDefault } from './chart-data';
import {
  APPLIANCE_LABELS,
  APPLIANCE_TYPES,
  CONDITION_LABELS,
  METHOD_LABELS,
  type AgeUnit,
  type ApplianceCondition,
  type ApplianceDepreciationFieldErrors,
  type ApplianceDepreciationInput,
  type ApplianceDepreciationResult,
  type ApplianceType,
  type DepreciationMethod,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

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

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface ApplianceDepreciationFormProps {
  input: ApplianceDepreciationInput;
  errors: ApplianceDepreciationFieldErrors;
  result: ApplianceDepreciationResult | null;
  onChange: (next: ApplianceDepreciationInput) => void;
  sectionOpen: { advanced: boolean; chart: boolean; schedule: boolean };
  onSectionToggle: (key: 'advanced' | 'chart' | 'schedule') => void;
}

export function ApplianceDepreciationForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: ApplianceDepreciationFormProps) {
  const set = (patch: Partial<ApplianceDepreciationInput>) =>
    onChange({ ...input, ...patch });

  const selectAppliance = (type: ApplianceType) => {
    const d = getApplianceDefault(type);
    set({
      applianceType: type,
      annualRatePercent: String(d.annualRatePercent),
      usefulLifeYears: String(d.usefulLifeYears),
    });
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimates use illustrative rates — not official insurance, tax, or resale
        determinations. Currency changes the symbol only (no live FX).
      </p>

      <div className="grid gap-4 sm:grid-cols-[1fr_min(100%,240px)]">
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="ad-type">
              Appliance type
            </label>
            <select
              id="ad-type"
              className={selectClass}
              value={input.applianceType}
              onChange={(e) =>
                selectAppliance(e.target.value as ApplianceType)
              }
            >
              {APPLIANCE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {APPLIANCE_LABELS[t]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="ad-rate">
              Annual depreciation rate (%)
              <InfoTooltip text="Illustrative default from the appliance table — override freely." />
            </label>
            <FieldShell error={errors.annualRatePercent}>
              <input
                id="ad-rate"
                className={inputClass}
                inputMode="decimal"
                value={input.annualRatePercent}
                onChange={(e) => set({ annualRatePercent: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">%</span>
            </FieldShell>
            {errors.annualRatePercent ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.annualRatePercent}
              </p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="ad-age">
              Age of appliance
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.age}>
                <input
                  id="ad-age"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.age}
                  onChange={(e) => set({ age: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} max-w-[110px]`}
                value={input.ageUnit}
                onChange={(e) =>
                  set({ ageUnit: e.target.value as AgeUnit })
                }
                aria-label="Age unit"
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
            {errors.age ? (
              <p className="mt-1 text-xs text-rose-600">{errors.age}</p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="ad-cost">
              Replacement cost when new
            </label>
            <FieldShell error={errors.replacementCost}>
              <input
                id="ad-cost"
                className={inputClass}
                inputMode="decimal"
                value={input.replacementCost}
                onChange={(e) => set({ replacementCost: e.target.value })}
              />
            </FieldShell>
            {errors.replacementCost ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.replacementCost}
              </p>
            ) : null}
            <div className="mt-2 max-w-[200px]">
              <CurrencySelect
                id="ad-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
                aria-label="Display currency"
              />
            </div>
          </div>

          <fieldset>
            <legend className={labelClass}>Depreciation method</legend>
            <div className="flex flex-col gap-2">
              {(
                ['declining-balance', 'straight-line'] as DepreciationMethod[]
              ).map((m) => (
                <label
                  key={m}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.method === m
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="ad-method"
                    checked={input.method === m}
                    onChange={() => set({ method: m })}
                    className="accent-primary"
                  />
                  {METHOD_LABELS[m]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <ApplianceDepreciationDiagram result={result} />
      </div>

      <Section
        title="Advanced depreciation settings"
        open={sectionOpen.advanced}
        onToggle={() => onSectionToggle('advanced')}
      >
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="accent-primary"
            checked={input.showAdvanced}
            onChange={(e) => set({ showAdvanced: e.target.checked })}
          />
          Show optional purchase price, life, residual, condition
        </label>
        {input.showAdvanced || input.method === 'straight-line' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ad-life">
                Useful life (years)
              </label>
              <FieldShell error={errors.usefulLifeYears}>
                <input
                  id="ad-life"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.usefulLifeYears}
                  onChange={(e) => set({ usefulLifeYears: e.target.value })}
                />
              </FieldShell>
              {errors.usefulLifeYears ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.usefulLifeYears}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="ad-res">
                Residual / salvage value
              </label>
              <FieldShell error={errors.residualValue}>
                <input
                  id="ad-res"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.residualValue}
                  onChange={(e) => set({ residualValue: e.target.value })}
                />
              </FieldShell>
              {errors.residualValue ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.residualValue}
                </p>
              ) : null}
            </div>
            {input.showAdvanced ? (
              <>
                <div>
                  <label className={labelClass} htmlFor="ad-orig">
                    Original purchase price (optional)
                  </label>
                  <FieldShell error={errors.originalPurchasePrice}>
                    <input
                      id="ad-orig"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.originalPurchasePrice}
                      onChange={(e) =>
                        set({ originalPurchasePrice: e.target.value })
                      }
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass} htmlFor="ad-cond">
                    Condition (qualitative)
                  </label>
                  <select
                    id="ad-cond"
                    className={selectClass}
                    value={input.condition}
                    onChange={(e) =>
                      set({
                        condition: e.target.value as ApplianceCondition,
                      })
                    }
                  >
                    {(
                      Object.keys(CONDITION_LABELS) as ApplianceCondition[]
                    ).map((c) => (
                      <option key={c} value={c}>
                        {CONDITION_LABELS[c]}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Displayed in notes only — no silent price multiplier.
                  </p>
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </Section>

      <Section
        title="Illustrative depreciation rate table"
        open={sectionOpen.chart}
        onToggle={() => onSectionToggle('chart')}
      >
        <p className="text-xs text-muted-foreground">
          Defaults for this calculator — not verified universal rates. A 10%
          declining rate does not mean value reaches zero after 10 years.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[360px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-1.5 pr-2">Appliance</th>
                <th className="py-1.5 pr-2">Rate</th>
                <th className="py-1.5">Useful life</th>
              </tr>
            </thead>
            <tbody>
              {APPLIANCE_DEFAULTS.map((row) => (
                <tr
                  key={row.type}
                  className={`border-b border-border/50 ${
                    input.applianceType === row.type
                      ? 'bg-primary/10 font-semibold'
                      : ''
                  }`}
                >
                  <td className="py-1 pr-2">{APPLIANCE_LABELS[row.type]}</td>
                  <td className="py-1 pr-2 tabular-nums">
                    {row.annualRatePercent}%
                  </td>
                  <td className="py-1 tabular-nums">
                    {row.usefulLifeYears} yr
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {result && sectionOpen.schedule ? (
        <div className="overflow-x-auto rounded-xl border border-border p-3">
          <p className="mb-2 text-[13px] font-semibold text-accent">
            Annual depreciation schedule
          </p>
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-1 pr-2">Year</th>
                <th className="py-1 pr-2">Opening</th>
                <th className="py-1 pr-2">Depreciation</th>
                <th className="py-1 pr-2">Closing</th>
                <th className="py-1">Accumulated</th>
              </tr>
            </thead>
            <tbody>
              {result.schedule.slice(0, 15).map((row) => (
                <tr key={row.year} className="border-b border-border/50">
                  <td className="py-1 pr-2 tabular-nums">{row.year}</td>
                  <td className="py-1 pr-2 tabular-nums">
                    {row.openingValue.toFixed(2)}
                  </td>
                  <td className="py-1 pr-2 tabular-nums">
                    {row.depreciation.toFixed(2)}
                  </td>
                  <td className="py-1 pr-2 tabular-nums">
                    {row.closingValue.toFixed(2)}
                  </td>
                  <td className="py-1 tabular-nums">
                    {row.accumulatedDepreciation.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <button
        type="button"
        className="text-xs font-medium text-primary underline-offset-2 hover:underline"
        onClick={() => onSectionToggle('schedule')}
      >
        {sectionOpen.schedule ? 'Hide' : 'Show'} depreciation schedule
      </button>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
