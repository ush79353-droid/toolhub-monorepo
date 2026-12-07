'use client';

import { RAISIN_SIZES } from './calculation';
import type {
  DogRaisinToxicityFieldErrors,
  DogRaisinToxicityInput,
  DogRaisinToxicityResult,
  RaisinSizeId,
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
  input: DogRaisinToxicityInput;
  errors: DogRaisinToxicityFieldErrors;
  result: DogRaisinToxicityResult | null;
  onChange: (input: DogRaisinToxicityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogRaisinToxicityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DogRaisinToxicityInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Amounts are only a suggestion, not medical advice. Contact a
        veterinarian immediately if any raisins or grapes were eaten.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dog-raisin-weight">
            Dog&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-raisin-weight"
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
          <label className={labelClass} htmlFor="dog-raisin-size">
            Size of raisins
          </label>
          <select
            id="dog-raisin-size"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.raisinSize}
            onChange={(e) =>
              set({ raisinSize: e.target.value as RaisinSizeId })
            }
          >
            {RAISIN_SIZES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className={labelClass}>Toxic amount of raisins</p>
          <div className={readClass}>
            {result ? `${result.toxicAmountGrams.toFixed(2)} g` : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Approximate toxic number of raisins</p>
          <div className={readClass}>
            {result ? result.approximateRaisinCount.toFixed(1) : '—'}
          </div>
        </div>
      </div>
    </div>
  );
}
