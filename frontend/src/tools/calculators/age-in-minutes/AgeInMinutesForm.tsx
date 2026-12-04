'use client';

import { localTodayIso } from './types';
import type {
  AgeInMinutesFieldErrors,
  AgeInMinutesInput,
  AgeInMinutesResult,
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
  input: AgeInMinutesInput;
  errors: AgeInMinutesFieldErrors;
  result: AgeInMinutesResult | null;
  onChange: (next: AgeInMinutesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AgeInMinutesForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AgeInMinutesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className={cardClass}>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="aim-dob">
          Date of Birth
        </label>
        <input
          id="aim-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="aim-current">
          Current Date
        </label>
        <input
          id="aim-current"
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
            <li>
              Days: {result.totalDays.toLocaleString('en-US')} (×1,440 →
              minutes)
            </li>
            <li>
              Hours: {result.totalHours.toLocaleString('en-US')}
            </li>
            <li>
              Weeks: {result.totalWeeks.toLocaleString('en-US')} week
              {result.totalWeeks === 1 ? '' : 's'} + {result.remainingDays} day
              {result.remainingDays === 1 ? '' : 's'}
            </li>
            <li>Calendar age: {result.exactAgeLabel}</li>
            <li>
              Seconds: {result.totalSeconds.toLocaleString('en-US')}
            </li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
