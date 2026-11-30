'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertPower } from '../electricity-cost/calculation';
import {
  HOT_TUB_TYPE_LABELS,
  MAX_EQUIPMENT,
  POWER_UNIT_LABELS,
  TEMP_UNIT_LABELS,
  USAGE_UNIT_LABELS,
  VOLUME_UNIT_LABELS,
  createEquipment,
  type CalcMode,
  type HeatingFrequency,
  type HotTubFieldErrors,
  type HotTubInput,
  type HotTubResult,
  type HotTubType,
  type PowerUnit,
  type RateMode,
  type StandbyMode,
  type TempUnit,
  type UsageUnit,
  type VolumeUnit,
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

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

interface Props {
  input: HotTubInput;
  errors: HotTubFieldErrors;
  result: HotTubResult | null;
  onChange: (next: HotTubInput) => void;
}

export function HotTubCostForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<HotTubInput>) =>
    onChange({ ...input, ...patch });

  const switchPower = (
    field: 'power' | 'heaterPower' | 'pumpPower' | 'standbyPower',
    unitField:
      | 'powerUnit'
      | 'heaterPowerUnit'
      | 'pumpPowerUnit'
      | 'standbyPowerUnit',
    next: PowerUnit,
  ) => {
    if (next === input[unitField]) return;
    const n = parseFinite(input[field]);
    if (n == null) {
      set({ [unitField]: next } as Partial<HotTubInput>);
      return;
    }
    set({
      [unitField]: next,
      [field]: String(
        Number(convertPower(n, input[unitField], next).toPrecision(10)),
      ),
    } as Partial<HotTubInput>);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['basic', 'Basic electricity cost'],
            ['advanced', 'Advanced operating cost'],
          ] as const
        ).map(([mode, label]) => (
          <button
            key={mode}
            type="button"
            onClick={() => set({ mode: mode as CalcMode })}
            className={`h-11 rounded-lg border text-sm font-medium ${
              input.mode === mode
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border bg-white text-muted-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div>
        <label className={labelClass} htmlFor="ht-currency">
          Currency
          <InfoTooltip content={CURRENCY_DENOMINATION_NOTE} />
        </label>
        <CurrencySelect
          id="ht-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Power, rate &amp; usage
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="ht-power">
              Power consumption
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <FieldShell error={errors.power}>
                <input
                  id="ht-power"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.power}
                  onChange={(e) => set({ power: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[5.5rem]`}
                value={input.powerUnit}
                onChange={(e) =>
                  switchPower('power', 'powerUnit', e.target.value as PowerUnit)
                }
              >
                {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {POWER_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.power ? (
              <p className="mt-1 text-xs text-rose-600">{errors.power}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ht-rate">
              Electricity rate
            </label>
            <FieldShell error={errors.electricityRate}>
              <input
                id="ht-rate"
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
          <div>
            <label className={labelClass} htmlFor="ht-usage">
              Usage time
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <FieldShell error={errors.usage}>
                <input
                  id="ht-usage"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.usage}
                  onChange={(e) => set({ usage: e.target.value })}
                />
              </FieldShell>
              <select
                className={`${selectClass} w-[9rem]`}
                value={input.usageUnit}
                onChange={(e) =>
                  set({ usageUnit: e.target.value as UsageUnit })
                }
              >
                {(Object.keys(USAGE_UNIT_LABELS) as UsageUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {USAGE_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.usage ? (
              <p className="mt-1 text-xs text-rose-600">{errors.usage}</p>
            ) : null}
          </div>
        </div>
      </section>

      {input.mode === 'advanced' ? (
        <>
          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Hot tub specifications
            </h3>
            <div className="mt-3 space-y-3">
              <div>
                <label className={labelClass}>Hot tub type</label>
                <select
                  className={selectClass}
                  value={input.hotTubType}
                  onChange={(e) =>
                    set({ hotTubType: e.target.value as HotTubType })
                  }
                >
                  {(Object.keys(HOT_TUB_TYPE_LABELS) as HotTubType[]).map(
                    (t) => (
                      <option key={t} value={t}>
                        {HOT_TUB_TYPE_LABELS[t]}
                      </option>
                    ),
                  )}
                </select>
                <p className="mt-1 text-xs text-muted-foreground">
                  Type is informational — enter manufacturer power ratings below.
                </p>
              </div>
              <div>
                <label className={labelClass}>Water capacity</label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.volume}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.volume}
                      onChange={(e) => set({ volume: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[8rem]`}
                    value={input.volumeUnit}
                    onChange={(e) =>
                      set({ volumeUnit: e.target.value as VolumeUnit })
                    }
                  >
                    {(Object.keys(VOLUME_UNIT_LABELS) as VolumeUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {VOLUME_UNIT_LABELS[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className={labelClass}>Initial temp</label>
                  <FieldShell error={errors.initialTemp}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.initialTemp}
                      onChange={(e) => set({ initialTemp: e.target.value })}
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass}>Target temp</label>
                  <FieldShell error={errors.targetTemp}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.targetTemp}
                      onChange={(e) => set({ targetTemp: e.target.value })}
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass}>Temp unit</label>
                  <select
                    className={selectClass}
                    value={input.tempUnit}
                    onChange={(e) =>
                      set({ tempUnit: e.target.value as TempUnit })
                    }
                  >
                    {(Object.keys(TEMP_UNIT_LABELS) as TempUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {TEMP_UNIT_LABELS[u]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">Heater</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Heater input power</label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.heaterPower}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.heaterPower}
                      onChange={(e) => set({ heaterPower: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[5.5rem]`}
                    value={input.heaterPowerUnit}
                    onChange={(e) =>
                      switchPower(
                        'heaterPower',
                        'heaterPowerUnit',
                        e.target.value as PowerUnit,
                      )
                    }
                  >
                    {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {POWER_UNIT_LABELS[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>
                  Thermal efficiency %
                  <InfoTooltip content="Used to convert required thermal energy to electrical energy for heat-up. Rated-input heater hours are not multiplied by efficiency again." />
                </label>
                <FieldShell error={errors.heaterEfficiency}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.heaterEfficiency}
                    onChange={(e) =>
                      set({ heaterEfficiency: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass}>Heater hours / day</label>
                <FieldShell error={errors.heaterHoursPerDay}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.heaterHoursPerDay}
                    onChange={(e) =>
                      set({ heaterHoursPerDay: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass}>Heater days / month</label>
                <FieldShell>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.heaterDaysPerMonth}
                    onChange={(e) =>
                      set({ heaterDaysPerMonth: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.includeWaterHeatUp}
                onChange={(e) =>
                  set({ includeWaterHeatUp: e.target.checked })
                }
              />
              Include scheduled water heat-up energy (Q = m·cp·ΔT)
            </label>
            {input.includeWaterHeatUp ? (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Heating frequency</label>
                  <select
                    className={selectClass}
                    value={input.heatingFrequency}
                    onChange={(e) =>
                      set({
                        heatingFrequency: e.target
                          .value as HeatingFrequency,
                      })
                    }
                  >
                    <option value="initial-only">Initial fill only (1×/mo)</option>
                    <option value="weekly">Weekly schedule</option>
                    <option value="per-use">Per use (events / month)</option>
                    <option value="custom-month">Custom events / month</option>
                  </select>
                </div>
                {(input.heatingFrequency === 'per-use' ||
                  input.heatingFrequency === 'custom-month') && (
                  <div>
                    <label className={labelClass}>Events / month</label>
                    <FieldShell error={errors.heatEventsPerMonth}>
                      <input
                        className={inputClass}
                        inputMode="decimal"
                        value={input.heatEventsPerMonth}
                        onChange={(e) =>
                          set({ heatEventsPerMonth: e.target.value })
                        }
                      />
                    </FieldShell>
                  </div>
                )}
              </div>
            ) : null}
          </section>

          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Circulation pump
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Pump power</label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.pumpPower}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.pumpPower}
                      onChange={(e) => set({ pumpPower: e.target.value })}
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[5rem]`}
                    value={input.pumpPowerUnit}
                    onChange={(e) =>
                      switchPower(
                        'pumpPower',
                        'pumpPowerUnit',
                        e.target.value as PowerUnit,
                      )
                    }
                  >
                    {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {POWER_UNIT_LABELS[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Hours / day</label>
                <FieldShell error={errors.pumpHoursPerDay}>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.pumpHoursPerDay}
                    onChange={(e) => set({ pumpHoursPerDay: e.target.value })}
                  />
                </FieldShell>
              </div>
              <div>
                <label className={labelClass}>Days / month</label>
                <FieldShell>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    value={input.pumpDaysPerMonth}
                    onChange={(e) => set({ pumpDaysPerMonth: e.target.value })}
                  />
                </FieldShell>
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-accent">
                Jets &amp; additional equipment
              </h3>
              <button
                type="button"
                className="text-xs font-medium text-primary underline"
                disabled={input.equipment.length >= MAX_EQUIPMENT}
                onClick={() =>
                  set({
                    equipment: [
                      ...input.equipment,
                      createEquipment({ name: 'Jet pump' }),
                    ],
                  })
                }
              >
                Add equipment
              </button>
            </div>
            {input.equipment.map((eq) => {
              const rowErr = errors.equipment?.[eq.id] ?? {};
              return (
                <div
                  key={eq.id}
                  className="mt-3 space-y-2 rounded-lg border border-border bg-white p-3"
                >
                  <div className="flex justify-between gap-2">
                    <FieldShell error={rowErr.name}>
                      <input
                        className={inputClass}
                        value={eq.name}
                        onChange={(e) =>
                          set({
                            equipment: input.equipment.map((x) =>
                              x.id === eq.id
                                ? { ...x, name: e.target.value }
                                : x,
                            ),
                          })
                        }
                      />
                    </FieldShell>
                    <button
                      type="button"
                      className="text-xs text-rose-600 underline"
                      onClick={() =>
                        set({
                          equipment: input.equipment.filter(
                            (x) => x.id !== eq.id,
                          ),
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <FieldShell error={rowErr.power}>
                      <input
                        className={inputClass}
                        inputMode="decimal"
                        placeholder="W/kW"
                        value={eq.power}
                        onChange={(e) =>
                          set({
                            equipment: input.equipment.map((x) =>
                              x.id === eq.id
                                ? { ...x, power: e.target.value }
                                : x,
                            ),
                          })
                        }
                      />
                    </FieldShell>
                    <select
                      className={selectClass}
                      value={eq.powerUnit}
                      onChange={(e) =>
                        set({
                          equipment: input.equipment.map((x) =>
                            x.id === eq.id
                              ? {
                                  ...x,
                                  powerUnit: e.target.value as PowerUnit,
                                }
                              : x,
                          ),
                        })
                      }
                    >
                      <option value="W">W</option>
                      <option value="kW">kW</option>
                    </select>
                    <FieldShell error={rowErr.hoursPerDay}>
                      <input
                        className={inputClass}
                        inputMode="decimal"
                        placeholder="h/day"
                        value={eq.hoursPerDay}
                        onChange={(e) =>
                          set({
                            equipment: input.equipment.map((x) =>
                              x.id === eq.id
                                ? { ...x, hoursPerDay: e.target.value }
                                : x,
                            ),
                          })
                        }
                      />
                    </FieldShell>
                  </div>
                </div>
              );
            })}
          </section>

          <section className={sectionClass}>
            <label className="flex items-center gap-2 text-sm font-semibold text-accent">
              <input
                type="checkbox"
                checked={input.includeStandby}
                onChange={(e) => set({ includeStandby: e.target.checked })}
              />
              Standby consumption
            </label>
            {input.includeStandby ? (
              <div className="mt-3 space-y-3">
                <select
                  className={selectClass}
                  value={input.standbyMode}
                  onChange={(e) =>
                    set({ standbyMode: e.target.value as StandbyMode })
                  }
                >
                  <option value="power">From standby power × 24 h</option>
                  <option value="kwh-day">Measured kWh / day</option>
                </select>
                {input.standbyMode === 'power' ? (
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <FieldShell error={errors.standbyPower}>
                      <input
                        className={inputClass}
                        inputMode="decimal"
                        value={input.standbyPower}
                        onChange={(e) =>
                          set({ standbyPower: e.target.value })
                        }
                      />
                    </FieldShell>
                    <select
                      className={`${selectClass} w-[5.5rem]`}
                      value={input.standbyPowerUnit}
                      onChange={(e) =>
                        switchPower(
                          'standbyPower',
                          'standbyPowerUnit',
                          e.target.value as PowerUnit,
                        )
                      }
                    >
                      <option value="W">W</option>
                      <option value="kW">kW</option>
                    </select>
                  </div>
                ) : (
                  <FieldShell error={errors.standbyKWhPerDay}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.standbyKWhPerDay}
                      onChange={(e) =>
                        set({ standbyKWhPerDay: e.target.value })
                      }
                    />
                    <span className="pr-3 text-xs text-muted-foreground">
                      kWh/day
                    </span>
                  </FieldShell>
                )}
              </div>
            ) : null}
          </section>

          <section className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Rates &amp; extras
            </h3>
            <div className="mt-3 space-y-3">
              <select
                className={selectClass}
                value={input.rateMode}
                onChange={(e) =>
                  set({ rateMode: e.target.value as RateMode })
                }
              >
                <option value="fixed">Fixed rate</option>
                <option value="tou">Peak / off-peak</option>
              </select>
              {input.rateMode === 'tou' ? (
                <div className="grid gap-3 sm:grid-cols-3">
                  <FieldShell error={errors.peakRate}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Peak /kWh"
                      value={input.peakRate}
                      onChange={(e) => set({ peakRate: e.target.value })}
                    />
                  </FieldShell>
                  <FieldShell error={errors.offPeakRate}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Off-peak /kWh"
                      value={input.offPeakRate}
                      onChange={(e) => set({ offPeakRate: e.target.value })}
                    />
                  </FieldShell>
                  <FieldShell error={errors.peakPercent}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="Peak %"
                      value={input.peakPercent}
                      onChange={(e) => set({ peakPercent: e.target.value })}
                    />
                  </FieldShell>
                </div>
              ) : null}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Fixed utility charge / mo</label>
                  <FieldShell>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.fixedUtilityCharge}
                      onChange={(e) =>
                        set({ fixedUtilityCharge: e.target.value })
                      }
                    />
                  </FieldShell>
                </div>
                <div>
                  <label className={labelClass}>Tax %</label>
                  <FieldShell error={errors.taxPercent}>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      value={input.taxPercent}
                      onChange={(e) => set({ taxPercent: e.target.value })}
                    />
                  </FieldShell>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    ['waterCostMonthly', 'Water refill / mo'],
                    ['chemicalCostMonthly', 'Chemicals / mo'],
                    ['filterCostMonthly', 'Filters / mo'],
                    ['otherCostMonthly', 'Other / mo'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className={labelClass}>{label}</label>
                    <FieldShell>
                      <input
                        className={inputClass}
                        inputMode="decimal"
                        value={input[key]}
                        onChange={(e) =>
                          set({ [key]: e.target.value } as Partial<HotTubInput>)
                        }
                      />
                    </FieldShell>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : null}

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            checked={input.showSavings}
            onChange={(e) => set({ showSavings: e.target.checked })}
          />
          Savings comparison
        </label>
        {input.showSavings ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass}>Current kWh / mo</label>
              <FieldShell error={errors.currentMonthlyKWh}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.currentMonthlyKWh}
                  onChange={(e) =>
                    set({ currentMonthlyKWh: e.target.value })
                  }
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass}>Improved kWh / mo</label>
              <FieldShell error={errors.improvedMonthlyKWh}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.improvedMonthlyKWh}
                  onChange={(e) =>
                    set({ improvedMonthlyKWh: e.target.value })
                  }
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass}>Or reduction %</label>
              <FieldShell error={errors.reductionPercent}>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  value={input.reductionPercent}
                  onChange={(e) =>
                    set({ reductionPercent: e.target.value })
                  }
                />
              </FieldShell>
            </div>
          </div>
        ) : null}
      </section>

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
