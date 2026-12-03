'use client';

import {
  OUTPUT_UNIT_OPTIONS,
  type BCToADFieldErrors,
  type BCToADInput,
  type OutputUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BCToADInput;
  errors: BCToADFieldErrors;
  onChange: (next: BCToADInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BcToAdForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<BCToADInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter a BC/BCE year and an AD/CE year. The span accounts for the missing
        year zero: BC + AD − 1.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="bc-year">
          Year BC/BCE
        </label>
        <input
          id="bc-year"
          type="text"
          inputMode="numeric"
          className={inputClass}
          placeholder="Enter BC year"
          value={input.bcYear}
          onChange={(e) => set({ bcYear: e.target.value })}
          aria-invalid={Boolean(errors.bcYear)}
        />
        <FieldError message={errors.bcYear} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ad-year">
          Year AD/CE
        </label>
        <input
          id="ad-year"
          type="text"
          inputMode="numeric"
          className={inputClass}
          placeholder="Enter AD year"
          value={input.adYear}
          onChange={(e) => set({ adYear: e.target.value })}
          aria-invalid={Boolean(errors.adYear)}
        />
        <FieldError message={errors.adYear} />
      </div>

      <div>
        <label className={labelClass} htmlFor="bc-ad-unit">
          Time between
        </label>
        <select
          id="bc-ad-unit"
          className={inputClass}
          value={input.outputUnit}
          onChange={(e) => set({ outputUnit: e.target.value as OutputUnit })}
          aria-invalid={Boolean(errors.outputUnit)}
        >
          {OUTPUT_UNIT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.outputUnit} />
      </div>
    </div>
  );
}
