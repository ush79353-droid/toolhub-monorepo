'use client';

import type { DayOfYearFieldErrors, DayOfYearInput } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: DayOfYearInput;
  errors: DayOfYearFieldErrors;
  onChange: (next: DayOfYearInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DayOfTheYearForm({ input, errors, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Click the calendar icon to enter the date you wish to process.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="doy-date">
          Date
        </label>
        <input
          id="doy-date"
          type="date"
          className={inputClass}
          value={input.selectedDate}
          onChange={(e) => onChange({ selectedDate: e.target.value })}
          aria-invalid={Boolean(errors.selectedDate)}
        />
        <FieldError message={errors.selectedDate} />
      </div>
    </div>
  );
}
