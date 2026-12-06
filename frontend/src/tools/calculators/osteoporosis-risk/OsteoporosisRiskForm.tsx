'use client';

import { OsteoporosisRiskResults } from './OsteoporosisRiskResults';
import { convertWeightDisplay } from './validation';
import type {
  OsteoporosisRiskFieldErrors,
  OsteoporosisRiskInput,
  OsteoporosisRiskResult,
  PatientSex,
  WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: OsteoporosisRiskInput;
  errors: OsteoporosisRiskFieldErrors;
  result: OsteoporosisRiskResult | null;
  onChange: (input: OsteoporosisRiskInput) => void;
}

export function OsteoporosisRiskForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<OsteoporosisRiskInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Osteoporosis Self-Assessment Tool (OST) from age and weight — educational
        screening only. Nothing is preselected; inputs stay in this session only.
      </p>

      <div>
        <div className={labelClass}>Sex</div>
        <div className="flex flex-wrap gap-4" role="radiogroup" aria-label="Sex">
          {(
            [
              ['female', 'Female'],
              ['male', 'Male'],
            ] as const
          ).map(([v, label]) => (
            <label
              key={v}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ost-sex"
                checked={input.sex === v}
                onChange={() => set({ sex: v as PatientSex })}
              />
              {label}
            </label>
          ))}
        </div>
        {errors.sex ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.sex}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ost-age">
          Age
        </label>
        <div className={shellClass}>
          <input
            id="ost-age"
            className={inputClass}
            inputMode="decimal"
            value={input.ageYears}
            onChange={(e) => set({ ageYears: e.target.value })}
            aria-invalid={Boolean(errors.ageYears)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">years</span>
        </div>
        {errors.ageYears ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.ageYears}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ost-weight">
          Weight
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ost-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
              autoComplete="off"
            />
          </div>
          <select
            aria-label="Weight unit"
            className={selectClass}
            value={input.weightUnit}
            onChange={(e) => {
              const next = e.target.value as WeightUnit;
              set({
                weightUnit: next,
                weight: convertWeightDisplay(
                  input.weight,
                  input.weightUnit,
                  next,
                ),
              });
            }}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-rose-600" role="alert">
            {errors.weight}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <OsteoporosisRiskResults result={result} />
    </form>
  );
}