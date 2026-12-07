'use client';

import { DOG_CHOCOLATE_TYPES } from './chocolates';
import type {
  DogChocolateToxicityFieldErrors,
  DogChocolateToxicityInput,
  DogChocolateToxicityResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: DogChocolateToxicityInput;
  errors: DogChocolateToxicityFieldErrors;
  result: DogChocolateToxicityResult | null;
  onChange: (input: DogChocolateToxicityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogChocolateToxicityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DogChocolateToxicityInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p
        className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-relaxed text-rose-950"
        role="alert"
      >
        Any chocolate ingestion can be an emergency. Contact a veterinarian or
        poison hotline immediately — do not wait on this estimate.
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dog-choc-w">
            Dog weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-choc-w"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => set({ weightKg: e.target.value })}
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
          <label className={labelClass} htmlFor="dog-choc-t">
            Chocolate type
          </label>
          <select
            id="dog-choc-t"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.chocolateTypeId}
            onChange={(e) =>
              set({
                chocolateTypeId: e.target
                  .value as DogChocolateToxicityInput['chocolateTypeId'],
              })
            }
          >
            {DOG_CHOCOLATE_TYPES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="dog-choc-a">
            Amount eaten
          </label>
          <div className={shellClass}>
            <input
              id="dog-choc-a"
              className={inputClass}
              inputMode="decimal"
              value={input.amountGrams}
              onChange={(e) => set({ amountGrams: e.target.value })}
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
        </div>
        <div>
          <p className={labelClass}>Total methylxanthines received</p>
          <div className={readClass}>
            {result ? `${result.totalMethylxanthinesMg.toFixed(1)} mg` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-sm font-medium text-accent">{result.prognosis}</p>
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
