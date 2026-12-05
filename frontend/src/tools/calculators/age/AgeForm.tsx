'use client';

import {
  RESULT_FORMAT_OPTIONS,
  type AgeCalculatorInput,
  type AgeFieldErrors,
  type AgeResultFormat,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AgeCalculatorInput;
  errors: AgeFieldErrors;
  onChange: (next: AgeCalculatorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AgeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<AgeCalculatorInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate exact calendar age from date of birth to any date. Totals use
        date-only day counts (hours = days×24). Inclusive end date affects
        total-day figures only.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="age-dob">
          Date of birth
        </label>
        <input
          id="age-dob"
          type="date"
          className={inputClass}
          value={input.birthDate}
          onChange={(e) => set({ birthDate: e.target.value })}
          aria-invalid={Boolean(errors.birthDate)}
        />
        <FieldError message={errors.birthDate} />
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="size-4 rounded border-border"
          checked={input.includeEndDate}
          onChange={(e) => set({ includeEndDate: e.target.checked })}
        />
        Include end date in total days
      </label>

      <div>
        <label className={labelClass} htmlFor="age-on">
          Calculate age on
        </label>
        <input
          id="age-on"
          type="date"
          className={inputClass}
          value={input.calculationDate}
          onChange={(e) => set({ calculationDate: e.target.value })}
          aria-invalid={Boolean(errors.calculationDate)}
        />
        <FieldError message={errors.calculationDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="age-format">
          Show results in
        </label>
        <select
          id="age-format"
          className={inputClass}
          value={input.resultFormat}
          onChange={(e) =>
            set({ resultFormat: e.target.value as AgeResultFormat })
          }
        >
          {RESULT_FORMAT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
