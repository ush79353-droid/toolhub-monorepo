'use client';

import {
  UNIT_OPTIONS,
  localTodayIso,
  type DaysOldFieldErrors,
  type DaysOldInput,
  type DaysOldResult,
  type DaysOldUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: DaysOldInput;
  errors: DaysOldFieldErrors;
  result: DaysOldResult | null;
  onChange: (next: DaysOldInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DaysOldForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DaysOldInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="daysold-dob">
          Date of birth
        </label>
        <input
          id="daysold-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="daysold-current">
          Current date
        </label>
        <input
          id="daysold-current"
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
        <label className={labelClass} htmlFor="daysold-unit">
          Your age
        </label>
        <select
          id="daysold-unit"
          className={inputClass}
          value={input.unit}
          onChange={(e) => set({ unit: e.target.value as DaysOldUnit })}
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
              From {result.birthDateLabel} to {result.currentDateLabel}
            </li>
            <li>
              Exact days: {result.totalDays.toLocaleString('en-US')}
            </li>
            <li>
              Weeks: {result.completeWeeks.toLocaleString('en-US')} +{' '}
              {result.remainingDays} day
              {result.remainingDays === 1 ? '' : 's'}
            </li>
            <li>Calendar age: {result.exactAgeLabel}</li>
            <li>
              Completed months: {result.totalMonths.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
