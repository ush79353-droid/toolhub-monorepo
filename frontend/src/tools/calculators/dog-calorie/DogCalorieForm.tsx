'use client';

import { DOG_ACTIVITIES } from './activities';
import type {
  DogCalorieFieldErrors,
  DogCalorieInput,
  DogCalorieResult,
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
  input: DogCalorieInput;
  errors: DogCalorieFieldErrors;
  result: DogCalorieResult | null;
  onChange: (input: DogCalorieInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogCalorieForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DogCalorieInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">
          How many calories does my dog need?
        </p>

        <div>
          <label className={labelClass} htmlFor="dog-cal-act">
            Activity
          </label>
          <select
            id="dog-cal-act"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.activityId}
            onChange={(e) =>
              set({
                activityId: e.target.value as DogCalorieInput['activityId'],
              })
            }
          >
            {DOG_ACTIVITIES.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="dog-cal-w">
            Weight
          </label>
          <div className={shellClass}>
            <input
              id="dog-cal-w"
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
          <p className={labelClass}>Your dog needs</p>
          <div className={readClass}>
            {result ? `${result.kcalPerDay.toFixed(0)} kcal/day` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-medium text-accent">
          Do you also want to calculate the…
        </p>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showFoodAmount}
            onChange={(e) => set({ showFoodAmount: e.target.checked })}
          />
          Amount of food
        </label>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showFoodEnergy}
            onChange={(e) => set({ showFoodEnergy: e.target.checked })}
          />
          Calorie content of a specific food
        </label>

        {input.showFoodAmount || input.showFoodEnergy ? (
          <div className="space-y-3 pt-1">
            <p className="text-sm font-medium text-accent">
              How much food is that?
            </p>
            <div>
              <label className={labelClass} htmlFor="dog-cal-e">
                Energy content in food
              </label>
              <div className={shellClass}>
                <input
                  id="dog-cal-e"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.energyKcalPer100g}
                  onChange={(e) => set({ energyKcalPer100g: e.target.value })}
                  aria-invalid={Boolean(errors.energyKcalPer100g)}
                  autoComplete="off"
                />
                <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                  kcal/100g
                </span>
              </div>
              <FieldError message={errors.energyKcalPer100g} />
            </div>
            <div>
              <p className={labelClass}>Your dog should eat</p>
              <div className={readClass}>
                {result?.gramsPerDay != null
                  ? `${result.gramsPerDay.toFixed(0)} g/day`
                  : '—'}
              </div>
            </div>
            {input.showFoodAmount ? (
              <>
                <div>
                  <label className={labelClass} htmlFor="dog-cal-d">
                    How many days do you need food for
                  </label>
                  <div className={shellClass}>
                    <input
                      id="dog-cal-d"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.days}
                      onChange={(e) => set({ days: e.target.value })}
                      aria-invalid={Boolean(errors.days)}
                      autoComplete="off"
                    />
                  </div>
                  <FieldError message={errors.days} />
                </div>
                <div>
                  <p className={labelClass}>
                    Amount of food for given number of days
                  </p>
                  <div className={readClass}>
                    {result?.gramsForDays != null
                      ? `${result.gramsForDays.toFixed(0)} g`
                      : '—'}
                  </div>
                </div>
              </>
            ) : null}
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
