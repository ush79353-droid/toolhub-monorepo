'use client';

import { DOG_BMI_BREEDS } from './breeds';
import type {
  DogBmiFieldErrors,
  DogBmiInput,
  DogBmiResult,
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
  input: DogBmiInput;
  errors: DogBmiFieldErrors;
  result: DogBmiResult | null;
  onChange: (input: DogBmiInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogBmiForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogBmiInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dog-bmi-breed">
            Breed
          </label>
          <select
            id="dog-bmi-breed"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.breedId}
            onChange={(e) => set({ breedId: e.target.value })}
            aria-invalid={Boolean(errors.breedId)}
          >
            {DOG_BMI_BREEDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.breedId} />
        </div>

        <div>
          <label className={labelClass} htmlFor="dog-bmi-h">
            Height (shoulder / withers)
          </label>
          <div className={shellClass}>
            <input
              id="dog-bmi-h"
              className={inputClass}
              inputMode="decimal"
              value={input.heightCm}
              onChange={(e) => set({ heightCm: e.target.value })}
              aria-invalid={Boolean(errors.heightCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.heightCm} />
        </div>

        <div>
          <label className={labelClass} htmlFor="dog-bmi-w">
            Weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-bmi-w"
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
          <p className={labelClass}>BMI</p>
          <div className={readClass}>
            {result ? result.bmi.toFixed(2) : '—'}
          </div>
        </div>

        {result ? (
          <p className="text-sm text-accent">
            {result.statusLabel} ({result.rangeLow}–{result.rangeHigh} for{' '}
            {result.breedName})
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
