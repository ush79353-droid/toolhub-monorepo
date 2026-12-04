'use client';

import { localTodayIso } from './types';
import type { AgeInDaysFieldErrors, AgeInDaysInput, AgeInDaysResult } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: AgeInDaysInput;
  errors: AgeInDaysFieldErrors;
  result: AgeInDaysResult | null;
  onChange: (next: AgeInDaysInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AgeInDaysForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AgeInDaysInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="aid-dob">
          Date of Birth
        </label>
        <input
          id="aid-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="aid-asof">
          Calculate Age As Of
        </label>
        <input
          id="aid-asof"
          type="date"
          className={inputClass}
          value={input.asOfDate}
          onChange={(e) => set({ asOfDate: e.target.value })}
          aria-invalid={Boolean(errors.asOfDate)}
        />
        <FieldError message={errors.asOfDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ asOfDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div>
        <p className={labelClass}>Your Age in Days</p>
        <div
          className={`${outClass} text-lg font-semibold`}
          aria-live="polite"
        >
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.birthDateLabel} to {result.asOfDateLabel}
            </li>
            <li>
              Weeks: {result.totalWeeks.toLocaleString('en-US')} week
              {result.totalWeeks === 1 ? '' : 's'} + {result.remainingDays} day
              {result.remainingDays === 1 ? '' : 's'}
            </li>
            <li>Calendar age: {result.exactAgeLabel}</li>
            <li>
              Completed months: {result.totalMonths.toLocaleString('en-US')}
            </li>
            <li>
              Hours (days×24): {result.totalHours.toLocaleString('en-US')}
            </li>
            <li>
              Minutes (days×1,440):{' '}
              {result.totalMinutes.toLocaleString('en-US')}
            </li>
            <li>
              Seconds (days×86,400):{' '}
              {result.totalSeconds.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
