'use client';

import { localTodayIso } from './types';
import type {
  DayCountdownFieldErrors,
  DayCountdownInput,
  DayCountdownResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: DayCountdownInput;
  errors: DayCountdownFieldErrors;
  result: DayCountdownResult | null;
  onChange: (next: DayCountdownInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DayCountdownForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DayCountdownInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="daycd-from">
          From
        </label>
        <input
          id="daycd-from"
          type="date"
          className={inputClass}
          value={input.fromDate}
          onChange={(e) => set({ fromDate: e.target.value })}
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ fromDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div>
        <label className={labelClass} htmlFor="daycd-to">
          To
        </label>
        <input
          id="daycd-to"
          type="date"
          className={inputClass}
          value={input.toDate}
          onChange={(e) => set({ toDate: e.target.value })}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
      </div>

      <div>
        <p className={labelClass}>
          {result?.direction === 'past'
            ? 'Days elapsed'
            : result?.direction === 'same-day'
              ? 'Days'
              : 'Days remaining'}
        </p>
        <div
          className={`${outClass} text-2xl font-semibold text-primary`}
          aria-live="polite"
        >
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.fromLabel} to {result.toLabel}
            </li>
            <li>{result.directionLabel}</li>
            <li>
              Signed days (To − From): {result.signedDays.toLocaleString('en-US')}
            </li>
            <li>
              Exclusive calendar-day span (starting day excluded; same dates =
              0).
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
