'use client';

import {
  TIME_UNIT_OPTIONS,
  type OneTwentyDayFieldErrors,
  type OneTwentyDayInput,
  type OneTwentyDayResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: OneTwentyDayInput;
  errors: OneTwentyDayFieldErrors;
  result: OneTwentyDayResult | null;
  onChange: (next: OneTwentyDayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function OneTwentyDayForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<OneTwentyDayInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="otd-amount">
          Time between
        </label>
        <div className="flex gap-2">
          <input
            id="otd-amount"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.amount}
            onChange={(e) => set({ amount: e.target.value })}
            aria-invalid={Boolean(errors.amount)}
          />
          <select
            className={`${inputClass} max-w-[8rem]`}
            value={input.unit}
            aria-label="Duration unit"
            onChange={(e) => set({ unit: e.target.value as TimeUnit })}
          >
            {TIME_UNIT_OPTIONS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.amount} />
        <p className="mt-1 text-xs text-muted-foreground">
          Default is 120 days. Weeks = 7 days; months/years use calendar
          arithmetic.
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="otd-from">
          From
        </label>
        <input
          id="otd-from"
          type="date"
          className={inputClass}
          value={input.fromDate}
          onChange={(e) =>
            set({ fromDate: e.target.value, lastEdited: 'from' })
          }
          aria-invalid={Boolean(errors.fromDate)}
        />
        <FieldError message={errors.fromDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="otd-to">
          To
        </label>
        <input
          id="otd-to"
          type="date"
          className={inputClass}
          value={
            input.lastEdited === 'from' && result
              ? result.endDate
              : input.toDate
          }
          onChange={(e) =>
            set({ toDate: e.target.value, lastEdited: 'to' })
          }
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
        <p className="mt-1 text-xs text-muted-foreground">
          Edit To to calculate backward (find From).
        </p>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 accent-primary"
          checked={input.includeStartDate}
          onChange={(e) => set({ includeStartDate: e.target.checked })}
        />
        Include start date
      </label>
      <p className="text-xs text-muted-foreground">
        Unchecked (default): From is day 0. Checked: From is day 1 (add N−1
        days for day/week units).
      </p>

      <div>
        <p className={labelClass}>Result</p>
        <div className={outClass} aria-live="polite">
          {result
            ? `${result.resultLong} (${result.resultDate})`
            : '—'}
        </div>
        {result ? (
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li>
              {result.amount} {result.unit} ·{' '}
              {result.includeStartDate ? 'inclusive' : 'exclusive'} ·{' '}
              {result.calculationDirection}
            </li>
            <li>
              From {result.startDate} → To {result.endDate}
            </li>
            <li>
              Exclusive calendar days between:{' '}
              {result.calendarDaysBetweenExclusive}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
