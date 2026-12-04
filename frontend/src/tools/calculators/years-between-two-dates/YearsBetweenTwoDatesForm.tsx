'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DISCLAIMER,
  MODEL_NOTE,
  localTodayIso,
  type YearsBetweenTwoDatesFieldErrors,
  type YearsBetweenTwoDatesInput,
  type YearsBetweenTwoDatesResult,
} from './types';
import { formatDecimalYears } from './calculation';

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
  input: YearsBetweenTwoDatesInput;
  errors: YearsBetweenTwoDatesFieldErrors;
  result: YearsBetweenTwoDatesResult | null;
  onChange: (next: YearsBetweenTwoDatesInput) => void;
}

export function YearsBetweenTwoDatesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<YearsBetweenTwoDatesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Decimal years = calendar days ÷ 365.25. Include end date adds the ending
        calendar day to the day count before converting—not a full extra year.
      </p>

      <div>
        <label className={labelClass} htmlFor="ybtd-from">
          From
        </label>
        <input
          id="ybtd-from"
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
        <label className={labelClass} htmlFor="ybtd-to">
          To
        </label>
        <input
          id="ybtd-to"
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
          Include end date?
          <span className="mt-0.5 block text-xs text-muted-foreground">
            Counts the ending calendar day in the day total, then divides by
            365.25.
          </span>
        </span>
      </label>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Years between</p>
        <div
          className={`${outClass} flex items-baseline justify-between gap-2 text-xl font-semibold text-primary`}
        >
          <span>{result ? formatDecimalYears(result.decimalYears) : '—'}</span>
          <span className="text-sm font-medium text-muted-foreground">yrs</span>
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.fromLabel} to {result.toLabel}
            </li>
            <li>
              {result.totalDays} calendar day
              {result.totalDays === 1 ? '' : 's'} ÷ 365.25
              {result.includeEndDate ? ' · inclusive end' : ' · exclusive end'}
            </li>
            <li>
              Completed calendar years: {result.completedYears} (not the same as
              decimal years)
            </li>
          </ul>
        ) : null}
      </div>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-sm font-medium text-accent"
          onClick={() => set({ otherUnitsOpen: !input.otherUnitsOpen })}
          aria-expanded={input.otherUnitsOpen}
        >
          <span>Other time units</span>
          {input.otherUnitsOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0" aria-hidden />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" aria-hidden />
          )}
        </button>
        {input.otherUnitsOpen ? (
          <div className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
            {result ? (
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Calendar days</span>
                  <span className="tabular-nums font-medium">
                    {result.totalDays}
                  </span>
                </li>
                <li className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Weeks</span>
                  <span className="tabular-nums font-medium">
                    {result.totalWeeks}
                    {result.remainingDaysAfterWeeks > 0
                      ? ` (+${result.remainingDaysAfterWeeks}d)`
                      : ''}
                  </span>
                </li>
                <li className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Completed months
                  </span>
                  <span className="tabular-nums font-medium">
                    {result.completedMonths}
                  </span>
                </li>
                <li className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Completed years
                  </span>
                  <span className="tabular-nums font-medium">
                    {result.completedYears}
                  </span>
                </li>
                <li className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    Remaining days (after age)
                  </span>
                  <span className="tabular-nums font-medium">
                    {result.remainingDaysAfterAge}
                  </span>
                </li>
                <li className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Hours</span>
                  <span className="tabular-nums font-medium">
                    {result.totalHours.toLocaleString('en-US')}
                  </span>
                </li>
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">
                Enter valid From and To dates to see other units.
              </p>
            )}
          </div>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
