'use client';

import { DOG_LIFE_EXPECTANCY_BREEDS } from './breeds';
import type {
  DogLifeExpectancyFieldErrors,
  DogLifeExpectancyInput,
  DogLifeExpectancyResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: DogLifeExpectancyInput;
  errors: DogLifeExpectancyFieldErrors;
  result: DogLifeExpectancyResult | null;
  onChange: (input: DogLifeExpectancyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogLifeExpectancyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="dog-life-breed">
            Breed
          </label>
          <select
            id="dog-life-breed"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.breedId}
            onChange={(e) => onChange({ breedId: e.target.value })}
            aria-invalid={Boolean(errors.breedId)}
          >
            {DOG_LIFE_EXPECTANCY_BREEDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.breedId} />
        </div>

        <div>
          <p className={labelClass}>Life expectancy</p>
          <div className={readClass} aria-live="polite">
            {result ? result.lifeExpectancyDisplay : '—'}
          </div>
        </div>

        {result ? (
          <p className="text-sm text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </div>
    </div>
  );
}
