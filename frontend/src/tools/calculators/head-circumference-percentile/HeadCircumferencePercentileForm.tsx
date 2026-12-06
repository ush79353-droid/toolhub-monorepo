'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  AgeUnit,
  HeadCircUnit,
  HeadCircumferencePercentileFieldErrors,
  HeadCircumferencePercentileInput,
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

interface HeadCircumferencePercentileFormProps {
  input: HeadCircumferencePercentileInput;
  errors: HeadCircumferencePercentileFieldErrors;
  onChange: (input: HeadCircumferencePercentileInput) => void;
}

export function HeadCircumferencePercentileForm({
  input,
  errors,
  onChange,
}: HeadCircumferencePercentileFormProps) {
  const set = (patch: Partial<HeadCircumferencePercentileInput>) =>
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
                name="hcfa-sex"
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
            text="WHO head circumference-for-age covers birth to 60 completed months (5 years). Ages 25–36 months use CDC HCAGEINF LMS; other ages use WHO 2006. Outside 0–60 months is rejected."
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
        <div className={labelClass}>Head circumference</div>
        <FieldShell error={errors.headCirc}>
          <input
            type="text"
            inputMode="decimal"
            aria-label="Head circumference"
            className={inputClass}
            value={input.headCirc}
            onChange={(e) => set({ headCirc: e.target.value })}
          />
          <select
            aria-label="Head circumference unit"
            className={selectClass}
            value={input.headCircUnit}
            onChange={(e) =>
              set({ headCircUnit: e.target.value as HeadCircUnit })
            }
          >
            <option value="cm">cm</option>
            <option value="in">in</option>
          </select>
        </FieldShell>
        {errors.headCirc ? (
          <p className="mt-1 text-xs text-rose-600">{errors.headCirc}</p>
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