'use client';

import { localTodayIso } from './types';
import type {
  AgeInMonthsFieldErrors,
  AgeInMonthsInput,
  AgeInMonthsResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: AgeInMonthsInput;
  errors: AgeInMonthsFieldErrors;
  result: AgeInMonthsResult | null;
  onChange: (next: AgeInMonthsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AgeInMonthsForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AgeInMonthsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="amo-dob">
          Date of birth
        </label>
        <input
          id="amo-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="amo-current">
          Current date
        </label>
        <input
          id="amo-current"
          type="date"
          className={inputClass}
          value={input.currentDate}
          onChange={(e) => set({ currentDate: e.target.value })}
          aria-invalid={Boolean(errors.currentDate)}
        />
        <FieldError message={errors.currentDate} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ currentDate: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div>
        <p className={labelClass}>Your age</p>
        <div
          className={`${outClass} text-lg font-semibold`}
          aria-live="polite"
        >
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.birthDateLabel} to {result.currentDateLabel}
            </li>
            <li>Calendar age: {result.exactAgeLabel}</li>
            <li>
              Years / months: {result.completedYears} y +{' '}
              {result.remainingMonths} mo (+ {result.remainingDays} d)
            </li>
            <li>
              Elapsed days: {result.totalDays.toLocaleString('en-US')}
            </li>
            <li>
              Weeks: {result.totalWeeks.toLocaleString('en-US')} week
              {result.totalWeeks === 1 ? '' : 's'} +{' '}
              {result.weekRemainderDays} day
              {result.weekRemainderDays === 1 ? '' : 's'}
            </li>
            <li>
              Approx. hours: {result.totalHours.toLocaleString('en-US')}
            </li>
            <li>
              Approx. minutes: {result.totalMinutes.toLocaleString('en-US')}
            </li>
            <li>
              Approx. seconds: {result.totalSeconds.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
