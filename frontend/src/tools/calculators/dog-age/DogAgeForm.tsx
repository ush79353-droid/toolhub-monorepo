'use client';

import type {
  DogAgeFieldErrors,
  DogAgeInput,
  DogAgeResult,
  DogBreedMode,
  DogSize,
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
  input: DogAgeInput;
  errors: DogAgeFieldErrors;
  result: DogAgeResult | null;
  onChange: (input: DogAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogAgeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogAgeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Breed</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['labrador', 'Labrador'],
                ['other', 'Other'],
              ] as const
            ).map(([id, label]: readonly [DogBreedMode, string]) => (
              <label
                key={id}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="dog-breed"
                  checked={input.breed === id}
                  onChange={() => set({ breed: id })}
                />
                {label}
              </label>
            ))}
          </div>
          {input.breed === 'labrador' ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Uses the UCSD Labrador research formula: human = 16 × ln(dog) + 31.
            </p>
          ) : null}
        </fieldset>

        {input.breed === 'other' ? (
          <fieldset>
            <legend className={labelClass}>Dog size</legend>
            <div className="flex flex-col gap-2">
              {(
                [
                  ['small', 'Small (≤20 lb)'],
                  ['medium', 'Medium (21–50 lb)'],
                  ['large', 'Large (>50 lb)'],
                ] as const
              ).map(([id, label]: readonly [DogSize, string]) => (
                <label
                  key={id}
                  className="flex items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="dog-size"
                    checked={input.size === id}
                    onChange={() => set({ size: id })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        <fieldset>
          <legend className={labelClass}>Convert</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="dog-dir"
                checked={input.direction === 'dog_to_human'}
                onChange={() => set({ direction: 'dog_to_human' })}
              />
              Dog → human
            </label>
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="dog-dir"
                checked={input.direction === 'human_to_dog'}
                onChange={() => set({ direction: 'human_to_dog' })}
              />
              Human → dog
            </label>
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dog-age-v">
            {input.direction === 'dog_to_human' ? 'Dog age' : 'Human age'}
          </label>
          <div className={shellClass}>
            <input
              id="dog-age-v"
              className={inputClass}
              inputMode="decimal"
              value={input.value}
              onChange={(e) => set({ value: e.target.value })}
              aria-invalid={Boolean(errors.value)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              years
            </span>
          </div>
          <FieldError message={errors.value} />
        </div>

        <div>
          <p className={labelClass}>
            {input.direction === 'dog_to_human' ? 'Human age' : 'Dog age'}
          </p>
          <div className={readClass}>
            {result
              ? `${(input.direction === 'dog_to_human'
                  ? result.humanYears
                  : result.dogYears
                ).toFixed(2)} years`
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
