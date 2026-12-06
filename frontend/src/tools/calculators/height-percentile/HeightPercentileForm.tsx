'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  AgeUnit,
  HeightPercentileFieldErrors,
  HeightPercentileInput,
  HeightUnit,
  Sex,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-r-lg border-l border-border bg-muted/30 px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface HeightPercentileFormProps {
  input: HeightPercentileInput;
  errors: HeightPercentileFieldErrors;
  onChange: (input: HeightPercentileInput) => void;
}

export function HeightPercentileForm({
  input,
  errors,
  onChange,
}: HeightPercentileFormProps) {
  const set = (patch: Partial<HeightPercentileInput>) =>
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
                name="lhfa-sex"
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

      <div>
        <div className={labelClass}>
          Age
          <InfoTooltip
            label="Age"
            text="WHO length/height-for-age covers birth to 60 completed months (5 years). Under 24 months the reference expects recumbent length; from 24 months onward, standing height."
          />
        </div>
        <FieldShell error={errors.age}>
          <input
            type="text"
            inputMode="decimal"
            aria-label="Age"
            className={inputClass}
            value={input.age}
            onChange={(e) => set({ age: e.target.value })}
          />
          <select
            aria-label="Age unit"
            className={selectClass}
            value={input.ageUnit}
            onChange={(e) => set({ ageUnit: e.target.value as AgeUnit })}
          >
            <option value="mos">mos</option>
            <option value="yrs">yrs</option>
          </select>
        </FieldShell>
        {errors.age ? (
          <p className="mt-1 text-xs text-rose-600">{errors.age}</p>
        ) : null}
      </div>

      <div>
        <div className={labelClass}>
          Height / Length
          <InfoTooltip
            label="Height or length"
            text="Measure recumbent length before 24 months and standing height from 24 months onward, per WHO. Enter cm or inches — units change display only."
          />
        </div>
        <FieldShell error={errors.height}>
          <input
            type="text"
            inputMode="decimal"
            aria-label="Height or length"
            className={inputClass}
            value={input.height}
            onChange={(e) => set({ height: e.target.value })}
          />
          <select
            aria-label="Height unit"
            className={selectClass}
            value={input.heightUnit}
            onChange={(e) => set({ heightUnit: e.target.value as HeightUnit })}
          >
            <option value="cm">cm</option>
            <option value="in">in</option>
          </select>
        </FieldShell>
        {errors.height ? (
          <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}