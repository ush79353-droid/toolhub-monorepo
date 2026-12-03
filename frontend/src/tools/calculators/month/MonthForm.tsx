'use client';

import type { MonthFieldErrors, MonthInput } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: MonthInput;
  errors: MonthFieldErrors;
  onChange: (next: MonthInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MonthForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<MonthInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Count complete calendar months and remaining days between two dates.
        Leap years and month-end dates use real calendar arithmetic.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="month-start">
          Starting date
        </label>
        <input
          id="month-start"
          type="date"
          className={inputClass}
          value={input.startDate}
          onChange={(e) => set({ startDate: e.target.value })}
          aria-invalid={Boolean(errors.startDate)}
        />
        <FieldError message={errors.startDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="month-end">
          Ending date
        </label>
        <input
          id="month-end"
          type="date"
          className={inputClass}
          value={input.endDate}
          onChange={(e) => set({ endDate: e.target.value })}
          aria-invalid={Boolean(errors.endDate)}
        />
        <FieldError message={errors.endDate} />
      </div>
    </div>
  );
}
