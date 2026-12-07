'use client';

import type {
  DogWaterActivity,
  DogWaterIntakeFieldErrors,
  DogWaterIntakeInput,
  DogWaterIntakeResult,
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
const radioRowClass = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: DogWaterIntakeInput;
  errors: DogWaterIntakeFieldErrors;
  result: DogWaterIntakeResult | null;
  onChange: (input: DogWaterIntakeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogWaterIntakeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DogWaterIntakeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Informational only — water needs should be double-checked with a
        veterinarian.
      </p>

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Activity level</legend>
          <div className={radioRowClass}>
            {(
              [
                ['low', 'Low'],
                ['medium', 'Medium'],
                ['high', 'High'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="dog-water-activity"
                  checked={input.activity === value}
                  onChange={() => set({ activity: value as DogWaterActivity })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dog-water-weight">
            Weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-water-weight"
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
          <p className={labelClass}>Daily water intake</p>
          <div className={readClass}>
            {result ? `${result.dailyWaterMl.toFixed(0)} mL/day` : '—'}
          </div>
        </div>
      </div>
    </div>
  );
}
