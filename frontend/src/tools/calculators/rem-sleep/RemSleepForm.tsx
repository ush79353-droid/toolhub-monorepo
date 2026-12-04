'use client';

import type {
  RemSleepFieldErrors,
  RemSleepInput,
  RemSleepResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: RemSleepInput;
  errors: RemSleepFieldErrors;
  result: RemSleepResult | null;
  onChange: (input: RemSleepInput) => void;
}

export function RemSleepForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Average-cycle schedule: onset = bedtime + latency; illustrative REM-end
        markers every cycle length (default 90 min). Not a PSG prediction.
      </p>

      <div>
        <label className={labelClass} htmlFor="rem-bedtime">
          Sleeping time
        </label>
        <input
          id="rem-bedtime"
          className={inputClass}
          value={input.bedtime}
          placeholder="23:00"
          onChange={(e) => onChange({ ...input, bedtime: e.target.value })}
          aria-invalid={Boolean(errors.bedtime)}
          autoComplete="off"
        />
        {errors.bedtime ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bedtime}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="rem-latency">
          Time to fall asleep
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="rem-latency"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
            inputMode="numeric"
            value={input.latencyMinutes}
            onChange={(e) =>
              onChange({ ...input, latencyMinutes: e.target.value })
            }
            aria-invalid={Boolean(errors.latencyMinutes)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">min</span>
        </div>
        {errors.latencyMinutes ? (
          <p className="mt-1 text-xs text-rose-600">{errors.latencyMinutes}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="rem-cycles">
          Number of sleep cycles
        </label>
        <input
          id="rem-cycles"
          className={inputClass}
          inputMode="numeric"
          value={input.cycleCount}
          onChange={(e) => onChange({ ...input, cycleCount: e.target.value })}
          aria-invalid={Boolean(errors.cycleCount)}
          autoComplete="off"
        />
        {errors.cycleCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.cycleCount}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.customLengths}
          onChange={(e) =>
            onChange({ ...input, customLengths: e.target.checked })
          }
        />
        Enter custom sleep cycle length
      </label>

      {input.customLengths ? (
        <div>
          <label className={labelClass} htmlFor="rem-len">
            Cycle length
          </label>
          <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
            <input
              id="rem-len"
              className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
              inputMode="numeric"
              value={input.cycleLengthMinutes}
              onChange={(e) =>
                onChange({ ...input, cycleLengthMinutes: e.target.value })
              }
              aria-invalid={Boolean(errors.cycleLengthMinutes)}
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">min</span>
          </div>
          {errors.cycleLengthMinutes ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.cycleLengthMinutes}
            </p>
          ) : null}
        </div>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Your wake-up time
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
              {result.wakeLabel}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Sleep onset {result.sleepOnsetLabel} ·{' '}
              {result.totalSleepMinutes} min sleep
            </p>
          </div>
          <div className="rounded-xl border border-border px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Illustrative REM-end times
            </p>
            <ul className="mt-2 space-y-1 text-sm tabular-nums text-accent">
              {result.remEndLabels.map((t, i) => (
                <li key={`${t}-${i}`}>
                  Cycle {i + 1}: {t}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter bedtime, latency, and cycle count to see wake and REM markers.
        </p>
      )}
    </div>
  );
}
