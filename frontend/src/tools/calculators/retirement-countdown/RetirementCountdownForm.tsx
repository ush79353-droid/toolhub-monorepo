'use client';

import type {
  RetirementCountdownFieldErrors,
  RetirementCountdownInput,
  RetirementCountdownResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: RetirementCountdownInput;
  errors: RetirementCountdownFieldErrors;
  result: RetirementCountdownResult | null;
  onChange: (next: RetirementCountdownInput) => void;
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

export function RetirementCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RetirementCountdownInput>) =>
    onChange({ ...input, ...patch });

  const showCountdown = result != null && !result.isPast;

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="rc-from">
          From
        </label>
        <input
          id="rc-from"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.fromIsoLocal}
          onChange={(e) =>
            set({ fromIsoLocal: e.target.value, fromFollowsNow: false })
          }
          aria-invalid={Boolean(errors.fromIsoLocal)}
        />
        <FieldError message={errors.fromIsoLocal} />
        <label className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          <input
            type="checkbox"
            className="rounded border-border"
            checked={input.fromFollowsNow}
            onChange={(e) => set({ fromFollowsNow: e.target.checked })}
          />
          Keep From synced to the live clock
        </label>
      </div>

      <div>
        <label className={labelClass} htmlFor="rc-to">
          To
        </label>
        <input
          id="rc-to"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.toIsoLocal}
          onChange={(e) => set({ toIsoLocal: e.target.value })}
          aria-invalid={Boolean(errors.toIsoLocal)}
        />
        <FieldError message={errors.toIsoLocal} />
        <p className="mt-1 text-xs text-muted-foreground">
          Select your planned retirement date and time.
        </p>
      </div>

      <div>
        <p className={labelClass}>
          {result?.isPast
            ? 'Retirement status'
            : 'Your retirement countdown'}
        </p>
        {result?.isPast ? (
          <div
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-6 text-center text-lg font-semibold text-emerald-900"
            role="status"
            aria-live="polite"
          >
            Your retirement date has arrived.
            <p className="mt-1 text-sm font-normal text-emerald-800">
              From {result.fromLabel} to {result.toLabel}.
            </p>
          </div>
        ) : null}

        {showCountdown ? (
          <>
            <p className="mb-2 text-sm font-medium text-accent">
              {result.formattedResult}
            </p>
            {/* Ticking seconds stay off live regions to avoid SR spam */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-hidden="true">
              <Unit
                label="Years"
                value={result.years.toLocaleString('en-US')}
              />
              <Unit
                label="Months"
                value={result.months.toLocaleString('en-US')}
              />
              <Unit
                label="Days"
                value={result.calendarDays.toLocaleString('en-US')}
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
            <p className="sr-only" role="status" aria-live="polite">
              {result.years} years, {result.months} months,{' '}
              {result.calendarDays} days remaining until retirement.
            </p>
            <dl className="mt-3 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
              <div>
                <dt className="inline">Clock span: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.days}d {result.hours}h {result.minutes}m{' '}
                  {result.seconds}s
                </dd>
              </div>
              <div>
                <dt className="inline">Weeks: </dt>
                <dd className="inline tabular-nums text-accent">
                  {result.weeks} (+{result.remainingDaysAfterWeeks}d)
                </dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.statusLabel} From {result.fromLabel} to {result.toLabel}.
            </p>
          </>
        ) : null}

        {!result ? (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter From and your retirement To date/times to start the countdown.
          </div>
        ) : null}
      </div>
    </div>
  );
}
