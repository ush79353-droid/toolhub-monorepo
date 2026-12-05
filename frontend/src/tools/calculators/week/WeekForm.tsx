'use client';

import type { WeekCalculatorInput, WeekFieldErrors } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: WeekCalculatorInput;
  errors: WeekFieldErrors;
  onChange: (next: WeekCalculatorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function WeekForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<WeekCalculatorInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Count complete weeks and remaining days between two calendar dates. The
        starting day is not included in the elapsed-day count.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="week-start">
          Starting day
        </label>
        <input
          id="week-start"
          type="date"
          className={inputClass}
          value={input.startingDate}
          onChange={(e) => set({ startingDate: e.target.value })}
          aria-invalid={Boolean(errors.startingDate)}
        />
        <FieldError message={errors.startingDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="week-end">
          Last day
        </label>
        <input
          id="week-end"
          type="date"
          className={inputClass}
          value={input.endingDate}
          onChange={(e) => set({ endingDate: e.target.value })}
          aria-invalid={Boolean(errors.endingDate)}
        />
        <FieldError message={errors.endingDate} />
      </div>
    </div>
  );
}
