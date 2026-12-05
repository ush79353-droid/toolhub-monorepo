'use client';

import {
  DISCLAIMER,
  MODEL_NOTE,
  localTodayIso,
  type MonthsBetweenTwoDatesFieldErrors,
  type MonthsBetweenTwoDatesInput,
  type MonthsBetweenTwoDatesResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm font-medium tabular-nums text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: MonthsBetweenTwoDatesInput;
  errors: MonthsBetweenTwoDatesFieldErrors;
  result: MonthsBetweenTwoDatesResult | null;
  onChange: (next: MonthsBetweenTwoDatesInput) => void;
}

export function MonthsBetweenTwoDatesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MonthsBetweenTwoDatesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Calendar complete months plus a fraction of remaining days ÷ days in the
        reference month. Include end date advances the To date by one day.
      </p>

      <div>
        <label className={labelClass} htmlFor="mbtd-from">
          From
        </label>
        <input
          id="mbtd-from"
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
        <label className={labelClass} htmlFor="mbtd-to">
          To
        </label>
        <input
          id="mbtd-to"
          type="date"
          className={inputClass}
          value={input.toDate}
          onChange={(e) => set({ toDate: e.target.value })}
          aria-invalid={Boolean(errors.toDate)}
        />
        <FieldError message={errors.toDate} />
      </div>

      <label className="flex items-start gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="mt-0.5 size-4 rounded border-border"
          checked={input.includeEndDate}
          onChange={(e) => set({ includeEndDate: e.target.checked })}
        />
        <span>
          Include end date
          <span className="mt-0.5 block text-xs text-muted-foreground">
            Counts the ending calendar day by measuring through To+1 day.
          </span>
        </span>
      </label>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Months between</p>
        <div className={`${outClass} text-xl font-semibold text-primary`}>
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.fromLabel} to {result.toLabel}
            </li>
            <li>
              Complete months: {result.completeMonths} · Remaining days:{' '}
              {result.remainingDays}/{result.referenceMonthDays}
            </li>
            <li>
              Total months:{' '}
              {Number(result.totalMonths.toFixed(6)).toLocaleString('en-US')}
              {result.includeEndDate ? ' · inclusive end' : ' · exclusive end'}
            </li>
          </ul>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
