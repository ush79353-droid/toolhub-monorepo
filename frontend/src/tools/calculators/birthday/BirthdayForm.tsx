'use client';

import {
  AGE_UNIT_OPTIONS,
  type AgeUnit,
  type BirthdayFieldErrors,
  type BirthdayInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/15 px-3 py-3 space-y-3';

interface Props {
  input: BirthdayInput;
  errors: BirthdayFieldErrors;
  onChange: (next: BirthdayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BirthdayForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<BirthdayInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter your date of birth and an as-of date to see exact age and the next
        birthday countdown. Optionally count hours and minutes from birth time.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Date of birth
        </p>
        <div>
          <label className={labelClass} htmlFor="bday-dob">
            Date of birth
          </label>
          <input
            id="bday-dob"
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
            checked={input.includeTime}
            onChange={(e) => set({ includeTime: e.target.checked })}
          />
          Count hours and minutes?
        </label>

        {input.includeTime ? (
          <div>
            <label className={labelClass} htmlFor="bday-time">
              Time of birth
            </label>
            <input
              id="bday-time"
              type="time"
              step={60}
              className={inputClass}
              value={input.birthTime}
              onChange={(e) => set({ birthTime: e.target.value })}
              aria-invalid={Boolean(errors.birthTime)}
            />
            <FieldError message={errors.birthTime} />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          Age &amp; time until birthday
        </p>
        <div>
          <label className={labelClass} htmlFor="bday-asof">
            As of
          </label>
          <input
            id="bday-asof"
            type="date"
            className={inputClass}
            value={input.referenceDate}
            onChange={(e) => set({ referenceDate: e.target.value })}
            aria-invalid={Boolean(errors.referenceDate)}
          />
          <FieldError message={errors.referenceDate} />
        </div>

        <div>
          <label className={labelClass} htmlFor="bday-unit">
            Age
          </label>
          <select
            id="bday-unit"
            className={inputClass}
            value={input.outputUnit}
            onChange={(e) => set({ outputUnit: e.target.value as AgeUnit })}
          >
            {AGE_UNIT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
