'use client';

import type {
  CountdownFieldErrors,
  CountdownInput,
  CountdownResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: CountdownInput;
  errors: CountdownFieldErrors;
  result: CountdownResult | null;
  onChange: (next: CountdownInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Unit({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-2 py-3 text-center shadow-sm">
      <p className="text-2xl font-semibold tabular-nums text-primary sm:text-3xl">
        {value}
      </p>
      <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  );
}

export function CountdownForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="cd-from">
          From
        </label>
        <input
          id="cd-from"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.fromIsoLocal}
          onChange={(e) => set({ fromIsoLocal: e.target.value })}
          aria-invalid={Boolean(errors.fromIsoLocal)}
        />
        <FieldError message={errors.fromIsoLocal} />
      </div>

      <div>
        <label className={labelClass} htmlFor="cd-to">
          To
        </label>
        <input
          id="cd-to"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.toIsoLocal}
          onChange={(e) => set({ toIsoLocal: e.target.value })}
          aria-invalid={Boolean(errors.toIsoLocal)}
          placeholder="MM/DD/YYYY hh:mm am"
        />
        <FieldError message={errors.toIsoLocal} />
        <p className="mt-1 text-xs text-muted-foreground">
          Choose a target date and time on or after From.
        </p>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Countdown</p>
        {result ? (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Unit
                label="Days"
                value={result.days.toLocaleString('en-US')}
              />
              <Unit
                label="Hours"
                value={String(result.hours).padStart(2, '0')}
              />
              <Unit
                label="Minutes"
                value={String(result.minutes).padStart(2, '0')}
              />
              <Unit
                label="Seconds"
                value={String(result.seconds).padStart(2, '0')}
              />
            </div>
            <dl className="mt-3 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
              <div>
                <dt className="inline">Total hours: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.totalHours.toLocaleString('en-US', {
                    maximumFractionDigits: 4,
                  })}
                </dd>
              </div>
              <div>
                <dt className="inline">Total minutes: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.totalMinutes.toLocaleString('en-US', {
                    maximumFractionDigits: 4,
                  })}
                </dd>
              </div>
              <div>
                <dt className="inline">Total seconds: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.totalSeconds.toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  })}
                </dd>
              </div>
              <div>
                <dt className="inline">Total days: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.totalDays.toLocaleString('en-US', {
                    maximumFractionDigits: 6,
                  })}
                </dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">
              From {result.fromLabel} to {result.toLabel}.
            </p>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter From and To date/times to calculate the countdown.
          </div>
        )}
      </div>
    </div>
  );
}
