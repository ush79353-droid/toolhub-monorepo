'use client';

import {
  UNIT_OPTIONS,
  localTodayIso,
  type DaysBetweenDatesFieldErrors,
  type DaysBetweenDatesInput,
  type DaysBetweenDatesResult,
  type DaysBetweenUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: DaysBetweenDatesInput;
  errors: DaysBetweenDatesFieldErrors;
  result: DaysBetweenDatesResult | null;
  onChange: (next: DaysBetweenDatesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DaysBetweenDatesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DaysBetweenDatesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="dbd-from">
          From
        </label>
        <input
          id="dbd-from"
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
        <label className={labelClass} htmlFor="dbd-to">
          To
        </label>
        <input
          id="dbd-to"
          type="date"
          className={inputClass}
          value={input.toDate}
          onChange={(e) => set({ toDate: e.target.value })}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="size-4 rounded border-border"
          checked={input.includeEndDate}
          onChange={(e) => set({ includeEndDate: e.target.checked })}
        />
        Include end date
      </label>

      <div>
        <label className={labelClass} htmlFor="dbd-unit">
          Time between
        </label>
        <select
          id="dbd-unit"
          className={inputClass}
          value={input.unit}
          onChange={(e) =>
            set({ unit: e.target.value as DaysBetweenUnit })
          }
        >
          {UNIT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className={labelClass}>Result</p>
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
            <li>{result.countingLabel}</li>
            <li>{result.directionLabel}</li>
            <li>
              Signed days: {result.signedDays.toLocaleString('en-US')} ·
              exclusive {result.exclusiveSignedDays.toLocaleString('en-US')}
            </li>
            <li>
              Calendar duration: {result.calendarYears}y{' '}
              {result.calendarMonths}m {result.calendarDaysRemainder}d
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
