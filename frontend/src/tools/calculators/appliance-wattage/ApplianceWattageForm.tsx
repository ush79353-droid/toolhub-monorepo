'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertKilowattsToWatts, convertWattsToKilowatts } from './calculation';
import { ApplianceWattageDiagram } from './ApplianceWattageDiagram';
import {
  MAX_APPLIANCES,
  POWER_PRESETS,
  createApplianceRow,
  type ApplianceRow,
  type ApplianceWattageFieldErrors,
  type ApplianceWattageInput,
  type ApplianceWattageResult,
  type PowerUnit,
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

interface ApplianceWattageFormProps {
  input: ApplianceWattageInput;
  errors: ApplianceWattageFieldErrors;
  result: ApplianceWattageResult | null;
  onChange: (next: ApplianceWattageInput) => void;
}

export function ApplianceWattageForm({
  input,
  errors,
  result,
  onChange,
}: ApplianceWattageFormProps) {
  const set = (patch: Partial<ApplianceWattageInput>) =>
    onChange({ ...input, ...patch });

  const updateAppliance = (id: string, patch: Partial<ApplianceRow>) => {
    set({
      appliances: input.appliances.map((a) =>
        a.id === id ? { ...a, ...patch } : a,
      ),
    });
  };

  const addAppliance = () => {
    if (input.appliances.length >= MAX_APPLIANCES) return;
    set({
      appliances: [
        ...input.appliances,
        createApplianceRow({
          name: `Appliance ${input.appliances.length + 1}`,
        }),
      ],
    });
  };

  const removeAppliance = (id: string) => {
    if (input.appliances.length <= 1) return;
    set({ appliances: input.appliances.filter((a) => a.id !== id) });
  };

  const applyPreset = (id: string, name: string, watts: number) => {
    updateAppliance(id, {
      name,
      power: String(watts),
      powerUnit: 'W',
    });
  };

  const switchPowerUnit = (id: string, next: PowerUnit, row: ApplianceRow) => {
    if (next === row.powerUnit) return;
    const n = Number(row.power.replace(/,/g, ''));
    if (!Number.isFinite(n)) {
      updateAppliance(id, { powerUnit: next });
      return;
    }
    const watts = row.powerUnit === 'W' ? n : convertKilowattsToWatts(n);
    const shown =
      next === 'W' ? watts : convertWattsToKilowatts(watts);
    updateAppliance(id, {
      powerUnit: next,
      power: String(Number(shown.toFixed(4))),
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
        Estimates use watts × time × duty cycle. Presets are illustrative — use
        nameplate or measured average wattage when you have it. Currency changes
        the symbol only (no live FX).
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-accent">
          Appliances ({input.appliances.length}/{MAX_APPLIANCES})
        </p>
        <button
          type="button"
          onClick={addAppliance}
          disabled={input.appliances.length >= MAX_APPLIANCES}
          className="rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-accent hover:bg-muted/30 disabled:opacity-50"
        >
          Add appliance
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_min(100%,240px)]">
        <div className="space-y-3">
          {input.appliances.map((row, index) => {
            const ae = errors.appliances?.[row.id] ?? {};
            return (
              <div
                key={row.id}
                className="space-y-3 rounded-xl border border-border bg-white p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-accent">
                    Appliance {index + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeAppliance(row.id)}
                    disabled={input.appliances.length <= 1}
                    className="text-xs font-medium text-rose-600 disabled:opacity-40"
                  >
                    Remove
                  </button>
                </div>

                <div>
                  <label className={labelClass} htmlFor={`${row.id}-name`}>
                    Name
                  </label>
                  <FieldShell error={ae.name}>
                    <input
                      id={`${row.id}-name`}
                      className={inputClass}
                      value={row.name}
                      onChange={(e) =>
                        updateAppliance(row.id, { name: e.target.value })
                      }
                    />
                  </FieldShell>
                  {ae.name ? (
                    <p className="mt-1 text-xs text-rose-600">{ae.name}</p>
                  ) : null}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {POWER_PRESETS.slice(0, 6).map((p) => (
                      <button
                        key={p.name}
                        type="button"
                        className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground hover:bg-muted/30"
                        onClick={() => applyPreset(row.id, p.name, p.watts)}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-p`}>
                      Power
                    </label>
                    <div className="flex gap-2">
                      <FieldShell error={ae.power}>
                        <input
                          id={`${row.id}-p`}
                          className={inputClass}
                          inputMode="decimal"
                          value={row.power}
                          onChange={(e) =>
                            updateAppliance(row.id, { power: e.target.value })
                          }
                        />
                      </FieldShell>
                      <select
                        className={`${selectClass} max-w-[72px]`}
                        value={row.powerUnit}
                        onChange={(e) =>
                          switchPowerUnit(
                            row.id,
                            e.target.value as PowerUnit,
                            row,
                          )
                        }
                        aria-label="Power unit"
                      >
                        <option value="W">W</option>
                        <option value="kW">kW</option>
                      </select>
                    </div>
                    {ae.power ? (
                      <p className="mt-1 text-xs text-rose-600">{ae.power}</p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-q`}>
                      Quantity
                    </label>
                    <FieldShell error={ae.quantity}>
                      <input
                        id={`${row.id}-q`}
                        className={inputClass}
                        inputMode="numeric"
                        value={row.quantity}
                        onChange={(e) =>
                          updateAppliance(row.id, {
                            quantity: e.target.value,
                          })
                        }
                      />
                    </FieldShell>
                    {ae.quantity ? (
                      <p className="mt-1 text-xs text-rose-600">{ae.quantity}</p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-h`}>
                      Hours/day
                    </label>
                    <FieldShell error={ae.hoursPerDay}>
                      <input
                        id={`${row.id}-h`}
                        className={inputClass}
                        inputMode="decimal"
                        value={row.hoursPerDay}
                        onChange={(e) =>
                          updateAppliance(row.id, {
                            hoursPerDay: e.target.value,
                          })
                        }
                      />
                    </FieldShell>
                    {ae.hoursPerDay ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {ae.hoursPerDay}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-m`}>
                      Minutes/day
                    </label>
                    <FieldShell error={ae.minutesPerDay}>
                      <input
                        id={`${row.id}-m`}
                        className={inputClass}
                        inputMode="decimal"
                        value={row.minutesPerDay}
                        onChange={(e) =>
                          updateAppliance(row.id, {
                            minutesPerDay: e.target.value,
                          })
                        }
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-d`}>
                      Days/month
                    </label>
                    <FieldShell error={ae.daysPerMonth}>
                      <input
                        id={`${row.id}-d`}
                        className={inputClass}
                        inputMode="decimal"
                        value={row.daysPerMonth}
                        onChange={(e) =>
                          updateAppliance(row.id, {
                            daysPerMonth: e.target.value,
                          })
                        }
                      />
                    </FieldShell>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-duty`}>
                      Duty cycle %
                      <InfoTooltip text="Fraction of scheduled time the appliance draws the entered operating power. Use average watts if already averaged." />
                    </label>
                    <FieldShell error={ae.dutyCyclePercent}>
                      <input
                        id={`${row.id}-duty`}
                        className={inputClass}
                        inputMode="decimal"
                        value={row.dutyCyclePercent}
                        onChange={(e) =>
                          updateAppliance(row.id, {
                            dutyCyclePercent: e.target.value,
                          })
                        }
                      />
                    </FieldShell>
                  </div>
                </div>

                {input.showAdvanced ? (
                  <div className="space-y-2 border-t border-border pt-3">
                    <label className="inline-flex items-center gap-2 text-sm text-accent">
                      <input
                        type="checkbox"
                        className="accent-primary"
                        checked={row.useStandby}
                        onChange={(e) =>
                          updateAppliance(row.id, {
                            useStandby: e.target.checked,
                          })
                        }
                      />
                      Include standby watts (non-active hours)
                    </label>
                    {row.useStandby ? (
                      <FieldShell error={ae.standbyWatts}>
                        <input
                          className={inputClass}
                          inputMode="decimal"
                          aria-label="Standby watts"
                          value={row.standbyWatts}
                          onChange={(e) =>
                            updateAppliance(row.id, {
                              standbyWatts: e.target.value,
                            })
                          }
                        />
                        <span className="pr-3 text-xs text-muted-foreground">
                          W
                        </span>
                      </FieldShell>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <ApplianceWattageDiagram result={result} />
      </div>

      <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3.5">
        <h3 className="text-sm font-semibold text-accent">
          Electricity cost settings
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="aw-rate">
              Price per kWh
            </label>
            <FieldShell error={errors.pricePerKWh}>
              <input
                id="aw-rate"
                className={inputClass}
                inputMode="decimal"
                value={input.pricePerKWh}
                onChange={(e) => set({ pricePerKWh: e.target.value })}
              />
            </FieldShell>
            {errors.pricePerKWh ? (
              <p className="mt-1 text-xs text-rose-600">{errors.pricePerKWh}</p>
            ) : null}
          </div>
          <div>
            <span className={labelClass}>Currency</span>
            <div className="max-w-[180px]">
              <CurrencySelect
                id="aw-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="aw-bill">
              Billing days / month
            </label>
            <FieldShell error={errors.billingDays}>
              <input
                id="aw-bill"
                className={inputClass}
                inputMode="decimal"
                value={input.billingDays}
                onChange={(e) => set({ billingDays: e.target.value })}
              />
            </FieldShell>
          </div>
          <div>
            <label className="inline-flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="accent-primary"
                checked={input.showAdvanced}
                onChange={(e) => set({ showAdvanced: e.target.checked })}
              />
              Advanced (standby + fixed charges)
            </label>
            {input.showAdvanced ? (
              <div className="mt-2">
                <label className={labelClass} htmlFor="aw-fixed">
                  Fixed monthly charge
                </label>
                <FieldShell error={errors.fixedMonthlyCharges}>
                  <input
                    id="aw-fixed"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.fixedMonthlyCharges}
                    onChange={(e) =>
                      set({ fixedMonthlyCharges: e.target.value })
                    }
                  />
                </FieldShell>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
