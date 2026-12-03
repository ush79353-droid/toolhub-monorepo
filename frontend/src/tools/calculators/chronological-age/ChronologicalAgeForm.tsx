'use client';

import type {
  ChronologicalAgeFieldErrors,
  ChronologicalAgeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: ChronologicalAgeInput;
  errors: ChronologicalAgeFieldErrors;
  onChange: (next: ChronologicalAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ChronologicalAgeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ChronologicalAgeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Chronological age is calendar time since birth—exact years, months, and
        days to any comparison date. This tool does not estimate biological age.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="chr-dob">
          Date of birth
        </label>
        <input
          id="chr-dob"
          type="date"
          className={inputClass}
          value={input.dateOfBirth}
          onChange={(e) => set({ dateOfBirth: e.target.value })}
          aria-invalid={Boolean(errors.dateOfBirth)}
        />
        <FieldError message={errors.dateOfBirth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="chr-asof">
          Current date
        </label>
        <input
          id="chr-asof"
          type="date"
          className={inputClass}
          value={input.comparisonDate}
          onChange={(e) => set({ comparisonDate: e.target.value })}
          aria-invalid={Boolean(errors.comparisonDate)}
        />
        <FieldError message={errors.comparisonDate} />
      </div>
    </div>
  );
}
