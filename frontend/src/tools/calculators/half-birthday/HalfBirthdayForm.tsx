'use client';

import type { HalfBirthdayFieldErrors, HalfBirthdayInput } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: HalfBirthdayInput;
  errors: HalfBirthdayFieldErrors;
  nextHalfLabel: string;
  nextBirthdayLabel: string;
  onChange: (next: HalfBirthdayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HalfBirthdayForm({
  input,
  errors,
  nextHalfLabel,
  nextBirthdayLabel,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter your date of birth to find your next half birthday (six calendar
        months later) and your next birthday.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="hb-dob">
          Date of birth
        </label>
        <input
          id="hb-dob"
          type="date"
          className={inputClass}
          value={input.birthDate}
          onChange={(e) => onChange({ birthDate: e.target.value })}
          aria-invalid={Boolean(errors.birthDate)}
        />
        <FieldError message={errors.birthDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="hb-half">
          Next half birthday
        </label>
        <input
          id="hb-half"
          type="text"
          className={`${inputClass} bg-muted/30`}
          value={nextHalfLabel}
          readOnly
          tabIndex={-1}
          placeholder="—"
          aria-live="polite"
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="hb-next">
          Next birthday
        </label>
        <input
          id="hb-next"
          type="text"
          className={`${inputClass} bg-muted/30`}
          value={nextBirthdayLabel}
          readOnly
          tabIndex={-1}
          placeholder="—"
          aria-live="polite"
        />
      </div>
    </div>
  );
}
