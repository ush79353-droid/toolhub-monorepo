'use client';

import type { ReactNode } from 'react';
import {
  CAPACITY_UNITS,
  CURRENT_UNITS,
  ENERGY_UNITS,
  EXAMPLE_PRESETS,
  GUIDANCE_NOTE,
  VOLTAGE_UNITS,
  type BatteryCapacityInput,
  type BatteryCapacityResult,
  type BcFieldErrors,
  type CapacityUnit,
  type CurrentUnit,
  type EnergyUnit,
  type VoltageUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BatteryCapacityInput;
  errors: BcFieldErrors;
  result: BatteryCapacityResult | null;
  onChange: (next: BatteryCapacityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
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
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function BatteryCapacityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<BatteryCapacityInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bc-v">
          Voltage
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            id="bc-v"
            className={inputClass}
            value={input.voltage}
            onChange={(e) => patch({ voltage: e.target.value })}
            inputMode="decimal"
            placeholder="12"
          />
          <select
            className={selectClass}
            value={input.voltageUnit}
            onChange={(e) =>
              patch({ voltageUnit: e.target.value as VoltageUnit })
            }
            aria-label="Voltage unit"
          >
            {VOLTAGE_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.voltage} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bc-q">
          Battery capacity
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            id="bc-q"
            className={inputClass}
            value={input.capacity}
            onChange={(e) => patch({ capacity: e.target.value })}
            inputMode="decimal"
            placeholder="100"
          />
          <select
            className={selectClass}
            value={input.capacityUnit}
            onChange={(e) =>
              patch({ capacityUnit: e.target.value as CapacityUnit })
            }
            aria-label="Capacity unit"
          >
            {CAPACITY_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.capacity} />
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label className={labelClass} htmlFor="bc-e">
            Stored energy
          </label>
          <select
            className={selectClass}
            value={input.energyUnit}
            onChange={(e) =>
              patch({ energyUnit: e.target.value as EnergyUnit })
            }
            aria-label="Energy unit"
          >
            {ENERGY_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <input
          id="bc-e"
          className={resultInputClass}
          value={result?.displayEnergyText ?? ''}
          readOnly
          disabled
        />
        <p className="mt-1 text-xs text-muted-foreground">
          E (Wh) = V × Q (Ah)
        </p>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Examples</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PRESETS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-medium text-accent hover:bg-muted/40"
              onClick={() =>
                patch({
                  voltage: ex.voltage,
                  voltageUnit: ex.voltageUnit,
                  capacity: ex.capacity,
                  capacityUnit: ex.capacityUnit,
                })
              }
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <Accordion
        title="Other battery parameters"
        open={input.otherOpen}
        onToggle={() => patch({ otherOpen: !input.otherOpen })}
      >
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            Optional estimates. Leave a field empty to skip that metric.
          </p>

          <div>
            <label className={labelClass} htmlFor="bc-i">
              Current (for C-rate)
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input
                id="bc-i"
                className={inputClass}
                value={input.current}
                onChange={(e) => patch({ current: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.currentUnit}
                onChange={(e) =>
                  patch({ currentUnit: e.target.value as CurrentUnit })
                }
                aria-label="Current unit"
              >
                {CURRENT_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.current} />
            {result?.cRate != null ? (
              <p className="mt-1 text-sm text-accent">
                C-rate:{' '}
                <span className="font-semibold tabular-nums">
                  {result.cRate}C
                </span>
              </p>
            ) : null}
          </div>

          <div>
            <label className={labelClass} htmlFor="bc-crate">
              C-rate (for discharge current)
            </label>
            <input
              id="bc-crate"
              className={inputClass}
              value={input.cRate}
              onChange={(e) => patch({ cRate: e.target.value })}
              inputMode="decimal"
              placeholder="0.5"
            />
            <FieldError message={errors.cRate} />
            {result?.dischargeCurrentA != null ? (
              <p className="mt-1 text-sm text-accent">
                Discharge current:{' '}
                <span className="font-semibold tabular-nums">
                  {result.dischargeCurrentA} A
                </span>
              </p>
            ) : null}
          </div>

          <div className="rounded-lg border border-border bg-white p-3 space-y-2">
            <p className="text-[13px] font-semibold text-accent">
              Charging time
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="bc-cci">
                  Charging current
                </label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <input
                    id="bc-cci"
                    className={inputClass}
                    value={input.chargeCurrent}
                    onChange={(e) =>
                      patch({ chargeCurrent: e.target.value })
                    }
                    inputMode="decimal"
                  />
                  <select
                    className={selectClass}
                    value={input.chargeCurrentUnit}
                    onChange={(e) =>
                      patch({
                        chargeCurrentUnit: e.target.value as CurrentUnit,
                      })
                    }
                    aria-label="Charge current unit"
                  >
                    {CURRENT_UNITS.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>
                <FieldError message={errors.chargeCurrent} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bc-eff">
                  Efficiency (%)
                </label>
                <input
                  id="bc-eff"
                  className={inputClass}
                  value={input.efficiency}
                  onChange={(e) => patch({ efficiency: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.efficiency} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bc-isoc">
                  Initial SOC (%)
                </label>
                <input
                  id="bc-isoc"
                  className={inputClass}
                  value={input.initialSoc}
                  onChange={(e) => patch({ initialSoc: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.initialSoc} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bc-tsoc">
                  Target SOC (%)
                </label>
                <input
                  id="bc-tsoc"
                  className={inputClass}
                  value={input.targetSoc}
                  onChange={(e) => patch({ targetSoc: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.targetSoc} />
              </div>
            </div>
            {result?.chargingTimeText ? (
              <p className="text-sm text-accent">
                Estimated charge time:{' '}
                <span className="font-semibold">
                  {result.chargingTimeText}
                </span>
                {result.chargingTimeHours != null ? (
                  <span className="text-xs text-muted-foreground">
                    {' '}
                    ({Number(result.chargingTimeHours.toPrecision(6))} h)
                  </span>
                ) : null}
              </p>
            ) : null}
          </div>

          <div className="rounded-lg border border-border bg-white p-3 space-y-2">
            <p className="text-[13px] font-semibold text-accent">
              Discharge time / runtime
            </p>
            <div>
              <label className={labelClass} htmlFor="bc-dod">
                Depth of discharge (%)
              </label>
              <input
                id="bc-dod"
                className={inputClass}
                value={input.depthOfDischarge}
                onChange={(e) =>
                  patch({ depthOfDischarge: e.target.value })
                }
                inputMode="decimal"
              />
              <FieldError message={errors.depthOfDischarge} />
            </div>
            <div>
              <label className={labelClass} htmlFor="bc-di">
                Discharge current
              </label>
              <div className="grid grid-cols-[1fr_auto] gap-2">
                <input
                  id="bc-di"
                  className={inputClass}
                  value={input.dischargeCurrent}
                  onChange={(e) =>
                    patch({ dischargeCurrent: e.target.value })
                  }
                  inputMode="decimal"
                />
                <select
                  className={selectClass}
                  value={input.dischargeCurrentUnit}
                  onChange={(e) =>
                    patch({
                      dischargeCurrentUnit: e.target.value as CurrentUnit,
                    })
                  }
                  aria-label="Discharge current unit"
                >
                  {CURRENT_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.dischargeCurrent} />
              {result?.dischargeTimeText ? (
                <p className="mt-1 text-sm text-accent">
                  Discharge time:{' '}
                  <span className="font-semibold">
                    {result.dischargeTimeText}
                  </span>
                </p>
              ) : null}
            </div>

            <div>
              <p className={labelClass}>Runtime mode</p>
              <div className="mb-2 flex flex-wrap gap-4">
                <label className="flex items-center gap-2 text-sm text-accent">
                  <input
                    type="radio"
                    name="bc-rt"
                    checked={input.runtimeMode === 'current'}
                    onChange={() => patch({ runtimeMode: 'current' })}
                  />
                  Load current
                </label>
                <label className="flex items-center gap-2 text-sm text-accent">
                  <input
                    type="radio"
                    name="bc-rt"
                    checked={input.runtimeMode === 'power'}
                    onChange={() => patch({ runtimeMode: 'power' })}
                  />
                  Load power
                </label>
              </div>
              {input.runtimeMode === 'current' ? (
                <div>
                  <label className={labelClass} htmlFor="bc-li">
                    Load current
                  </label>
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <input
                      id="bc-li"
                      className={inputClass}
                      value={input.loadCurrent}
                      onChange={(e) =>
                        patch({ loadCurrent: e.target.value })
                      }
                      inputMode="decimal"
                    />
                    <select
                      className={selectClass}
                      value={input.loadCurrentUnit}
                      onChange={(e) =>
                        patch({
                          loadCurrentUnit: e.target.value as CurrentUnit,
                        })
                      }
                      aria-label="Load current unit"
                    >
                      {CURRENT_UNITS.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                  <FieldError message={errors.loadCurrent} />
                </div>
              ) : (
                <div>
                  <label className={labelClass} htmlFor="bc-lp">
                    Load power (W)
                  </label>
                  <input
                    id="bc-lp"
                    className={inputClass}
                    value={input.loadPower}
                    onChange={(e) => patch({ loadPower: e.target.value })}
                    inputMode="decimal"
                  />
                  <FieldError message={errors.loadPower} />
                </div>
              )}
              {result?.runtimeText ? (
                <p className="mt-2 text-sm text-accent">
                  Estimated runtime:{' '}
                  <span className="font-semibold">
                    {result.runtimeText}
                  </span>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </Accordion>
    </div>
  );
}
