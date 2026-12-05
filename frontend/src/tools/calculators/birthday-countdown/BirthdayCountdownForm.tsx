'use client';

import type {
  BirthdayCountdownFieldErrors,
  BirthdayCountdownInput,
  BirthdayCountdownResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: BirthdayCountdownInput;
  errors: BirthdayCountdownFieldErrors;
  result: BirthdayCountdownResult | null;
  onChange: (next: BirthdayCountdownInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Unit({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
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

export function BirthdayCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BirthdayCountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="bdc-from">
          From
        </label>
        <input
          id="bdc-from"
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
        <label className={labelClass} htmlFor="bdc-to">
          To
        </label>
        <input
          id="bdc-to"
          type="datetime-local"
          step={1}
          className={inputClass}
          value={input.toIsoLocal}
          onChange={(e) => set({ toIsoLocal: e.target.value })}
          aria-invalid={Boolean(errors.toIsoLocal)}
          placeholder="Birthday date and time"
        />
        <FieldError message={errors.toIsoLocal} />
        <p className="mt-1 text-xs text-muted-foreground">
          Set an explicit birthday date and time. Custom To values are not
          auto-changed.
        </p>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Your birthday is in</p>
        {result ? (
          result.isExpired ? (
            <div
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-6 text-center text-lg font-semibold text-emerald-900"
              role="status"
            >
              Happy Birthday!
              <p className="mt-1 text-sm font-normal text-emerald-800">
                Your countdown has ended.
              </p>
            </div>
          ) : (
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
          )
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter From and To date/times to start the countdown.
          </div>
        )}
        {result && !result.isExpired ? (
          <p className="mt-3 text-xs text-muted-foreground">
            From {result.fromLabel} to {result.toLabel}. Total remaining days:{' '}
            {result.totalDays.toLocaleString('en-US', {
              maximumFractionDigits: 4,
            })}
            .
          </p>
        ) : null}
      </div>
    </div>
  );
}
