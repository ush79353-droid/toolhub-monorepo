'use client';

import { convertWeightUnit } from './validation';
import type {
  DogWalkingBenefitsFieldErrors,
  DogWalkingBenefitsInput,
  DogWalkingBenefitsResult,
  PlayActivity,
  WalkingPace,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-center text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

const PLAY_OPTIONS: { value: PlayActivity; label: string }[] = [
  { value: 'none', label: 'No additional activity' },
  { value: 'fetch', label: 'Playing fetch' },
  { value: 'tug-of-war', label: 'Tug of war' },
];

interface Props {
  input: DogWalkingBenefitsInput;
  errors: DogWalkingBenefitsFieldErrors;
  result: DogWalkingBenefitsResult | null;
  onChange: (input: DogWalkingBenefitsInput) => void;
}

export function DogWalkingBenefitsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DogWalkingBenefitsInput>) =>
    onChange({ ...input, ...patch });

  const switchWeightUnit = (unit: WeightUnit) => {
    onChange(convertWeightUnit(input, unit));
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimates calories from walking (and optional play) using Compendium MET
        values and gross kcal = MET × 3.5 × kg × min ÷ 200. Educational only —
        not medical advice.
      </p>

      <fieldset>
        <legend className={labelClass}>Walking pace</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          {(
            [
              ['leisurely', 'Leisurely walk'],
              ['brisk', 'Brisk walk'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="dog-walk-pace"
                className="accent-[var(--accent)]"
                checked={input.pace === value}
                onChange={() => set({ pace: value as WalkingPace })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="dog-walk-hours">
          How long do you walk your dog for daily
        </label>
        <div className="flex items-center gap-2">
          <div className={`${shellClass} max-w-[5.5rem]`}>
            <input
              id="dog-walk-hours"
              className={inputClass}
              inputMode="numeric"
              value={input.walkHours}
              onChange={(e) => set({ walkHours: e.target.value })}
              aria-invalid={Boolean(errors.walkHours)}
              autoComplete="off"
              placeholder="0"
            />
          </div>
          <span className="text-xs text-muted-foreground">h</span>
          <span className="text-muted-foreground">:</span>
          <div className={`${shellClass} max-w-[5.5rem]`}>
            <input
              id="dog-walk-minutes"
              className={inputClass}
              inputMode="numeric"
              value={input.walkMinutes}
              onChange={(e) => set({ walkMinutes: e.target.value })}
              aria-invalid={Boolean(errors.walkMinutes)}
              autoComplete="off"
              placeholder="0"
            />
          </div>
          <span className="text-xs text-muted-foreground">m</span>
        </div>
        {errors.walkHours ? (
          <p className="mt-1 text-xs text-rose-600">{errors.walkHours}</p>
        ) : null}
        {errors.walkMinutes ? (
          <p className="mt-1 text-xs text-rose-600">{errors.walkMinutes}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dog-walk-weight">
          Your weight
        </label>
        <div className="flex gap-2">
          <div className={`${shellClass} flex-1`}>
            <input
              id="dog-walk-weight"
              className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
              autoComplete="off"
            />
          </div>
          <select
            className={`${selectClass} w-[4.5rem]`}
            value={input.weightUnit}
            onChange={(e) => switchWeightUnit(e.target.value as WeightUnit)}
            aria-label="Weight unit"
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.weight}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dog-walk-play">
          How often does your dog play
        </label>
        <select
          id="dog-walk-play"
          className={`${selectClass} w-full`}
          value={input.playActivity}
          onChange={(e) =>
            set({ playActivity: e.target.value as PlayActivity })
          }
        >
          {PLAY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {input.playActivity !== 'none' ? (
        <div>
          <label className={labelClass} htmlFor="dog-play-hours">
            Additional play duration
          </label>
          <div className="flex items-center gap-2">
            <div className={`${shellClass} max-w-[5.5rem]`}>
              <input
                id="dog-play-hours"
                className={inputClass}
                inputMode="numeric"
                value={input.playHours}
                onChange={(e) => set({ playHours: e.target.value })}
                aria-invalid={Boolean(errors.playHours)}
                autoComplete="off"
              />
            </div>
            <span className="text-xs text-muted-foreground">h</span>
            <span className="text-muted-foreground">:</span>
            <div className={`${shellClass} max-w-[5.5rem]`}>
              <input
                id="dog-play-minutes"
                className={inputClass}
                inputMode="numeric"
                value={input.playMinutes}
                onChange={(e) => set({ playMinutes: e.target.value })}
                aria-invalid={Boolean(errors.playMinutes)}
                autoComplete="off"
              />
            </div>
            <span className="text-xs text-muted-foreground">m</span>
          </div>
          {errors.playHours ? (
            <p className="mt-1 text-xs text-rose-600">{errors.playHours}</p>
          ) : null}
          {errors.playMinutes ? (
            <p className="mt-1 text-xs text-rose-600">{errors.playMinutes}</p>
          ) : null}
        </div>
      ) : null}

      <div className="space-y-3 pt-1">
        {result ? (
          <>
            <div className="text-center">
              <p className="text-3xl font-semibold tabular-nums text-accent">
                {result.formattedCaloriesPerDay}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                calories every day
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                or {result.formattedCaloriesPerWeek} calories every week
              </p>
              <p className="text-sm text-muted-foreground">
                or {result.formattedCaloriesPerMonth} calories every month
              </p>
              <p className="text-sm text-muted-foreground">
                or {result.formattedCaloriesPerYear} calories every year
              </p>
            </div>

            <div className="space-y-2 border-t border-border pt-4">
              <h3 className="text-sm font-semibold text-accent">
                And here is the summary of the physical benefits of walking your
                dog:
              </h3>
              <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm leading-relaxed text-accent">
                By walking your dog for {result.dailyDurationLabel} every day for
                a year, you spend{' '}
                <strong>{result.formattedAnnualHoursOutside} hours</strong>{' '}
                outside the house.
              </div>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                <li>
                  <strong className="font-medium text-accent">
                    Cardiovascular health
                  </strong>{' '}
                  — regular walks support the widely cited ~150 minutes per week
                  of moderate activity goal.
                </li>
                <li>
                  <strong className="font-medium text-accent">
                    Blood pressure
                  </strong>{' '}
                  — dog owners who walk regularly often report lower average
                  blood pressure in population studies.
                </li>
                <li>
                  <strong className="font-medium text-accent">
                    Cholesterol
                  </strong>{' '}
                  — sustained moderate activity can help manage lipid profiles
                  alongside diet and medical care.
                </li>
                <li>
                  <strong className="font-medium text-accent">Stress</strong> —
                  time outdoors with a pet is associated with lower stress and
                  calmer mood in observational research.
                </li>
                <li>
                  <strong className="font-medium text-accent">
                    Immune system
                  </strong>{' '}
                  — moderate habitual activity supports general health; not a
                  substitute for clinical immunology advice.
                </li>
                <li>
                  <strong className="font-medium text-accent">
                    Social interactions
                  </strong>{' '}
                  — walking often sparks conversations with other owners and
                  neighbors.
                </li>
                <li>
                  <strong className="font-medium text-accent">
                    Sleep quality
                  </strong>{' '}
                  — daylight walks can reinforce healthy sleep-wake routines.
                </li>
              </ul>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {result.disclaimer}
              </p>
            </div>
          </>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter your weight and walk duration to see estimated calories and a
            benefits summary.
          </p>
        )}
        {errors.form ? (
          <p className="text-xs text-rose-600">{errors.form}</p>
        ) : null}
      </div>
    </div>
  );
}