'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertPower, convertTime } from './calculation';
import {
  APPLIANCE_PRESETS,
  ENERGY_UNIT_LABELS,
  MAX_APPLIANCES,
  MAX_TIERS,
  MODE_LABELS,
  POWER_UNIT_LABELS,
  TARIFF_LABELS,
  TIME_UNIT_LABELS,
  createAppliance,
  createTier,
  type CalcMode,
  type ElectricityCostFieldErrors,
  type ElectricityCostInput,
  type ElectricityCostResult,
  type EnergyUnit,
  type PowerUnit,
  type TariffType,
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

interface ElectricityCostFormProps {
  input: ElectricityCostInput;
  errors: ElectricityCostFieldErrors;
  result: ElectricityCostResult | null;
  onChange: (next: ElectricityCostInput) => void;
}

export function ElectricityCostForm({
  input,
  errors,
  result: _result,
  onChange,
}: ElectricityCostFormProps) {
  void _result;
  const set = (patch: Partial<ElectricityCostInput>) =>
    onChange({ ...input, ...patch });

  const switchPowerUnit = (next: PowerUnit) => {
    if (next === input.powerUnit) return;
    const conv = (raw: string) => {
      if (!raw.trim()) return raw;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) return raw;
      return String(Number(convertPower(n, input.powerUnit, next).toPrecision(10)));
    };
    set({
      powerUnit: next,
      power: conv(input.power),
      appliances: input.appliances.map((a) => ({
        ...a,
        powerUnit: next,
        power: (() => {
          if (!a.power.trim()) return a.power;
          const n = Number(a.power.replace(/,/g, ''));
          if (!Number.isFinite(n)) return a.power;
          return String(
            Number(convertPower(n, a.powerUnit, next).toPrecision(10)),
          );
        })(),
      })),
    });
  };

  const switchTimeUnit = (next: TimeUnit) => {
    if (next === input.timeUnit) return;
    const raw = input.usageTime;
    if (!raw.trim()) {
      set({ timeUnit: next });
      return;
    }
    const n = Number(raw.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      set({ timeUnit: next });
      return;
    }
    set({
      timeUnit: next,
      usageTime: String(
        Number(convertTime(n, input.timeUnit, next).toPrecision(10)),
      ),
    });
  };

  const showPower = input.mode === 'cost' || input.mode === 'time';
  const showTime = input.mode === 'cost' || input.mode === 'power';
  const showRate =
    input.mode === 'cost' ||
    input.mode === 'power' ||
    input.mode === 'time' ||
    input.mode === 'energy' ||
    input.mode === 'multi';
  const showCost =
    input.mode === 'power' ||
    input.mode === 'time' ||
    input.mode === 'rate' ||
    input.mode === 'energy';
  const showEnergy = input.mode === 'rate';

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="ec-mode">
          Calculation mode
        </label>
        <select
          id="ec-mode"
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
            <label className={labelClass} htmlFor="ec-power">
              Power consumption
              <InfoTooltip content="Rated or measured electrical power of the load." />
            </label>
            <FieldShell error={errors.power}>
              <input
                id="ec-power"
                className={inputClass}
                inputMode="decimal"
                value={input.power}
                onChange={(e) => set({ power: e.target.value })}
              />
            </FieldShell>
            {errors.power ? (
              <p className="mt-1 text-xs text-rose-600">{errors.power}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-pu">
              Unit
            </label>
            <select
              id="ec-pu"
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

      {showRate ? (
        <div>
          <label className={labelClass} htmlFor="ec-rate">
            Energy price ({input.currency}/kWh)
          </label>
          <FieldShell error={errors.rate}>
            <input
              id="ec-rate"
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

      {showTime ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="ec-time">
              Usage time
              <InfoTooltip content="Actual operating time. Months = 30×24 h; years = 365×24 h." />
            </label>
            <FieldShell error={errors.usageTime}>
              <input
                id="ec-time"
                className={inputClass}
                inputMode="decimal"
                value={input.usageTime}
                onChange={(e) => set({ usageTime: e.target.value })}
              />
            </FieldShell>
            {errors.usageTime ? (
              <p className="mt-1 text-xs text-rose-600">{errors.usageTime}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-tu">
              Unit
            </label>
            <select
              id="ec-tu"
              className={selectClass}
              value={input.timeUnit}
              onChange={(e) => switchTimeUnit(e.target.value as TimeUnit)}
            >
              {(Object.keys(TIME_UNIT_LABELS) as TimeUnit[]).map((u) => (
                <option key={u} value={u}>
                  {TIME_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {showEnergy ? (
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="ec-energy">
              Energy consumed
            </label>
            <FieldShell error={errors.energy}>
              <input
                id="ec-energy"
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
            <label className={labelClass} htmlFor="ec-eu">
              Unit
            </label>
            <select
              id="ec-eu"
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

      {showCost ? (
        <div>
          <label className={labelClass} htmlFor="ec-cost">
            Electricity cost ({input.currency})
          </label>
          <FieldShell error={errors.cost}>
            <input
              id="ec-cost"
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

      {input.mode === 'multi' ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-accent">Appliances</p>
            <button
              type="button"
              className="text-xs font-medium text-primary underline"
              disabled={input.appliances.length >= MAX_APPLIANCES}
              onClick={() =>
                set({
                  appliances: [
                    ...input.appliances,
                    createAppliance({
                      name: `Appliance ${input.appliances.length + 1}`,
                    }),
                  ],
                })
              }
            >
              Add appliance
            </button>
          </div>
          <select
            className={selectClass}
            defaultValue=""
            aria-label="Insert appliance preset"
            onChange={(e) => {
              const preset = APPLIANCE_PRESETS.find(
                (p) => p.name === e.target.value,
              );
              if (!preset || input.appliances.length >= MAX_APPLIANCES) return;
              set({
                appliances: [
                  ...input.appliances,
                  createAppliance({
                    name: preset.name,
                    power: preset.watts,
                    powerUnit: 'W',
                  }),
                ],
              });
              e.target.value = '';
            }}
          >
            <option value="">Add from example list…</option>
            {APPLIANCE_PRESETS.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} (~{p.watts} W)
              </option>
            ))}
          </select>
          {input.appliances.map((a) => (
            <div
              key={a.id}
              className="space-y-2 rounded-lg border border-border bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <input
                  className="h-9 w-full rounded-lg border border-border px-2 text-sm"
                  value={a.name}
                  aria-label="Appliance name"
                  onChange={(e) =>
                    set({
                      appliances: input.appliances.map((x) =>
                        x.id === a.id ? { ...x, name: e.target.value } : x,
                      ),
                    })
                  }
                />
                <button
                  type="button"
                  className="shrink-0 text-xs text-rose-600 underline"
                  disabled={input.appliances.length <= 1}
                  onClick={() =>
                    set({
                      appliances: input.appliances.filter((x) => x.id !== a.id),
                    })
                  }
                >
                  Remove
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-4">
                <input
                  className="h-9 rounded-lg border border-border px-2 text-sm tabular-nums"
                  inputMode="decimal"
                  value={a.power}
                  aria-label="Power"
                  onChange={(e) =>
                    set({
                      appliances: input.appliances.map((x) =>
                        x.id === a.id ? { ...x, power: e.target.value } : x,
                      ),
                    })
                  }
                />
                <select
                  className="h-9 rounded-lg border border-border px-2 text-sm"
                  value={a.powerUnit}
                  aria-label="Power unit"
                  onChange={(e) =>
                    set({
                      appliances: input.appliances.map((x) =>
                        x.id === a.id
                          ? { ...x, powerUnit: e.target.value as PowerUnit }
                          : x,
                      ),
                    })
                  }
                >
                  {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
                <input
                  className="h-9 rounded-lg border border-border px-2 text-sm tabular-nums"
                  inputMode="decimal"
                  value={a.quantity}
                  aria-label="Quantity"
                  onChange={(e) =>
                    set({
                      appliances: input.appliances.map((x) =>
                        x.id === a.id ? { ...x, quantity: e.target.value } : x,
                      ),
                    })
                  }
                />
                <input
                  className="h-9 rounded-lg border border-border px-2 text-sm tabular-nums"
                  inputMode="decimal"
                  value={a.hoursPerDay}
                  aria-label="Hours per day"
                  placeholder="h/day"
                  onChange={(e) =>
                    set({
                      appliances: input.appliances.map((x) =>
                        x.id === a.id
                          ? { ...x, hoursPerDay: e.target.value }
                          : x,
                      ),
                    })
                  }
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  className="h-9 rounded-lg border border-border px-2 text-sm tabular-nums"
                  inputMode="decimal"
                  value={a.daysPerWeek}
                  aria-label="Days per week"
                  placeholder="days/week"
                  onChange={(e) =>
                    set({
                      appliances: input.appliances.map((x) =>
                        x.id === a.id
                          ? { ...x, daysPerWeek: e.target.value }
                          : x,
                      ),
                    })
                  }
                />
                <label className="inline-flex items-center gap-2 text-xs text-accent">
                  <input
                    type="checkbox"
                    checked={a.useStandby}
                    className="accent-primary"
                    onChange={(e) =>
                      set({
                        appliances: input.appliances.map((x) =>
                          x.id === a.id
                            ? { ...x, useStandby: e.target.checked }
                            : x,
                        ),
                      })
                    }
                  />
                  Standby power
                </label>
              </div>
              {a.useStandby ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    className="h-9 rounded-lg border border-border px-2 text-sm tabular-nums"
                    inputMode="decimal"
                    value={a.standbyWatts}
                    aria-label="Standby watts"
                    placeholder="Standby W"
                    onChange={(e) =>
                      set({
                        appliances: input.appliances.map((x) =>
                          x.id === a.id
                            ? { ...x, standbyWatts: e.target.value }
                            : x,
                        ),
                      })
                    }
                  />
                  <input
                    className="h-9 rounded-lg border border-border px-2 text-sm tabular-nums"
                    inputMode="decimal"
                    value={a.standbyHoursPerDay}
                    aria-label="Standby hours per day"
                    placeholder="Standby h/day"
                    onChange={(e) =>
                      set({
                        appliances: input.appliances.map((x) =>
                          x.id === a.id
                            ? { ...x, standbyHoursPerDay: e.target.value }
                            : x,
                        ),
                      })
                    }
                  />
                </div>
              ) : null}
              {errors.appliances?.[a.id] ? (
                <p className="text-xs text-rose-600">
                  {errors.appliances[a.id]}
                </p>
              ) : null}
            </div>
          ))}
          <div>
            <label className={labelClass} htmlFor="ec-bill-days">
              Billing-period days
            </label>
            <FieldShell error={errors.billingDays}>
              <input
                id="ec-bill-days"
                className={inputClass}
                inputMode="decimal"
                value={input.billingDays}
                onChange={(e) => set({ billingDays: e.target.value })}
              />
            </FieldShell>
          </div>
        </div>
      ) : null}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showSchedule: !input.showSchedule })}
        >
          {input.showSchedule ? 'Hide' : 'Show'} usage schedule projections
        </button>
      </div>
      {input.showSchedule ? (
        <div className="grid gap-3 rounded-xl border border-border bg-muted/10 p-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ec-hpd">
              Hours per day
            </label>
            <FieldShell error={errors.hoursPerDay}>
              <input
                id="ec-hpd"
                className={inputClass}
                inputMode="decimal"
                value={input.hoursPerDay}
                onChange={(e) => set({ hoursPerDay: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-dpw">
              Days per week
            </label>
            <FieldShell error={errors.daysPerWeek}>
              <input
                id="ec-dpw"
                className={inputClass}
                inputMode="decimal"
                value={input.daysPerWeek}
                onChange={(e) => set({ daysPerWeek: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-bd">
              Billing days
            </label>
            <FieldShell error={errors.billingDays}>
              <input
                id="ec-bd"
                className={inputClass}
                inputMode="decimal"
                value={input.billingDays}
                onChange={(e) => set({ billingDays: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-wpm">
              Weeks / month (reference)
            </label>
            <FieldShell error={errors.weeksPerMonth}>
              <input
                id="ec-wpm"
                className={inputClass}
                inputMode="decimal"
                value={input.weeksPerMonth}
                onChange={(e) => set({ weeksPerMonth: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-bs">
              Billing start
            </label>
            <input
              id="ec-bs"
              type="date"
              className={selectClass}
              value={input.billStart}
              onChange={(e) => set({ billStart: e.target.value })}
            />
            {errors.billStart ? (
              <p className="mt-1 text-xs text-rose-600">{errors.billStart}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ec-be">
              Billing end
            </label>
            <input
              id="ec-be"
              type="date"
              className={selectClass}
              value={input.billEnd}
              onChange={(e) => set({ billEnd: e.target.value })}
            />
            {errors.billEnd ? (
              <p className="mt-1 text-xs text-rose-600">{errors.billEnd}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() =>
            set({ showTariffAdvanced: !input.showTariffAdvanced })
          }
        >
          {input.showTariffAdvanced ? 'Hide' : 'Show'} tariff options
        </button>
      </div>
      {input.showTariffAdvanced ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <select
            className={selectClass}
            value={input.tariffType}
            aria-label="Tariff type"
            onChange={(e) =>
              set({ tariffType: e.target.value as TariffType })
            }
          >
            {(Object.keys(TARIFF_LABELS) as TariffType[]).map((t) => (
              <option key={t} value={t}>
                {TARIFF_LABELS[t]}
              </option>
            ))}
          </select>
          {input.tariffType === 'tiered' ? (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">
                Marginal brackets — enter cumulative kWh caps; leave the last
                cap blank for open-ended.
              </p>
              {input.tiers.map((tier, i) => (
                <div key={tier.id} className="grid gap-2 sm:grid-cols-3">
                  <input
                    className="h-9 rounded-lg border border-border px-2 text-sm"
                    placeholder={i === input.tiers.length - 1 ? 'Open' : 'Up to kWh'}
                    value={tier.upToKWh}
                    aria-label={`Tier ${i + 1} cap`}
                    onChange={(e) =>
                      set({
                        tiers: input.tiers.map((t) =>
                          t.id === tier.id
                            ? { ...t, upToKWh: e.target.value }
                            : t,
                        ),
                      })
                    }
                  />
                  <input
                    className="h-9 rounded-lg border border-border px-2 text-sm"
                    placeholder="Rate"
                    value={tier.rate}
                    aria-label={`Tier ${i + 1} rate`}
                    onChange={(e) =>
                      set({
                        tiers: input.tiers.map((t) =>
                          t.id === tier.id
                            ? { ...t, rate: e.target.value }
                            : t,
                        ),
                      })
                    }
                  />
                  <button
                    type="button"
                    className="text-xs text-rose-600 underline"
                    disabled={input.tiers.length <= 1}
                    onClick={() =>
                      set({
                        tiers: input.tiers.filter((t) => t.id !== tier.id),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="text-xs font-medium text-primary underline"
                disabled={input.tiers.length >= MAX_TIERS}
                onClick={() =>
                  set({ tiers: [...input.tiers, createTier()] })
                }
              >
                Add tier
              </button>
              {errors.tiers ? (
                <p className="text-xs text-rose-600">{errors.tiers}</p>
              ) : null}
            </div>
          ) : null}
          {input.tariffType === 'tou' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ['peakHours', 'Peak hours', errors.peakHours],
                  ['offPeakHours', 'Off-peak hours', errors.offPeakHours],
                  ['peakRate', 'Peak rate / kWh', errors.peakRate],
                  ['offPeakRate', 'Off-peak rate / kWh', errors.offPeakRate],
                ] as const
              ).map(([key, label, err]) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`ec-${key}`}>
                    {label}
                  </label>
                  <FieldShell error={err}>
                    <input
                      id={`ec-${key}`}
                      className={inputClass}
                      inputMode="decimal"
                      value={input[key]}
                      onChange={(e) => set({ [key]: e.target.value })}
                    />
                  </FieldShell>
                  {err ? (
                    <p className="mt-1 text-xs text-rose-600">{err}</p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showCharges: !input.showCharges })}
        >
          {input.showCharges ? 'Hide' : 'Show'} fixed charges, tax & surcharges
        </button>
      </div>
      {input.showCharges ? (
        <div className="grid gap-3 rounded-xl border border-border bg-muted/10 p-3 sm:grid-cols-2">
          {(
            [
              ['fixedCharge', 'Fixed charge', errors.fixedCharge],
              ['fuelAdjustment', 'Fuel adjustment', errors.fuelAdjustment],
              ['surcharge', 'Other surcharge', errors.surcharge],
              ['discount', 'Discount', errors.discount],
              ['taxPercent', 'Tax %', errors.taxPercent],
            ] as const
          ).map(([key, label, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`ec-${key}`}>
                {label}
              </label>
              <FieldShell error={err}>
                <input
                  id={`ec-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {err ? <p className="mt-1 text-xs text-rose-600">{err}</p> : null}
            </div>
          ))}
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
