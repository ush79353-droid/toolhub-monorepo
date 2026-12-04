'use client';

import {
  FORMAT_OPTIONS,
  localTodayIso,
  type HowOldWasIFieldErrors,
  type HowOldWasIInput,
  type HowOldWasIResult,
  type ResultFormat,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: HowOldWasIInput;
  errors: HowOldWasIFieldErrors;
  result: HowOldWasIResult | null;
  onChange: (next: HowOldWasIInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HowOldWasIForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HowOldWasIInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter your birth date and any historical (or future) calculation date.
        Choose how to show the result. Feb 29 birthdays observe March 1 in
        non-leap years.
      </p>

      <div>
        <label className={labelClass} htmlFor="howi-dob">
          Date of birth
        </label>
        <input
          id="howi-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="howi-on">
          Calculate age on
        </label>
        <input
          id="howi-on"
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

      <div>
        <label className={labelClass} htmlFor="howi-format">
          Show result as
        </label>
        <select
          id="howi-format"
          className={inputClass}
          value={input.format}
          onChange={(e) =>
            set({ format: e.target.value as ResultFormat })
          }
        >
          {FORMAT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div aria-live="polite" aria-atomic="true">
        <p className={labelClass}>Your age on that date</p>
        <div className={`${outClass} text-xl font-semibold text-primary`}>
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              From {result.birthDateLabel} to {result.calculateOnLabel}
            </li>
            <li>Exact age: {result.exactAgeLabel}</li>
            <li>
              Total days: {result.totalDays.toLocaleString('en-US')} · Weeks:{' '}
              {result.completeWeeks.toLocaleString('en-US')} +{' '}
              {result.remainingDays}d · Months:{' '}
              {result.totalMonths.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
