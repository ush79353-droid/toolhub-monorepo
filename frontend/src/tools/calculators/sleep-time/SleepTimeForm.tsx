'use client';

import type {
  SleepTimeFieldErrors,
  SleepTimeInput,
  SleepTimeResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

/** 15-minute steps across 24h. */
const TIME_OPTIONS: string[] = Array.from({ length: 96 }, (_, i) => {
  const total = i * 15;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
});

interface Props {
  input: SleepTimeInput;
  errors: SleepTimeFieldErrors;
  result: SleepTimeResult | null;
  onChange: (input: SleepTimeInput) => void;
}

export function SleepTimeForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Your sleeping habits and sleep cycles — pick a wake time to see bedtime
        suggestions for 3–6 average cycles (default 90 min).
      </p>

      <div>
        <label className={labelClass} htmlFor="st-latency">
          Time to fall asleep
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="st-latency"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
            inputMode="numeric"
            value={input.latencyMinutes}
            onChange={(e) =>
              onChange({ ...input, latencyMinutes: e.target.value })
            }
            aria-invalid={Boolean(errors.latencyMinutes)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">minutes</span>
        </div>
        {errors.latencyMinutes ? (
          <p className="mt-1 text-xs text-rose-600">{errors.latencyMinutes}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="st-wake">
          Target waking up time
        </label>
        <select
          id="st-wake"
          className={selectClass}
          value={input.wakeTime}
          onChange={(e) => onChange({ ...input, wakeTime: e.target.value })}
          aria-invalid={Boolean(errors.wakeTime)}
        >
          <option value="">Select</option>
          {TIME_OPTIONS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {errors.wakeTime ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wakeTime}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.customCycles}
          onChange={(e) =>
            onChange({ ...input, customCycles: e.target.checked })
          }
        />
        Enter custom sleep cycle lengths
      </label>

      {input.customCycles ? (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {input.cycleLengths.map((value, index) => (
            <div key={`st-cycle-${index}`}>
              <label className={labelClass} htmlFor={`st-cycle-${index}`}>
                Cycle {index + 1}
              </label>
              <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
                <input
                  id={`st-cycle-${index}`}
                  className="h-11 w-full bg-transparent px-3 text-sm tabular-nums outline-none"
                  inputMode="numeric"
                  value={value}
                  onChange={(e) => {
                    const next = [
                      ...input.cycleLengths,
                    ] as SleepTimeInput['cycleLengths'];
                    next[index] = e.target.value;
                    onChange({ ...input, cycleLengths: next });
                  }}
                  autoComplete="off"
                />
                <span className="pr-2 text-xs text-muted-foreground">min</span>
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {errors.cycleLengths ? (
        <p className="text-xs text-rose-600">{errors.cycleLengths}</p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-border bg-muted/25 px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Your sleeping times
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
          Waiting for result — select a target waking-up time and make sure
          fields are filled correctly.
        </p>
      )}
    </div>
  );
}
