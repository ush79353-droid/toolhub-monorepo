'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  BabyPercentileFieldErrors,
  BabyPercentileInput,
  Sex,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      {children}
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

interface BabyPercentileFormProps {
  input: BabyPercentileInput;
  errors: BabyPercentileFieldErrors;
  onChange: (input: BabyPercentileInput) => void;
}

export function BabyPercentileForm({
  input,
  errors,
  onChange,
}: BabyPercentileFormProps) {
  const set = (patch: Partial<BabyPercentileInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4 rounded-2xl border border-border bg-white p-4 sm:p-5"
      noValidate
      autoComplete="off"
    >
      <div>
        <div className={labelClass}>Is it a boy or a girl?</div>
        <div
          className="flex flex-wrap gap-4"
          role="radiogroup"
          aria-label="Is it a boy or a girl?"
        >
          {(
            [
              ['girl', 'Girl', '♀'],
              ['boy', 'Boy', '♂'],
            ] as const
          ).map(([value, label, icon]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="baby-percentile-sex"
                className="h-4 w-4 accent-primary"
                checked={input.sex === value}
                onChange={() => set({ sex: value as Sex })}
              />
              <span>
                {label} <span aria-hidden>{icon}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <FieldShell error={errors.ageMonths}>
        <div className={labelClass}>
          Age (months)
          <InfoTooltip
            label="Age in months"
            text="WHO Child Growth Standards for infants cover 0–24 completed months. Fractional months (e.g. 6.5) interpolate LMS between neighboring months."
          />
        </div>
        <input
          type="text"
          inputMode="decimal"
          aria-label="Age in months"
          className={`${inputClass} ${errors.ageMonths ? 'border-rose-400' : ''}`}
          placeholder="0–24"
          value={input.ageMonths}
          onChange={(e) => set({ ageMonths: e.target.value })}
        />
      </FieldShell>

      <p className="text-xs text-muted-foreground">
        Optional — enter any measurements you have. Each filled field gets its
        own WHO percentile.
      </p>

      <FieldShell error={errors.weightKg}>
        <div className={labelClass}>Weight (kg)</div>
        <input
          type="text"
          inputMode="decimal"
          aria-label="Weight in kilograms"
          className={`${inputClass} ${errors.weightKg ? 'border-rose-400' : ''}`}
          value={input.weightKg}
          onChange={(e) => set({ weightKg: e.target.value })}
        />
      </FieldShell>

      <FieldShell error={errors.heightCm}>
        <div className={labelClass}>
          Length / height (cm)
          <InfoTooltip
            label="Length or height"
            text="WHO length-for-age applies to recumbent length in infants; standing height may be used when length is unavailable — clinical interpretation may differ."
          />
        </div>
        <input
          type="text"
          inputMode="decimal"
          aria-label="Length or height in centimeters"
          className={`${inputClass} ${errors.heightCm ? 'border-rose-400' : ''}`}
          value={input.heightCm}
          onChange={(e) => set({ heightCm: e.target.value })}
        />
      </FieldShell>

      <FieldShell error={errors.headCm}>
        <div className={labelClass}>Head circumference (cm)</div>
        <input
          type="text"
          inputMode="decimal"
          aria-label="Head circumference in centimeters"
          className={`${inputClass} ${errors.headCm ? 'border-rose-400' : ''}`}
          value={input.headCm}
          onChange={(e) => set({ headCm: e.target.value })}
        />
      </FieldShell>

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}