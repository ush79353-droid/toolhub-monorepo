'use client';

import {
  localTodayIso,
  type DaysAliveFieldErrors,
  type DaysAliveInput,
  type DaysAliveResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: DaysAliveInput;
  errors: DaysAliveFieldErrors;
  result: DaysAliveResult | null;
  onChange: (next: DaysAliveInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HowManyDaysAliveForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DaysAliveInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter your birth date and the date to calculate on. The result is the
        exact number of elapsed calendar days (exclusive of the birth day).
      </p>

      <div>
        <label className={labelClass} htmlFor="hmda-dob">
          Date of birth
        </label>
        <input
          id="hmda-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="hmda-on">
          Calculate age on
        </label>
        <input
          id="hmda-on"
          type="date"
          className={inputClass}
          value={input.calculateOn}
          onChange={(e) => set({ calculateOn: e.target.value })}
          aria-invalid={Boolean(errors.calculateOn)}
        />
        <FieldError message={errors.calculateOn} />
        <button
          type="button"
          className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
          onClick={() => set({ calculateOn: localTodayIso() })}
        >
          Today
        </button>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>You have been alive for:</p>
        <div
          className={`${outClass} text-2xl font-semibold text-primary`}
        >
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.birthDateLabel} to {result.calculateOnLabel}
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

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
