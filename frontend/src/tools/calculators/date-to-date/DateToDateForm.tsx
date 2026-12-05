'use client';

import type { DateToDateFieldErrors, DateToDateInput } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: DateToDateInput;
  errors: DateToDateFieldErrors;
  onChange: (next: DateToDateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DateToDateForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<DateToDateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate exact calendar years, months, and days between two dates.
        Inclusive day counting only affects total days, hours, and minutes.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="dtd-start">
          Start date
        </label>
        <input
          id="dtd-start"
          type="date"
          className={inputClass}
          value={input.startDate}
          onChange={(e) => set({ startDate: e.target.value })}
          aria-invalid={Boolean(errors.startDate)}
        />
        <FieldError message={errors.startDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="dtd-end">
          End date
        </label>
        <input
          id="dtd-end"
          type="date"
          className={inputClass}
          value={input.endDate}
          onChange={(e) => set({ endDate: e.target.value })}
          aria-invalid={Boolean(errors.endDate)}
        />
        <FieldError message={errors.endDate} />
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="size-4 rounded border-border"
          checked={input.includeEndDate}
          onChange={(e) => set({ includeEndDate: e.target.checked })}
        />
        Include end date
      </label>
    </div>
  );
}
