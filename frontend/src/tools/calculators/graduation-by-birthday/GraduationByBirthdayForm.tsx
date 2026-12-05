'use client';

import { JURISDICTIONS } from './jurisdictions';
import { US_SYSTEM_NOTE } from './types';
import type {
  GraduationByBirthdayInput,
  GraduationFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: GraduationByBirthdayInput;
  errors: GraduationFieldErrors;
  onChange: (next: GraduationByBirthdayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GraduationByBirthdayForm({ input, errors, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{US_SYSTEM_NOTE}</p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="grad-jurisdiction">
          Choose the state / district
        </label>
        <select
          id="grad-jurisdiction"
          className={inputClass}
          value={input.jurisdictionId}
          onChange={(e) =>
            onChange({ ...input, jurisdictionId: e.target.value })
          }
          aria-invalid={Boolean(errors.jurisdictionId)}
        >
          <option value="">Select</option>
          {JURISDICTIONS.map((j) => (
            <option key={j.id} value={j.id}>
              {j.name}
            </option>
          ))}
        </select>
        <FieldError message={errors.jurisdictionId} />
      </div>

      <div>
        <label className={labelClass} htmlFor="grad-dob">
          Date of birth
        </label>
        <input
          id="grad-dob"
          type="date"
          className={inputClass}
          value={input.birthDate}
          onChange={(e) => onChange({ ...input, birthDate: e.target.value })}
          aria-invalid={Boolean(errors.birthDate)}
          placeholder="MM/DD/YYYY"
        />
        <FieldError message={errors.birthDate} />
      </div>
    </div>
  );
}
