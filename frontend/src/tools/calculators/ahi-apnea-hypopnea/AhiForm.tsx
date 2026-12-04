'use client';

import { AhiResults } from './AhiResults';
import type { AhiFieldErrors, AhiInput, AhiResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: AhiInput;
  errors: AhiFieldErrors;
  result: AhiResult | null;
  onChange: (input: AhiInput) => void;
}

export function AhiForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        AHI = (apneas + hypopneas) ÷ hours of sleep. Counts are whole numbers;
        minutes must be 0–59. Educational sleep-study metric only.
      </p>

      <div>
        <label className={labelClass} htmlFor="ahi-apneas">
          Apneas episodes
        </label>
        <div className={shellClass}>
          <input
            id="ahi-apneas"
            className={inputClass}
            inputMode="numeric"
            value={input.apneas}
            onChange={(e) => onChange({ ...input, apneas: e.target.value })}
            aria-invalid={Boolean(errors.apneas)}
            autoComplete="off"
          />
        </div>
        {errors.apneas ? (
          <p className="mt-1 text-xs text-rose-600">{errors.apneas}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ahi-hypopneas">
          Hypopneas episodes
        </label>
        <div className={shellClass}>
          <input
            id="ahi-hypopneas"
            className={inputClass}
            inputMode="numeric"
            value={input.hypopneas}
            onChange={(e) => onChange({ ...input, hypopneas: e.target.value })}
            aria-invalid={Boolean(errors.hypopneas)}
            autoComplete="off"
          />
        </div>
        {errors.hypopneas ? (
          <p className="mt-1 text-xs text-rose-600">{errors.hypopneas}</p>
        ) : null}
      </div>

      <div>
        <span className={labelClass}>Actual sleep time</span>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="sr-only" htmlFor="ahi-sleep-hours">
              Sleep hours
            </label>
            <div className={shellClass}>
              <input
                id="ahi-sleep-hours"
                className={inputClass}
                inputMode="decimal"
                value={input.sleepHours}
                onChange={(e) =>
                  onChange({ ...input, sleepHours: e.target.value })
                }
                aria-invalid={Boolean(
                  errors.sleepHours || errors.sleepDuration
                )}
                autoComplete="off"
              />
              <span className="pr-3 text-xs text-muted-foreground">h</span>
            </div>
          </div>
          <div>
            <label className="sr-only" htmlFor="ahi-sleep-minutes">
              Sleep minutes
            </label>
            <div className={shellClass}>
              <input
                id="ahi-sleep-minutes"
                className={inputClass}
                inputMode="numeric"
                value={input.sleepMinutes}
                onChange={(e) =>
                  onChange({ ...input, sleepMinutes: e.target.value })
                }
                aria-invalid={Boolean(
                  errors.sleepMinutes || errors.sleepDuration
                )}
                autoComplete="off"
              />
              <span className="pr-3 text-xs text-muted-foreground">min</span>
            </div>
          </div>
        </div>
        {errors.sleepHours ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sleepHours}</p>
        ) : null}
        {errors.sleepMinutes ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sleepMinutes}</p>
        ) : null}
        {errors.sleepDuration ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sleepDuration}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <AhiResults result={result} />
    </div>
  );
}
