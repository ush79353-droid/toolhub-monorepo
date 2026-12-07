'use client';

import { CHOCOLATE_TYPES } from './chocolates';
import type {
  CatChocolateToxicityFieldErrors,
  CatChocolateToxicityInput,
  CatChocolateToxicityResult,
  ChocolateTypeId,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CatChocolateToxicityInput;
  errors: CatChocolateToxicityFieldErrors;
  result: CatChocolateToxicityResult | null;
  onChange: (input: CatChocolateToxicityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatChocolateToxicityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-relaxed text-rose-950"
        role="alert"
      >
        Chocolate can poison cats. If your cat ate any chocolate — or looks
        unwell — contact a veterinarian or animal poison hotline immediately.
        This tool is an educational screen only.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cct-weight">
            Your cat&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="cct-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) =>
                onChange({ ...input, weightKg: e.target.value })
              }
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>

        <div>
          <label className={labelClass} htmlFor="cct-type">
            Chocolate type
          </label>
          <select
            id="cct-type"
            className={selectClass}
            value={input.chocolateTypeId}
            onChange={(e) =>
              onChange({
                ...input,
                chocolateTypeId: e.target.value as ChocolateTypeId,
              })
            }
          >
            {CHOCOLATE_TYPES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="cct-amount">
            Amount eaten
          </label>
          <div className={shellClass}>
            <input
              id="cct-amount"
              className={inputClass}
              inputMode="decimal"
              value={input.amountGrams}
              onChange={(e) =>
                onChange({ ...input, amountGrams: e.target.value })
              }
              aria-invalid={Boolean(errors.amountGrams)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              g
            </span>
          </div>
          <FieldError message={errors.amountGrams} />
        </div>

        <div>
          <p className={labelClass}>Methylxanthines dose</p>
          <div className={readClass}>
            {result ? `${result.doseMgPerKg.toFixed(2)} mg/kg` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Theobromine ≈ {result.theobromineDoseMgPerKg.toFixed(2)} mg/kg;
              caffeine ≈ {result.caffeineDoseMgPerKg.toFixed(2)} mg/kg
            </p>
          ) : null}
        </div>

        <div>
          <p className={labelClass}>Total methylxanthines received</p>
          <div className={readClass}>
            {result ? `${result.totalMethylxanthinesMg.toFixed(2)} mg` : '—'}
          </div>
        </div>

        {result ? (
          <p className="rounded-lg border border-border bg-white px-3 py-2 text-xs leading-relaxed text-accent">
            <span className="font-medium">Prognosis: </span>
            {result.prognosis}
          </p>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
