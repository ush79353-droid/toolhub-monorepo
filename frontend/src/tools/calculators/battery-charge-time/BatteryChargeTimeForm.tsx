'use client';

import {
  BATTERY_TYPE_OPTIONS,
  type BatteryChargeTimeFieldErrors,
  type BatteryChargeTimeInput,
  type BatteryChargeTimeResult,
  type BatteryType,
  type CapacityUnit,
  type CurrentUnit,
  type TimeDisplayUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: BatteryChargeTimeInput;
  errors: BatteryChargeTimeFieldErrors;
  result: BatteryChargeTimeResult | null;
  onChange: (next: BatteryChargeTimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BatteryChargeTimeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BatteryChargeTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Battery charge time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Estimate remaining charge time from capacity, current, SOC, and
            chemistry.
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}

        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="bct-cap">
                Battery capacity
              </label>
              <div className="flex gap-2">
                <input
                  id="bct-cap"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.batteryCapacity}
                  onChange={(e) => set({ batteryCapacity: e.target.value })}
                  aria-invalid={Boolean(errors.batteryCapacity)}
                />
                <select
                  className={`${inputClass} max-w-[5.5rem]`}
                  value={input.capacityUnit}
                  aria-label="Capacity unit"
                  onChange={(e) =>
                    set({ capacityUnit: e.target.value as CapacityUnit })
                  }
                >
                  <option value="Ah">Ah</option>
                  <option value="mAh">mAh</option>
                </select>
              </div>
              <FieldError message={errors.batteryCapacity} />
            </div>

            <div>
              <label className={labelClass} htmlFor="bct-cur">
                Charging current
              </label>
              <div className="flex gap-2">
                <input
                  id="bct-cur"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.chargingCurrent}
                  onChange={(e) => set({ chargingCurrent: e.target.value })}
                  aria-invalid={Boolean(errors.chargingCurrent)}
                />
                <select
                  className={`${inputClass} max-w-[5.5rem]`}
                  value={input.currentUnit}
                  aria-label="Current unit"
                  onChange={(e) =>
                    set({ currentUnit: e.target.value as CurrentUnit })
                  }
                >
                  <option value="A">A</option>
                  <option value="mA">mA</option>
                </select>
              </div>
              <FieldError message={errors.chargingCurrent} />
            </div>

            <div>
              <label className={labelClass} htmlFor="bct-soc">
                Current state of charge (SOC) [%]
              </label>
              <input
                id="bct-soc"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.stateOfCharge}
                onChange={(e) => set({ stateOfCharge: e.target.value })}
                aria-invalid={Boolean(errors.stateOfCharge)}
              />
              <FieldError message={errors.stateOfCharge} />
            </div>

            <div>
              <label className={labelClass} htmlFor="bct-type">
                Battery type
              </label>
              <select
                id="bct-type"
                className={inputClass}
                value={input.batteryType}
                onChange={(e) =>
                  set({ batteryType: e.target.value as BatteryType })
                }
              >
                {BATTERY_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass} htmlFor="bct-time">
                Charging time
              </label>
              <div className="flex gap-2">
                <input
                  id="bct-time"
                  type="text"
                  className={outputClass}
                  value={result?.formattedTime ?? ''}
                  placeholder="—"
                  readOnly
                  tabIndex={0}
                />
                <select
                  className={`${inputClass} max-w-[10.5rem]`}
                  value={input.timeDisplayUnit}
                  aria-label="Time display unit"
                  onChange={(e) =>
                    set({
                      timeDisplayUnit: e.target.value as TimeDisplayUnit,
                    })
                  }
                >
                  <option value="hours-and-minutes">hrs + min</option>
                  <option value="hours">hours</option>
                  <option value="minutes">minutes</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
          role="note"
        >
          Estimated charging time is based on battery capacity, charging
          current, current charge level, and assumed charging efficiency.
          Actual charging time may vary depending on the charger, battery
          condition, temperature, and charging profile.
        </div>

        {result ? (
          <ul className="space-y-1 text-xs text-muted-foreground sm:text-sm">
            {result.secondaryLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{result.modelNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
