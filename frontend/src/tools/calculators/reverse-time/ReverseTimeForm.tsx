'use client';

import {
  TIME_UNIT_FIELDS,
  type ReverseTimeFieldErrors,
  type ReverseTimeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';

interface Props {
  input: ReverseTimeInput;
  errors: ReverseTimeFieldErrors;
  onChange: (next: ReverseTimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ReverseTimeForm({ input, errors, onChange }: Props) {
  const set = (key: keyof ReverseTimeInput, value: string) =>
    onChange({ ...input, [key]: value });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Calculate the inverse of a time-based rate. Enter how frequently
        something happens and discover the corresponding time interval
        (T = 1/f).
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className="space-y-3">
        {TIME_UNIT_FIELDS.map((field) => {
          const id = `rt-${field.unit}`;
          return (
            <div key={field.unit}>
              <label className={labelClass} htmlFor={id}>
                {field.label}
              </label>
              <div className="relative">
                <input
                  id={id}
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-14`}
                  value={input[field.inputKey]}
                  placeholder="0"
                  onChange={(e) => set(field.inputKey, e.target.value)}
                  aria-invalid={Boolean(errors[field.inputKey])}
                  aria-describedby={`${id}-unit`}
                />
                <span id={`${id}-unit`} className={suffixClass}>
                  {field.suffix}
                </span>
              </div>
              <FieldError message={errors[field.inputKey]} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
