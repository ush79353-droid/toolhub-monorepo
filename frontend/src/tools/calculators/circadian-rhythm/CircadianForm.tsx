'use client';

import type {
  CircadianFieldErrors,
  CircadianInput,
  CircadianResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: CircadianInput;
  errors: CircadianFieldErrors;
  result: CircadianResult | null;
  onChange: (input: CircadianInput) => void;
}

export function CircadianForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Sleep-timing estimate from a target wake time (default 90-minute cycles,
        15-minute latency). Not a circadian-phase measurement.
      </p>

      <div>
        <label className={labelClass} htmlFor="circadian-latency">
          Time to fall asleep
        </label>
        <div className={shellClass}>
          <input
            id="circadian-latency"
            className={inputClass}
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
        <label className={labelClass} htmlFor="circadian-wake">
          Waking up time
        </label>
        <div className={shellClass}>
          <input
            id="circadian-wake"
            className={inputClass}
            inputMode="numeric"
            placeholder="HH:MM"
            value={input.wakeTime}
            onChange={(e) => onChange({ ...input, wakeTime: e.target.value })}
            aria-invalid={Boolean(errors.wakeTime)}
            autoComplete="off"
          />
        </div>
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
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {input.cycleLengths.map((len, i) => (
            <div key={i}>
              <label className="sr-only" htmlFor={`circadian-cycle-${i}`}>
                Cycle {i + 1} minutes
              </label>
              <div className={shellClass}>
                <input
                  id={`circadian-cycle-${i}`}
                  className={inputClass}
                  inputMode="numeric"
                  value={len}
                  onChange={(e) => {
                    const next = [...input.cycleLengths] as CircadianInput['cycleLengths'];
                    next[i] = e.target.value;
                    onChange({ ...input, cycleLengths: next });
                  }}
                  autoComplete="off"
                />
              </div>
            </div>
          ))}
        </div>
      ) : null}
      {errors.cycleLengths ? (
        <p className="text-xs text-rose-600">{errors.cycleLengths}</p>
      ) : null}

      {result ? (
        <div className="space-y-2 rounded-xl border border-border bg-muted/20 px-4 py-3">
          <p className="text-sm font-semibold text-accent">Your sleeping times</p>
          <p className="text-xs text-muted-foreground">
            Suggested bedtimes for complete cycles before{' '}
            <span className="tabular-nums">{input.wakeTime}</span>:
          </p>
          <ul className="space-y-1.5 text-sm text-accent">
            {result.bedtimeSuggestions.map((s) => (
              <li key={s.cycles} className="flex justify-between gap-2">
                <span>
                  {s.cycles} cycles · {s.sleepMinutes} min sleep
                </span>
                <span className="tabular-nums font-semibold">
                  {s.bedtimeLabel}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter a wake-up time (HH:MM) to see suggested bedtimes.
        </p>
      )}
    </div>
  );
}
