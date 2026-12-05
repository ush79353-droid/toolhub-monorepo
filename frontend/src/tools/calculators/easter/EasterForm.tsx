'use client';

import type {
  EasterFieldErrors,
  EasterInput,
  EasterResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-center';

interface Props {
  input: EasterInput;
  errors: EasterFieldErrors;
  result: EasterResult | null;
  onChange: (next: EasterInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function EasterForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="easter-year">
          Year
        </label>
        <input
          id="easter-year"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={input.year}
          onChange={(e) => onChange({ year: e.target.value })}
          aria-invalid={Boolean(errors.year)}
          autoComplete="off"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Western Gregorian Easter Sunday for the entered year.
        </p>
        <FieldError message={errors.year} />
      </div>

      <div className={outClass} aria-live="polite">
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">Easter Sunday</p>
            <p className="mt-0.5 text-lg font-semibold text-primary">
              {result.easterLabel}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {result.weekdayLabel} · Paschal Full Moon {result.paschalLabel}
            </p>
            {result.daysUntilLabel ? (
              <p className="mt-2 text-xs text-muted-foreground">
                {result.daysUntilLabel}
              </p>
            ) : null}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a valid year to calculate Easter Sunday.
          </p>
        )}
      </div>
    </div>
  );
}
