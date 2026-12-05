'use client';

import Link from 'next/link';
import {
  CAPACITY_UNITS,
  GUIDANCE_NOTE,
  TIME_UNITS,
  type BatteryLifeInput,
  type BatteryLifeResult,
  type BlFieldErrors,
  type CapacityUnit,
  type ConsumptionMode,
  type OperatingMode,
  type TimeUnit,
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
  input: BatteryLifeInput;
  errors: BlFieldErrors;
  result: BatteryLifeResult | null;
  onChange: (next: BatteryLifeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BatteryLifeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<BatteryLifeInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className="text-xs text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/battery-capacity-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Capacity Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/battery-charge-time-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Battery Charge Time Calculator
          </Link>
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bl-cap">
          Battery capacity
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            id="bl-cap"
            className={inputClass}
            value={input.capacity}
            onChange={(e) => patch({ capacity: e.target.value })}
            inputMode="decimal"
            placeholder="5000"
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

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="bl-safe">
          Discharge safety
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="bl-safe"
            className={inputClass}
            value={input.dischargeSafety}
            onChange={(e) => patch({ dischargeSafety: e.target.value })}
            inputMode="decimal"
            placeholder="20"
          />
          <span className="text-sm text-muted-foreground">%</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Portion of nominal capacity left unused (0–100%).
        </p>
        <FieldError message={errors.dischargeSafety} />
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Find battery life for device:</p>
        <div className="flex flex-col gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bl-op"
              checked={input.operatingMode === 'continuous'}
              onChange={() =>
                patch({ operatingMode: 'continuous' as OperatingMode })
              }
              className="accent-primary"
            />
            With no sleep mode
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bl-op"
              checked={input.operatingMode === 'awake-sleep'}
              onChange={() =>
                patch({ operatingMode: 'awake-sleep' as OperatingMode })
              }
              className="accent-primary"
            />
            With awake/sleep modes
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>I know my device&apos;s…</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bl-cons"
              checked={input.consumptionMode === 'current'}
              onChange={() =>
                patch({ consumptionMode: 'current' as ConsumptionMode })
              }
              className="accent-primary"
            />
            Current draw
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bl-cons"
              checked={input.consumptionMode === 'wattage'}
              onChange={() =>
                patch({ consumptionMode: 'wattage' as ConsumptionMode })
              }
              className="accent-primary"
            />
            Wattage rating
          </label>
        </div>
      </div>

      {input.consumptionMode === 'wattage' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="bl-v">
            Battery voltage
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="bl-v"
              className={inputClass}
              value={input.batteryVoltage}
              onChange={(e) => patch({ batteryVoltage: e.target.value })}
              inputMode="decimal"
              placeholder="3.7"
            />
            <span className="text-sm text-muted-foreground">V</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Required for Wh = Ah × V when using wattage.
          </p>
          <FieldError message={errors.batteryVoltage} />
        </div>
      ) : null}

      {input.operatingMode === 'continuous' ? (
        input.consumptionMode === 'current' ? (
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="bl-ima">
              Device current draw
            </label>
            <div className="grid grid-cols-[1fr_auto] items-center gap-2">
              <input
                id="bl-ima"
                className={inputClass}
                value={input.deviceCurrentMa}
                onChange={(e) =>
                  patch({ deviceCurrentMa: e.target.value })
                }
                inputMode="decimal"
                placeholder="500"
              />
              <span className="text-sm text-muted-foreground">mA</span>
            </div>
            <FieldError message={errors.deviceCurrentMa} />
          </div>
        ) : (
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="bl-w">
              Device power consumption
            </label>
            <div className="grid grid-cols-[1fr_auto] items-center gap-2">
              <input
                id="bl-w"
                className={inputClass}
                value={input.devicePowerW}
                onChange={(e) => patch({ devicePowerW: e.target.value })}
                inputMode="decimal"
                placeholder="1.85"
              />
              <span className="text-sm text-muted-foreground">W</span>
            </div>
            <FieldError message={errors.devicePowerW} />
          </div>
        )
      ) : (
        <div className="space-y-3">
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="bl-awake-t">
              Awake time
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input
                id="bl-awake-t"
                className={inputClass}
                value={input.awakeTime}
                onChange={(e) => patch({ awakeTime: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.awakeTimeUnit}
                onChange={(e) =>
                  patch({ awakeTimeUnit: e.target.value as TimeUnit })
                }
                aria-label="Awake time unit"
              >
                {TIME_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.awakeTime} />
          </div>
          <div className={sectionClass}>
            <label className={labelClass} htmlFor="bl-sleep-t">
              Sleep time
            </label>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input
                id="bl-sleep-t"
                className={inputClass}
                value={input.sleepTime}
                onChange={(e) => patch({ sleepTime: e.target.value })}
                inputMode="decimal"
              />
              <select
                className={selectClass}
                value={input.sleepTimeUnit}
                onChange={(e) =>
                  patch({ sleepTimeUnit: e.target.value as TimeUnit })
                }
                aria-label="Sleep time unit"
              >
                {TIME_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.sleepTime} />
          </div>
          {input.consumptionMode === 'current' ? (
            <>
              <div className={sectionClass}>
                <label className={labelClass} htmlFor="bl-awake-i">
                  Awake-mode current
                </label>
                <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <input
                    id="bl-awake-i"
                    className={inputClass}
                    value={input.awakeCurrentMa}
                    onChange={(e) =>
                      patch({ awakeCurrentMa: e.target.value })
                    }
                    inputMode="decimal"
                  />
                  <span className="text-sm text-muted-foreground">mA</span>
                </div>
                <FieldError message={errors.awakeCurrentMa} />
              </div>
              <div className={sectionClass}>
                <label className={labelClass} htmlFor="bl-sleep-i">
                  Sleep-mode current
                </label>
                <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <input
                    id="bl-sleep-i"
                    className={inputClass}
                    value={input.sleepCurrentMa}
                    onChange={(e) =>
                      patch({ sleepCurrentMa: e.target.value })
                    }
                    inputMode="decimal"
                  />
                  <span className="text-sm text-muted-foreground">mA</span>
                </div>
                <FieldError message={errors.sleepCurrentMa} />
              </div>
            </>
          ) : (
            <>
              <div className={sectionClass}>
                <label className={labelClass} htmlFor="bl-awake-p">
                  Awake-mode power
                </label>
                <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <input
                    id="bl-awake-p"
                    className={inputClass}
                    value={input.awakePowerW}
                    onChange={(e) =>
                      patch({ awakePowerW: e.target.value })
                    }
                    inputMode="decimal"
                  />
                  <span className="text-sm text-muted-foreground">W</span>
                </div>
                <FieldError message={errors.awakePowerW} />
              </div>
              <div className={sectionClass}>
                <label className={labelClass} htmlFor="bl-sleep-p">
                  Sleep-mode power
                </label>
                <div className="grid grid-cols-[1fr_auto] items-center gap-2">
                  <input
                    id="bl-sleep-p"
                    className={inputClass}
                    value={input.sleepPowerW}
                    onChange={(e) =>
                      patch({ sleepPowerW: e.target.value })
                    }
                    inputMode="decimal"
                  />
                  <span className="text-sm text-muted-foreground">W</span>
                </div>
                <FieldError message={errors.sleepPowerW} />
              </div>
            </>
          )}
        </div>
      )}

      <div className={outClass}>
        <label className={labelClass} htmlFor="bl-life">
          Battery life
        </label>
        <input
          id="bl-life"
          className={resultInputClass}
          value={result?.lifeFormatted ?? ''}
          readOnly
          disabled
        />
        {result ? (
          <div className="mt-3 space-y-1 text-xs text-muted-foreground">
            <p>{result.explanation}</p>
            <p>
              Capacity {result.capacityMah} mAh · Usable{' '}
              {result.usableCapacityMah} mAh · Safety{' '}
              {result.dischargeSafetyPercent}%
            </p>
            {result.averageCurrentMa != null ? (
              <p>Average current: {result.averageCurrentMa} mA</p>
            ) : null}
            {result.averagePowerW != null ? (
              <p>Average power: {result.averagePowerW} W</p>
            ) : null}
            {result.usableEnergyWh != null ? (
              <p>Usable energy: {result.usableEnergyWh} Wh</p>
            ) : null}
            <p className="tabular-nums">
              Exact hours: {Number(result.lifeHours.toPrecision(8))}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
