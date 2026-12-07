'use client';

import { DOSE_MG_PER_KG, DRUG_OPTIONS } from './calculation';
import type {
  CephalexinDogsDrugType,
  CephalexinDogsWeightUnit,
  CephalexinForDogsFieldErrors,
  CephalexinForDogsInput,
  CephalexinForDogsResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CephalexinForDogsInput;
  errors: CephalexinForDogsFieldErrors;
  result: CephalexinForDogsResult | null;
  onChange: (input: CephalexinForDogsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CephalexinForDogsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CephalexinForDogsInput>) =>
    onChange({ ...input, ...patch });
  const isLiquid = input.drugType.startsWith('liquid_');

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        The calculated dosage is based on NOAH recommendations and is equal to{' '}
        {DOSE_MG_PER_KG} mg/kg per dose. Veterinarian direction required — not a
        prescription.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cfd-weight">
            Your dog&apos;s weight
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="cfd-weight"
                className={inputClass}
                inputMode="decimal"
                value={input.weight}
                onChange={(e) => set({ weight: e.target.value })}
                aria-invalid={Boolean(errors.weight)}
                autoComplete="off"
              />
            </div>
            <select
              className={selectClass}
              aria-label="Weight unit"
              value={input.weightUnit}
              onChange={(e) =>
                set({ weightUnit: e.target.value as CephalexinDogsWeightUnit })
              }
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          <FieldError message={errors.weight} />
        </div>

        <div>
          <p className={labelClass}>Amount per dose</p>
          <div className={readClass}>
            {result ? `${result.amountPerDoseMg.toFixed(2)} mg` : '—'}
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="cfd-drug">
            Drug type
          </label>
          <select
            id="cfd-drug"
            className={`${selectClass} w-full`}
            value={input.drugType}
            onChange={(e) =>
              set({ drugType: e.target.value as CephalexinDogsDrugType })
            }
          >
            {DRUG_OPTIONS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className={labelClass}>
            {isLiquid ? '~Liquid per dose' : '~Tablets per dose'}
          </p>
          <div className={readClass}>
            {result
              ? `${result.medicinePerDose.toFixed(2)} ${result.medicineUnit}`
              : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Daily dosage</p>
          <div className={readClass}>
            {result ? `${result.dailyDosageMg.toFixed(2)} mg` : '—'}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Assuming 2 doses per day (teaching total only).
          </p>
        </div>

        <div>
          <p className={labelClass}>
            {isLiquid ? '~Liquid per day' : '~Tablets per day'}
          </p>
          <div className={readClass}>
            {result
              ? `${result.medicinePerDay.toFixed(2)} ${result.medicineUnit}`
              : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
