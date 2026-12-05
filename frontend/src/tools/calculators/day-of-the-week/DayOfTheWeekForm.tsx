'use client';

import { GUIDANCE_NOTE, type DayOfWeekFieldErrors, type DayOfWeekInput } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: DayOfWeekInput;
  errors: DayOfWeekFieldErrors;
  onChange: (next: DayOfWeekInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DayOfTheWeekForm({ input, errors, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="dow-date">
          Date
        </label>
        <input
          id="dow-date"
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
