'use client';

import {
  CURRENCY_DENOMINATION_NOTE,
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  formatElectricityCost,
  formatEnergyConsumption,
  formatPowerValue,
} from './calculation';
import {
  APPLIANCE_BY_ID,
  APPLIANCE_PRESETS,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  POWER_UNIT_LABEL,
  USAGE_PERIOD_LABEL,
  createDefaultRow,
  type ApplianceId,
  type ElectricityApplianceRow,
  type ElectricityFieldErrors,
  type ElectricityInput,
  type ElectricityResult,
  type PowerUnit,
  type UsagePeriod,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-accent';
const btnPrimary =
  'inline-flex h-11 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:opacity-95';
const btnSecondary =
  'inline-flex h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/40';

interface Props {
  input: ElectricityInput;
  errors: ElectricityFieldErrors;
  result: ElectricityResult | null;
  onChange: (next: ElectricityInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function ElectricityForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<ElectricityInput>) =>
    onChange({ ...input, ...patch });

  const selectAppliance = (applianceId: ApplianceId) => {
    const preset = APPLIANCE_BY_ID[applianceId];
    set({
      applianceId,
      power: String(preset.typicalW),
      powerUnit: 'W',
    });
  };

  const updateRow = (
    id: string,
    patch: Partial<ElectricityApplianceRow>,
  ) => {
    set({
      rows: input.rows.map((row) =>
        row.id === id ? { ...row, ...patch } : row,
      ),
    });
  };

  const selectRowAppliance = (id: string, applianceId: ApplianceId) => {
    const preset = APPLIANCE_BY_ID[applianceId];
    updateRow(id, {
      applianceId,
      power: String(preset.typicalW),
      powerUnit: 'W',
      customName: applianceId === 'custom' ? '' : '',
    });
  };

  const addRow = () => {
    set({ rows: [...input.rows, createDefaultRow()] });
  };

  const removeRow = (id: string) => {
    if (input.rows.length <= 1) return;
    set({ rows: input.rows.filter((r) => r.id !== id) });
  };

  const money = (n: number) =>
    result
      ? formatElectricityCost(n, result.currency)
      : formatCurrencyValue(n, input.currency);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
      <div className={bannerClass} role="note">
        Adjust power and hours to match your household. Appliance defaults are
        approximate ranges, not nameplate guarantees.
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={`h-10 rounded-lg border px-3 text-sm font-medium ${
            input.mode === 'basic'
              ? 'border-accent bg-accent/10 text-accent'
              : 'border-border bg-white text-muted-foreground'
          }`}
          onClick={() => set({ mode: 'basic' })}
        >
          Single appliance
        </button>
        <button
          type="button"
          className={`h-10 rounded-lg border px-3 text-sm font-medium ${
            input.mode === 'multi'
              ? 'border-accent bg-accent/10 text-accent'
              : 'border-border bg-white text-muted-foreground'
          }`}
          onClick={() => set({ mode: 'multi' })}
        >
          Compare appliances
        </button>
      </div>

      <div>
        <label className={labelClass} htmlFor="el-currency">
          Currency
        </label>
        <CurrencySelect
          id="el-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          {CURRENCY_DENOMINATION_NOTE}
        </p>
      </div>

      {input.mode === 'basic' ? (
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="el-appliance">
                Typical appliance
              </label>
              <select
                id="el-appliance"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
                value={input.applianceId}
                onChange={(e) =>
                  selectAppliance(e.target.value as ApplianceId)
                }
              >
                {APPLIANCE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                    {p.id !== 'custom'
                      ? ` (~${p.minW}–${p.maxW} W)`
                      : ''}
                  </option>
                ))}
              </select>
              {input.applianceId !== 'custom' ? (
                <p className="mt-1 text-xs text-muted-foreground">
                  Reference range {APPLIANCE_BY_ID[input.applianceId].minW}–
                  {APPLIANCE_BY_ID[input.applianceId].maxW} W (approx.). You can
                  edit power below.
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="el-power">
                Appliance power
              </label>
              <div className={shellClass}>
                <input
                  id="el-power"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.power}
                  onChange={(e) => set({ power: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Power unit"
                  value={input.powerUnit}
                  onChange={(e) =>
                    set({ powerUnit: e.target.value as PowerUnit })
                  }
                >
                  {(Object.keys(POWER_UNIT_LABEL) as PowerUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {POWER_UNIT_LABEL[u]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.power ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.power}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="el-pct">
                Use/run at
              </label>
              <div className={shellClass}>
                <input
                  id="el-pct"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.usagePercent}
                  onChange={(e) => set({ usagePercent: e.target.value })}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  % capacity
                </span>
              </div>
              {errors.usagePercent ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.usagePercent}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted-foreground">0–100%</p>
              )}
            </div>

            <div>
              <label className={labelClass} htmlFor="el-usage">
                Usage
              </label>
              <div className={shellClass}>
                <input
                  id="el-usage"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.usageAmount}
                  onChange={(e) => set({ usageAmount: e.target.value })}
                  autoComplete="off"
                />
                <select
                  className="h-11 max-w-[10rem] shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
                  aria-label="Usage period"
                  value={input.usagePeriod}
                  onChange={(e) =>
                    set({ usagePeriod: e.target.value as UsagePeriod })
                  }
                >
                  {(Object.keys(USAGE_PERIOD_LABEL) as UsagePeriod[]).map(
                    (u) => (
                      <option key={u} value={u}>
                        {USAGE_PERIOD_LABEL[u]}
                      </option>
                    ),
                  )}
                </select>
              </div>
              {errors.usageAmount ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.usageAmount}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="el-price">
                Electricity price
              </label>
              <div className={shellClass}>
                <input
                  id="el-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerKwh}
                  onChange={(e) => set({ pricePerKwh: e.target.value })}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  per kWh
                </span>
              </div>
              {errors.pricePerKwh ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.pricePerKwh}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            Advanced comparison mode — each appliance keeps its own power,
            usage, and tariff. Totals combine all rows.
          </p>
          {input.rows.map((row, index) => (
            <div key={row.id} className={sectionClass}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-accent">
                  Appliance {index + 1}
                </h3>
                <button
                  type="button"
                  className="text-xs font-medium text-destructive disabled:opacity-40"
                  disabled={input.rows.length <= 1}
                  onClick={() => removeRow(row.id)}
                >
                  Remove
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className={labelClass} htmlFor={`el-a-${row.id}`}>
                    Typical appliance
                  </label>
                  <select
                    id={`el-a-${row.id}`}
                    className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm"
                    value={row.applianceId}
                    onChange={(e) =>
                      selectRowAppliance(
                        row.id,
                        e.target.value as ApplianceId,
                      )
                    }
                  >
                    {APPLIANCE_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                {row.applianceId === 'custom' ? (
                  <div className="sm:col-span-2">
                    <label className={labelClass} htmlFor={`el-n-${row.id}`}>
                      Name (optional)
                    </label>
                    <input
                      id={`el-n-${row.id}`}
                      className="h-11 w-full rounded-lg border border-border px-3 text-sm"
                      value={row.customName}
                      onChange={(e) =>
                        updateRow(row.id, { customName: e.target.value })
                      }
                    />
                  </div>
                ) : null}
                <div>
                  <label className={labelClass} htmlFor={`el-p-${row.id}`}>
                    Power
                  </label>
                  <div className={shellClass}>
                    <input
                      id={`el-p-${row.id}`}
                      className={inputClass}
                      inputMode="decimal"
                      value={row.power}
                      onChange={(e) =>
                        updateRow(row.id, { power: e.target.value })
                      }
                    />
                    <select
                      className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs"
                      value={row.powerUnit}
                      onChange={(e) =>
                        updateRow(row.id, {
                          powerUnit: e.target.value as PowerUnit,
                        })
                      }
                    >
                      {(Object.keys(POWER_UNIT_LABEL) as PowerUnit[]).map(
                        (u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass} htmlFor={`el-c-${row.id}`}>
                    Capacity %
                  </label>
                  <input
                    id={`el-c-${row.id}`}
                    className="h-11 w-full rounded-lg border border-border px-3 text-sm"
                    inputMode="decimal"
                    value={row.usagePercent}
                    onChange={(e) =>
                      updateRow(row.id, { usagePercent: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor={`el-u-${row.id}`}>
                    Usage
                  </label>
                  <div className={shellClass}>
                    <input
                      id={`el-u-${row.id}`}
                      className={inputClass}
                      inputMode="decimal"
                      value={row.usageAmount}
                      onChange={(e) =>
                        updateRow(row.id, { usageAmount: e.target.value })
                      }
                    />
                    <select
                      className="h-11 max-w-[9rem] shrink-0 border-l border-border bg-transparent px-1 text-[10px]"
                      value={row.usagePeriod}
                      onChange={(e) =>
                        updateRow(row.id, {
                          usagePeriod: e.target.value as UsagePeriod,
                        })
                      }
                    >
                      {(Object.keys(USAGE_PERIOD_LABEL) as UsagePeriod[]).map(
                        (u) => (
                          <option key={u} value={u}>
                            {USAGE_PERIOD_LABEL[u]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass} htmlFor={`el-r-${row.id}`}>
                    Price / kWh
                  </label>
                  <input
                    id={`el-r-${row.id}`}
                    className="h-11 w-full rounded-lg border border-border px-3 text-sm"
                    inputMode="decimal"
                    value={row.pricePerKwh}
                    onChange={(e) =>
                      updateRow(row.id, { pricePerKwh: e.target.value })
                    }
                  />
                </div>
              </div>
              {errors.rows?.[row.id] ? (
                <p className="mt-2 text-xs text-destructive" role="alert">
                  {errors.rows[row.id]}
                </p>
              ) : null}
            </div>
          ))}
          <button type="button" className={btnSecondary} onClick={addRow}>
            Add appliance
          </button>
        </div>
      )}

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnPrimary} onClick={onCalculate}>
          Calculate
        </button>
        <button type="button" className={btnSecondary} onClick={onClear}>
          Clear
        </button>
      </div>

      {result ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-900/70">
              Estimated monthly cost
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {money(result.totals.monthlyCost)}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatEnergyConsumption(result.totals.monthlyKwh)} kWh / month
              · {result.assumptionsNote}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {(
              [
                ['Daily', result.totals.dailyKwh, result.totals.dailyCost],
                ['Weekly', result.totals.weeklyKwh, result.totals.weeklyCost],
                ['Annual', result.totals.annualKwh, result.totals.annualCost],
              ] as const
            ).map(([label, kwh, cost]) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-white px-3 py-3"
              >
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
                  {money(cost)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatEnergyConsumption(kwh)} kWh
                </p>
              </div>
            ))}
          </div>

          {result.items.map((item) => (
            <div
              key={`${item.applianceLabel}-${item.formulaText.slice(0, 24)}`}
              className={sectionClass}
            >
              <p className="text-sm font-semibold text-accent">
                {item.applianceLabel}
              </p>
              <dl className="mt-2 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-muted-foreground">Rated</dt>
                  <dd className="font-medium tabular-nums">
                    {formatPowerValue(item.ratedPowerW)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Effective</dt>
                  <dd className="font-medium tabular-nums">
                    {formatPowerValue(item.effectivePowerW)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Hours/day</dt>
                  <dd className="font-medium tabular-nums">
                    {formatEnergyConsumption(item.hoursPerDay)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Capacity</dt>
                  <dd className="font-medium tabular-nums">
                    {item.usagePercent}%
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Tariff</dt>
                  <dd className="font-medium tabular-nums">
                    {money(item.pricePerKwh)}/kWh
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Monthly</dt>
                  <dd className="font-medium tabular-nums">
                    {money(item.monthlyCost)}
                  </dd>
                </div>
              </dl>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-white px-3 py-2 font-mono text-[11px] text-accent">
                {item.formulaText}
              </pre>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">{EMPTY_RESULT_MESSAGE}</p>
      )}
    </div>
  );
}
