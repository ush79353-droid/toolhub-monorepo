'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  convertPowerToWatts,
  convertTimeToHours,
  convertWattsToPowerUnit,
  convertHoursToTimeUnit,
} from './calculation';
import {
  APPLIANCE_PRESETS,
  ENERGY_UNIT_LABELS,
  MODE_LABELS,
  POWER_UNIT_LABELS,
  TIME_UNIT_LABELS,
  type CalcMode,
  type EnergyUnit,
  type PowerUnit,
  type SingleUsageFieldErrors,
  type SingleUsageInput,
  type SingleUsageResult,
  type TimeEntryMode,
  type TimeUnit,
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

interface SingleUsageFormProps {
  input: SingleUsageInput;
  errors: SingleUsageFieldErrors;
  result: SingleUsageResult | null;
  onChange: (next: SingleUsageInput) => void;
}

export function SingleUsageForm({
  input,
  errors,
  result: _result,
  onChange,
}: SingleUsageFormProps) {
  void _result;
  const set = (patch: Partial<SingleUsageInput>) =>
    onChange({ ...input, ...patch });

  const showPower = input.mode === 'cost' || input.mode === 'time';
  const showTime = input.mode === 'cost' || input.mode === 'power';
  const showEnergy =
    input.mode === 'power' || input.mode === 'time' || input.mode === 'rate';
  const showRate =
    input.mode === 'cost' || input.mode === 'energy-from-cost';
  const showCost =
    input.mode === 'rate' || input.mode === 'energy-from-cost';
  /** Optional rate for cost display in reverse modes */
  const showOptionalRate =
    input.mode === 'power' || input.mode === 'time';

  const switchPowerUnit = (next: PowerUnit) => {
    if (next === input.powerUnit) return;
    const raw = input.power;
    if (!raw.trim()) {
      set({ powerUnit: next });
      return;
    }
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ powerUnit: next });
      return;
    }
    const watts = convertPowerToWatts(n, input.powerUnit);
    set({
      powerUnit: next,
      power: String(Number(convertWattsToPowerUnit(watts, next).toPrecision(10))),
    });
  };

  const switchTimeUnit = (next: TimeUnit) => {
    if (next === input.durationUnit) return;
    const raw = input.duration;
    if (!raw.trim()) {
      set({ durationUnit: next });
      return;
    }
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ durationUnit: next });
      return;
    }
    const hours = convertTimeToHours(n, input.durationUnit);
    set({
      durationUnit: next,
      duration: String(
        Number(convertHoursToTimeUnit(hours, next).toPrecision(10)),
      ),
    });
  };

  const applyPreset = (name: string) => {
    if (!name) {
      set({ preset: '' });
      return;
    }
    const preset = APPLIANCE_PRESETS.find((p) => p.name === name);
    if (!preset) return;
    set({
      preset: name,
      power: preset.watts,
      powerUnit: 'W',
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="su-mode">
          Calculation mode
        </label>
        <select
          id="su-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => set({ mode: e.target.value as CalcMode })}
        >
          {(Object.keys(MODE_LABELS) as CalcMode[]).map((m) => (
            <option key={m} value={m}>
              {MODE_LABELS[m]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="su-preset">
          Appliance preset
          <InfoTooltip content="Illustrative wattages only — replace with the device label rating when known. Does not change your electricity rate." />
        </label>
        <select
          id="su-preset"
          className={selectClass}
          value={input.preset}
          onChange={(e) => applyPreset(e.target.value)}
        >
          <option value="">Custom / none</option>
          {APPLIANCE_PRESETS.map((p) => (
            <option key={p.name} value={p.name}>
              {p.name} (~{p.watts} W)
            </option>
          ))}
        </select>
      </div>

      <div>
        <CurrencySelect
          value={input.currency}
          onChange={(c: SupportedCurrency) => set({ currency: c })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      {showPower ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="su-power">
              Power consumption
            </label>
            <FieldShell error={errors.power}>
              <input
                id="su-power"
                className={inputClass}
                inputMode="decimal"
                value={input.power}
                onChange={(e) => set({ power: e.target.value, preset: '' })}
              />
            </FieldShell>
            {errors.power ? (
              <p className="mt-1 text-xs text-rose-600">{errors.power}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="su-pu">
              Unit
            </label>
            <select
              id="su-pu"
              className={selectClass}
              value={input.powerUnit}
              onChange={(e) => switchPowerUnit(e.target.value as PowerUnit)}
            >
              {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map((u) => (
                <option key={u} value={u}>
                  {POWER_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {showTime ? (
        <div className="space-y-3">
          <fieldset>
            <legend className={labelClass}>Usage time entry</legend>
            <div className="flex flex-wrap gap-3">
              {(
                [
                  ['simple', 'Single unit'],
                  ['compound', 'Hours + minutes'],
                ] as const
              ).map(([v, label]) => (
                <label
                  key={v}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="su-time-entry"
                    checked={input.timeEntry === v}
                    onChange={() => set({ timeEntry: v as TimeEntryMode })}
                    className="accent-primary"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {input.timeEntry === 'simple' ? (
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="su-dur">
                  Usage time
                </label>
                <FieldShell error={errors.duration}>
                  <input
                    id="su-dur"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.duration}
                    onChange={(e) => set({ duration: e.target.value })}
                  />
                </FieldShell>
                {errors.duration ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.duration}</p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="su-tu">
                  Unit
                </label>
                <select
                  id="su-tu"
                  className={selectClass}
                  value={input.durationUnit}
                  onChange={(e) =>
                    switchTimeUnit(e.target.value as TimeUnit)
                  }
                >
                  {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {TIME_UNIT_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="su-h">
                  Hours
                </label>
                <FieldShell error={errors.hoursPart}>
                  <input
                    id="su-h"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.hoursPart}
                    onChange={(e) => set({ hoursPart: e.target.value })}
                  />
                </FieldShell>
                {errors.hoursPart ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.hoursPart}</p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="su-m">
                  Minutes
                </label>
                <FieldShell error={errors.minutesPart}>
                  <input
                    id="su-m"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.minutesPart}
                    onChange={(e) => set({ minutesPart: e.target.value })}
                  />
                </FieldShell>
                {errors.minutesPart ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.minutesPart}
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>
      ) : null}

      {showEnergy ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="su-e">
              Energy consumed
            </label>
            <FieldShell error={errors.energy}>
              <input
                id="su-e"
                className={inputClass}
                inputMode="decimal"
                value={input.energy}
                onChange={(e) => set({ energy: e.target.value })}
              />
            </FieldShell>
            {errors.energy ? (
              <p className="mt-1 text-xs text-rose-600">{errors.energy}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="su-eu">
              Unit
            </label>
            <select
              id="su-eu"
              className={selectClass}
              value={input.energyUnit}
              onChange={(e) =>
                set({ energyUnit: e.target.value as EnergyUnit })
              }
            >
              {(Object.keys(ENERGY_UNIT_LABELS) as EnergyUnit[]).map((u) => (
                <option key={u} value={u}>
                  {ENERGY_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {showRate || showOptionalRate ? (
        <div>
          <label className={labelClass} htmlFor="su-rate">
            Energy price ({input.currency}/kWh)
            {showOptionalRate ? ' (optional)' : ''}
          </label>
          <FieldShell error={errors.rate}>
            <input
              id="su-rate"
              className={inputClass}
              inputMode="decimal"
              value={input.rate}
              onChange={(e) => set({ rate: e.target.value })}
            />
          </FieldShell>
          {errors.rate ? (
            <p className="mt-1 text-xs text-rose-600">{errors.rate}</p>
          ) : null}
        </div>
      ) : null}

      {showCost ? (
        <div>
          <label className={labelClass} htmlFor="su-cost">
            Total cost ({input.currency})
          </label>
          <FieldShell error={errors.cost}>
            <input
              id="su-cost"
              className={inputClass}
              inputMode="decimal"
              value={input.cost}
              onChange={(e) => set({ cost: e.target.value })}
            />
          </FieldShell>
          {errors.cost ? (
            <p className="mt-1 text-xs text-rose-600">{errors.cost}</p>
          ) : null}
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
