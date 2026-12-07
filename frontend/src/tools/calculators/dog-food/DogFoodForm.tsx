'use client';

import { DOG_FOOD_TYPES } from './types-factors';
import type {
  DogFoodFieldErrors,
  DogFoodInput,
  DogFoodResult,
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
  input: DogFoodInput;
  errors: DogFoodFieldErrors;
  result: DogFoodResult | null;
  onChange: (input: DogFoodInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogFoodForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogFoodInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">Dog&apos;s characteristics</p>
        <div>
          <label className={labelClass} htmlFor="dog-food-type">
            Type
          </label>
          <select
            id="dog-food-type"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.typeId}
            onChange={(e) =>
              set({ typeId: e.target.value as DogFoodInput['typeId'] })
            }
          >
            {DOG_FOOD_TYPES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="dog-food-w">
            Body weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-food-w"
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
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">
          Dog&apos;s calorie requirements
        </p>
        <div>
          <p className={labelClass}>Resting daily calories</p>
          <div className={readClass}>
            {result ? `${result.restingCalories.toFixed(0)} cal` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Total daily calories</p>
          <div className={readClass}>
            {result ? `${result.totalCalories.toFixed(0)} cal` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <label className="flex items-center gap-2 text-sm font-medium text-accent">
          <input
            type="checkbox"
            checked={input.showFeeding}
            onChange={(e) => set({ showFeeding: e.target.checked })}
          />
          Feeding amount
        </label>
        {input.showFeeding ? (
          <div className="space-y-3 pt-1">
            <div>
              <label className={labelClass} htmlFor="dog-food-cup">
                Calories per cup of food
              </label>
              <div className={shellClass}>
                <input
                  id="dog-food-cup"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.caloriesPerCup}
                  onChange={(e) => set({ caloriesPerCup: e.target.value })}
                  aria-invalid={Boolean(errors.caloriesPerCup)}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  cal/cup
                </span>
              </div>
              <FieldError message={errors.caloriesPerCup} />
            </div>
            <div>
              <p className={labelClass}>Feeding amount</p>
              <div className={readClass}>
                {result?.cupsPerDay != null
                  ? `${result.cupsPerDay.toFixed(2)} cups/day`
                  : '—'}
              </div>
            </div>
          </div>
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
