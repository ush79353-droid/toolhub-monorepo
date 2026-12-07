'use client';

import { DRUG_OPTIONS } from './calculation';
import type {
  CephalexinCatsDrugType,
  CephalexinCatsWeightUnit,
  CephalexinForCatsFieldErrors,
  CephalexinForCatsInput,
  CephalexinForCatsResult,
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
  input: CephalexinForCatsInput;
  errors: CephalexinForCatsFieldErrors;
  result: CephalexinForCatsResult | null;
  onChange: (input: CephalexinForCatsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CephalexinForCatsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CephalexinForCatsInput>) =>
    onChange({ ...input, ...patch });

  const isLiquid = input.drugType.startsWith('liquid_');

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Prescription antibiotic — veterinarian use only. Dose recommendations
        follow MSD Manual / Omni teaching figures; this tool does not prescribe.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Cat and drug details</p>
        <div>
          <label className={labelClass} htmlFor="cfc-weight">
            Your cat&apos;s weight
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="cfc-weight"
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
                set({ weightUnit: e.target.value as CephalexinCatsWeightUnit })
              }
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          <FieldError message={errors.weight} />
        </div>

        <div>
          <label className={labelClass} htmlFor="cfc-dose">
            Dose base
          </label>
          <div className={shellClass}>
            <input
              id="cfc-dose"
              className={inputClass}
              inputMode="decimal"
              value={input.doseBaseMgPerKg}
              onChange={(e) => set({ doseBaseMgPerKg: e.target.value })}
              aria-invalid={Boolean(errors.doseBaseMgPerKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              mg/kg
            </span>
          </div>
          <FieldError message={errors.doseBaseMgPerKg} />
        </div>

        <div>
          <label className={labelClass} htmlFor="cfc-drug">
            Drug type
          </label>
          <select
            id="cfc-drug"
            className={`${selectClass} w-full`}
            value={input.drugType}
            onChange={(e) =>
              set({ drugType: e.target.value as CephalexinCatsDrugType })
            }
          >
            {DRUG_OPTIONS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Dosage</p>
        <div>
          <p className={labelClass}>Amount per dose</p>
          <div className={readClass}>
            {result ? `${result.amountPerDoseMg.toFixed(2)} mg` : '—'}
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
        {result?.rangeWarning ? (
          <p className="text-xs text-amber-800" role="status">
            {result.rangeWarning}
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Amount of medicine</p>
        <div>
          <p className={labelClass}>
            {isLiquid ? 'Liquid per dose' : 'Units per dose'}
          </p>
          <div className={readClass}>
            {result
              ? `${result.medicinePerDose.toFixed(2)} ${result.medicineUnit}`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>
            {isLiquid ? 'Liquid per day' : 'Units per day'}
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
