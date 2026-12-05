'use client';

import type { BabyAgeFieldErrors, BabyAgeInput } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BabyAgeInput;
  errors: BabyAgeFieldErrors;
  onChange: (next: BabyAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BabyAgeForm({ input, errors, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter your baby&apos;s birthdate to see exact age in years, months, and
        days—plus weeks, total days, and a monthly milestone calendar.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="baby-dob">
          Baby&apos;s birthdate
        </label>
        <input
          id="baby-dob"
          type="date"
          className={inputClass}
          value={input.birthDate}
          onChange={(e) =>
            onChange({ ...input, birthDate: e.target.value })
          }
          aria-invalid={Boolean(errors.birthDate)}
        />
        <FieldError message={errors.birthDate} />
      </div>
    </div>
  );
}
