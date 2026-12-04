'use client';

import type {
  HourCountdownFieldErrors,
  HourCountdownInput,
  HourCountdownResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: HourCountdownInput;
  errors: HourCountdownFieldErrors;
  result: HourCountdownResult | null;
  onChange: (next: HourCountdownInput) => void;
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

export function HourCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HourCountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter From and To date-times. The primary result is total elapsed hours
        from local wall-clock timestamps (DST-aware).
      </p>

      <div>
        <label className={labelClass} htmlFor="hc-from">
          From
        </label>
        <input
          id="hc-from"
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
        <label className={labelClass} htmlFor="hc-to">
          To
        </label>
        <input
          id="hc-to"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.toIsoLocal}
          onChange={(e) => set({ toIsoLocal: e.target.value })}
          aria-invalid={Boolean(errors.toIsoLocal)}
        />
        <FieldError message={errors.toIsoLocal} />
        <p className="mt-1 text-xs text-muted-foreground">
          Choose a target on or after From.
        </p>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Hour Countdown Result</p>
        {result ? (
          <>
            <p className="text-3xl font-semibold tabular-nums text-primary">
              {result.formattedHours}
            </p>
            <p className="mt-1 text-sm font-medium text-accent">
              {result.formattedBreakdown}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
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
                    maximumFractionDigits: 6,
                  })}
                </dd>
              </div>
              <div>
                <dt className="inline">Remaining hours: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.hours}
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
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">
              From {result.fromLabel} to {result.toLabel}.
            </p>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter From and To date/times to calculate total hours.
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
