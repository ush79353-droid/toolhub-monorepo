'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  AGE_GROUPS,
  EXAMPLE_PRESETS,
  MONEY_CURRENCIES,
  PRESET_PLATFORMS,
  newPlatformId,
  type CalculatorMode,
  type DailyUnit,
  type PeriodKind,
  type SocialMediaBanImpactFieldErrors,
  type SocialMediaBanImpactInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: SocialMediaBanImpactInput;
  errors: SocialMediaBanImpactFieldErrors;
  onChange: (next: SocialMediaBanImpactInput) => void;
}

export function SocialMediaBanImpactForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SocialMediaBanImpactInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimates illustrative screen-time impact only. Reduced social media does
        not automatically create income or economic growth. No child identity is
        collected.
      </p>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PRESETS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
              onClick={() =>
                set({
                  mode: ex.mode,
                  usePlatformBreakdown: false,
                  dailyUsage: ex.dailyUsage,
                  daysUsedPerWeek: ex.daysUsedPerWeek,
                  reductionPercent: ex.reductionPercent,
                  dailyUnit: 'hours',
                  periodKind: 'year',
                  showValuation: false,
                })
              }
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div role="tablist" aria-label="Mode" className="grid grid-cols-2 gap-2">
        {(
          [
            ['personal', 'Personal usage'],
            ['group', 'Group estimate'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.mode === value}
            className={`h-11 rounded-lg border text-sm font-medium ${
              input.mode === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/20'
            }`}
            onClick={() => set({ mode: value as CalculatorMode })}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={input.usePlatformBreakdown}
            onChange={(e) => set({ usePlatformBreakdown: e.target.checked })}
          />
          Enter usage per platform
        </label>
        <p className={hintClass}>
          Simultaneous apps can inflate totals—avoid double-counting the same
          session across platforms.
        </p>

        {input.usePlatformBreakdown ? (
          <div className="mt-3 space-y-3">
            {input.platforms.map((row, i) => (
              <div
                key={row.id}
                className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
              >
                <div>
                  <label className={labelClass} htmlFor={`sm-name-${row.id}`}>
                    Platform
                  </label>
                  <input
                    id={`sm-name-${row.id}`}
                    list="sm-platform-presets"
                    className={`${inputClass} ${errors[`platformName${i}`] ? 'border-rose-400' : ''}`}
                    value={row.name}
                    onChange={(e) => {
                      const platforms = input.platforms.map((p) =>
                        p.id === row.id ? { ...p, name: e.target.value } : p
                      );
                      set({ platforms });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`sm-val-${row.id}`}>
                    Daily ({input.dailyUnit})
                  </label>
                  <input
                    id={`sm-val-${row.id}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    className={`${inputClass} ${errors[`platformValue${i}`] ? 'border-rose-400' : ''}`}
                    value={row.dailyValue}
                    onChange={(e) => {
                      const platforms = input.platforms.map((p) =>
                        p.id === row.id
                          ? { ...p, dailyValue: e.target.value }
                          : p
                      );
                      set({ platforms });
                    }}
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    className="h-11 rounded-lg border border-border px-3 text-xs text-accent"
                    onClick={() =>
                      set({
                        platforms: input.platforms.filter((p) => p.id !== row.id),
                      })
                    }
                    disabled={input.platforms.length <= 1}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <datalist id="sm-platform-presets">
              {PRESET_PLATFORMS.map((p) => (
                <option key={p} value={p} />
              ))}
            </datalist>
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-3 py-2 text-xs text-accent"
              onClick={() =>
                set({
                  platforms: [
                    ...input.platforms,
                    {
                      id: newPlatformId(),
                      name: 'Other',
                      dailyValue: '',
                    },
                  ],
                })
              }
            >
              Add platform
            </button>
            {errors.platforms ? (
              <p className="text-xs text-rose-600" role="alert">
                {errors.platforms}
              </p>
            ) : null}
          </div>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="sm-daily">
                Daily social media usage
              </label>
              <input
                id="sm-daily"
                type="number"
                inputMode="decimal"
                min={0}
                className={`${inputClass} ${errors.dailyUsage ? 'border-rose-400' : ''}`}
                value={input.dailyUsage}
                onChange={(e) => set({ dailyUsage: e.target.value })}
              />
              {errors.dailyUsage ? (
                <p className="mt-1 text-xs text-rose-600" role="alert">
                  {errors.dailyUsage}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="sm-unit">
                Unit
              </label>
              <select
                id="sm-unit"
                className={inputClass}
                value={input.dailyUnit}
                onChange={(e) =>
                  set({ dailyUnit: e.target.value as DailyUnit })
                }
              >
                <option value="hours">Hours / day</option>
                <option value="minutes">Minutes / day</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="sm-days">
            Days used per week (0–7)
          </label>
          <input
            id="sm-days"
            type="number"
            inputMode="decimal"
            min={0}
            max={7}
            className={`${inputClass} ${errors.daysUsedPerWeek ? 'border-rose-400' : ''}`}
            value={input.daysUsedPerWeek}
            onChange={(e) => set({ daysUsedPerWeek: e.target.value })}
          />
          {errors.daysUsedPerWeek ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.daysUsedPerWeek}
            </p>
          ) : null}
        </div>
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="sm-red">
            Reducible usage (%)
          </label>
          <input
            id="sm-red"
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            className={`${inputClass} ${errors.reductionPercent ? 'border-rose-400' : ''}`}
            value={input.reductionPercent}
            onChange={(e) => set({ reductionPercent: e.target.value })}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[10, 25, 50, 75, 100].map((n) => (
              <button
                key={n}
                type="button"
                className="rounded border border-border px-2 py-1 text-[11px] text-accent"
                onClick={() => set({ reductionPercent: String(n) })}
              >
                {n}%
              </button>
            ))}
          </div>
          {errors.reductionPercent ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.reductionPercent}
            </p>
          ) : null}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sm-period">
          Evaluation period
        </label>
        <select
          id="sm-period"
          className={inputClass}
          value={input.periodKind}
          onChange={(e) =>
            set({ periodKind: e.target.value as PeriodKind })
          }
        >
          <option value="week">One week</option>
          <option value="month">One month (annual ÷ 12)</option>
          <option value="year">One year (365-day reference)</option>
          <option value="custom">Custom days</option>
        </select>
        {input.periodKind === 'custom' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="sm-custom">
              Custom number of days
            </label>
            <input
              id="sm-custom"
              type="number"
              className={`${inputClass} ${errors.customDays ? 'border-rose-400' : ''}`}
              value={input.customDays}
              onChange={(e) => set({ customDays: e.target.value })}
            />
          </div>
        ) : null}
      </div>

      {input.mode === 'group' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="sm-group">
            Number of people
          </label>
          <input
            id="sm-group"
            type="number"
            min={1}
            className={`${inputClass} ${errors.groupSize ? 'border-rose-400' : ''}`}
            value={input.groupSize}
            onChange={(e) => set({ groupSize: e.target.value })}
          />
          <p className={hintClass}>
            Group totals multiply average personal recoverable hours—they are
            not claimed economic output.
          </p>
        </div>
      ) : null}

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Workday conversion & optional time value (No FX)
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="sm-work">
              Working hours per day (for workday equivalents)
            </label>
            <input
              id="sm-work"
              type="number"
              className={`${inputClass} ${errors.workingHoursPerDay ? 'border-rose-400' : ''}`}
              value={input.workingHoursPerDay}
              onChange={(e) => set({ workingHoursPerDay: e.target.value })}
            />
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={input.showValuation}
              onChange={(e) => set({ showValuation: e.target.checked })}
            />
            Estimate hypothetical value of reallocated time
          </label>
          {input.showValuation ? (
            <>
              <p className={hintClass}>
                Age is optional context only—not used to invent wages. Enter your
                own hourly value.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="sm-age">
                    Age (optional)
                  </label>
                  <input
                    id="sm-age"
                    type="number"
                    className={`${inputClass} ${errors.age ? 'border-rose-400' : ''}`}
                    value={input.age}
                    onChange={(e) => set({ age: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="sm-ageg">
                    Age group (optional)
                  </label>
                  <select
                    id="sm-ageg"
                    className={inputClass}
                    value={input.ageGroup}
                    onChange={(e) => set({ ageGroup: e.target.value })}
                  >
                    <option value="">—</option>
                    {AGE_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <p className={labelClass}>Currency</p>
                <CurrencySelect
                  value={input.currency}
                  onChange={(c: SupportedCurrency) => set({ currency: c })}
                  allowedCodes={[...MONEY_CURRENCIES]}
                />
                <p className={hintClass}>
                  Denomination only — not exchange-rate conversion.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="sm-hourly">
                    Hourly value of time
                  </label>
                  <input
                    id="sm-hourly"
                    type="number"
                    min={0}
                    className={`${inputClass} ${errors.hourlyValue ? 'border-rose-400' : ''}`}
                    value={input.hourlyValue}
                    onChange={(e) => set({ hourlyValue: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="sm-realloc">
                    Reallocation % of recovered time
                  </label>
                  <input
                    id="sm-realloc"
                    type="number"
                    min={0}
                    max={100}
                    className={`${inputClass} ${errors.reallocationPercent ? 'border-rose-400' : ''}`}
                    value={input.reallocationPercent}
                    onChange={(e) =>
                      set({ reallocationPercent: e.target.value })
                    }
                  />
                </div>
              </div>
            </>
          ) : null}
        </div>
      </details>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
