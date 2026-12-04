'use client';

import type {
  SleepCycleFieldErrors,
  SleepCycleInput,
  SleepCycleResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: SleepCycleInput;
  errors: SleepCycleFieldErrors;
  result: SleepCycleResult | null;
  onChange: (input: SleepCycleInput) => void;
}

export function SleepCycleForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Average cycle schedule (default 90 min). Enter a wake time for bedtime
        suggestions, or a bedtime for wake suggestions.
      </p>

      <div>
        <label className={labelClass} htmlFor="sc-mode">
          Calculate
        </label>
        <select
          id="sc-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) =>
            onChange({
              ...input,
              mode: e.target.value as SleepCycleInput['mode'],
              clockTime: '',
            })
          }
        >
          <option value="wake">Bedtimes from waking-up time</option>
          <option value="bedtime">Wake times from bedtime</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="sc-clock">
          {input.mode === 'wake' ? 'Waking up time' : 'Bedtime'}
        </label>
        <input
          id="sc-clock"
          className={inputClass}
          value={input.clockTime}
          placeholder="HH:MM"
          onChange={(e) => onChange({ ...input, clockTime: e.target.value })}
          aria-invalid={Boolean(errors.clockTime)}
          autoComplete="off"
        />
        {errors.clockTime ? (
          <p className="mt-1 text-xs text-rose-600">{errors.clockTime}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="sc-latency">
          Time to fall asleep
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="sc-latency"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
            inputMode="numeric"
            value={input.latencyMinutes}
            onChange={(e) =>
              onChange({ ...input, latencyMinutes: e.target.value })
            }
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">min</span>
        </div>
        {errors.latencyMinutes ? (
          <p className="mt-1 text-xs text-rose-600">{errors.latencyMinutes}</p>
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
        Custom cycle length
      </label>

      {input.customLengths ? (
        <div>
          <label className={labelClass} htmlFor="sc-len">
            Cycle length
          </label>
          <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
            <input
              id="sc-len"
              className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
              inputMode="numeric"
              value={input.cycleLengthMinutes}
              onChange={(e) =>
                onChange({ ...input, cycleLengthMinutes: e.target.value })
              }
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
          <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {result.mode === 'wake'
                ? 'Your sleeping times (bedtimes)'
                : 'Your wake-up times'}
            </p>
            <ul className="mt-2 space-y-1 text-sm tabular-nums text-accent">
              {result.suggestions.map((s) => (
                <li key={s.cycles}>
                  {s.cycles} cycles ({s.sleepMinutes} min sleep):{' '}
                  <span className="font-semibold">{s.timeLabel}</span>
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
          Enter a target time to see 3–6 cycle suggestions.
        </p>
      )}
    </div>
  );
}
