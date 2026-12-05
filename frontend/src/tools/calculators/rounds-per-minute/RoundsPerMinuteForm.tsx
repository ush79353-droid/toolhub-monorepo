'use client';

import {
  GUIDANCE_NOTE,
  TIME_UNIT_OPTIONS,
  type RpmFieldErrors,
  type RpmInput,
  type RpmResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: RpmInput;
  errors: RpmFieldErrors;
  result: RpmResult | null;
  onChange: (next: RpmInput) => void;
}

export function RoundsPerMinuteForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RpmInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="rpm-rounds">
          Number of rounds fired
        </label>
        <input
          id="rpm-rounds"
          type="text"
          inputMode="decimal"
          className={inputClass}
          placeholder="e.g. 90"
          value={input.rounds}
          onChange={(e) => set({ rounds: e.target.value })}
          aria-invalid={Boolean(errors.rounds)}
        />
        <FieldError message={errors.rounds} />
      </div>

      <div>
        <label className={labelClass} htmlFor="rpm-time">
          Time taken to fire them
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_9rem]">
          <input
            id="rpm-time"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="e.g. 1"
            value={input.time}
            onChange={(e) => set({ time: e.target.value })}
            aria-invalid={Boolean(errors.time)}
          />
          <select
            id="rpm-unit"
            className={inputClass}
            value={input.timeUnit}
            onChange={(e) => set({ timeUnit: e.target.value as TimeUnit })}
            aria-label="Time unit"
            aria-invalid={Boolean(errors.timeUnit)}
          >
            {TIME_UNIT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.time ?? errors.timeUnit} />
      </div>

      <div>
        <p className={labelClass}>Rounds per minute</p>
        {result ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Result</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.rpmDisplay}{' '}
                <span className="text-sm font-medium text-muted-foreground">
                  rounds/minute
                </span>
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {result.rounds} rounds over {result.time}{' '}
              {result.time === 1
                ? result.timeUnit.replace(/s$/, '')
                : result.timeUnit}
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter rounds and time to calculate RPM.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
