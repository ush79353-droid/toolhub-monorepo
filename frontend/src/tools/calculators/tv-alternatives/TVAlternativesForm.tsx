'use client';

import type { ReactNode } from 'react';
import {
  EXAMPLE_PATCH,
  type CyclingIntensity,
  type PlanMode,
  type ReductionMode,
  type TVAlternativesInput,
  type TVFieldErrors,
  type WalkJogActivity,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: TVAlternativesInput;
  errors: TVFieldErrors;
  onChange: (next: TVAlternativesInput) => void;
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function TVAlternativesForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TVAlternativesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate time you could reclaim by watching less TV and explore exercise,
        reading, and learning alternatives. TV can be restful—this is opportunity
        cost, not shame.
      </p>

      <button
        type="button"
        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
        onClick={() => onChange({ ...input, ...EXAMPLE_PATCH })}
      >
        Load example (3 h/day × 7, stop TV)
      </button>

      <Section
        title="Your TV watching habits"
        open={input.habitsOpen}
        onToggle={() => set({ habitsOpen: !input.habitsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tv-hours">
            How many hours do you watch TV per day?
          </label>
          <input
            id="tv-hours"
            type="number"
            min={0}
            max={24}
            step="any"
            className={inputClass}
            value={input.dailyTVHours}
            onChange={(e) => set({ dailyTVHours: e.target.value })}
          />
          {errors.dailyTVHours ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.dailyTVHours}
            </p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-days">
            How many days per week do you watch TV?
          </label>
          <input
            id="tv-days"
            type="number"
            min={0}
            max={7}
            step={1}
            className={inputClass}
            value={input.tvDaysPerWeek}
            onChange={(e) => set({ tvDaysPerWeek: e.target.value })}
          />
          {errors.tvDaysPerWeek ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.tvDaysPerWeek}
            </p>
          ) : null}
        </div>

        <fieldset>
          <legend className={labelClass}>I will</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['stop', 'Stop watching TV at all'],
                ['hours', 'Reduce by hours per viewing day'],
                ['percentage', 'Reduce by percentage'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="inline-flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="tv-reduction"
                  checked={input.reductionMode === value}
                  onChange={() =>
                    set({ reductionMode: value as ReductionMode })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.reductionMode === 'hours' ? (
          <div>
            <label className={labelClass} htmlFor="tv-red-h">
              Hours reduced per viewing day
            </label>
            <input
              id="tv-red-h"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.reductionHours}
              onChange={(e) => set({ reductionHours: e.target.value })}
            />
            {errors.reductionHours ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.reductionHours}
              </p>
            ) : null}
          </div>
        ) : null}

        {input.reductionMode === 'percentage' ? (
          <div>
            <label className={labelClass} htmlFor="tv-red-p">
              Reduction percentage (0–100%)
            </label>
            <input
              id="tv-red-p"
              type="number"
              min={0}
              max={100}
              step="any"
              className={inputClass}
              value={input.reductionPercentage}
              onChange={(e) => set({ reductionPercentage: e.target.value })}
            />
            {errors.reductionPercentage ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.reductionPercentage}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="flex gap-2">
          {(
            [
              ['explore', 'Explore alternatives'],
              ['allocate', 'Create my plan'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`h-9 flex-1 rounded-lg border text-xs font-medium ${
                input.planMode === value
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
              onClick={() => set({ planMode: value as PlanMode })}
            >
              {label}
            </button>
          ))}
        </div>
        <p className={hintClass}>
          Explore shows each activity as if it used 100% of reclaimed time.
          Allocate splits the same hours without double-counting.
        </p>

        {input.planMode === 'allocate' ? (
          <div className="space-y-2">
            {(
              [
                ['allocCycling', 'Cycling %'],
                ['allocWalkJog', 'Walk / jog / run %'],
                ['allocReading', 'Reading %'],
                ['allocLearning', 'Learning %'],
                ['allocCustom', 'Custom %'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`tv-${key}`}>
                  {label}
                </label>
                <input
                  id={`tv-${key}`}
                  type="number"
                  min={0}
                  max={100}
                  step="any"
                  className={inputClass}
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
                {errors[key] ? (
                  <p className="mt-1 text-xs text-destructive">{errors[key]}</p>
                ) : null}
              </div>
            ))}
            {errors.allocation ? (
              <p className="text-xs text-destructive">{errors.allocation}</p>
            ) : null}
            <div>
              <label className={labelClass} htmlFor="tv-custom-name">
                Custom activity name
              </label>
              <input
                id="tv-custom-name"
                type="text"
                className={inputClass}
                value={input.customActivityName}
                onChange={(e) => set({ customActivityName: e.target.value })}
              />
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Personal details (optional)"
        open={input.personalOpen}
        onToggle={() => set({ personalOpen: !input.personalOpen })}
      >
        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="tv-weight">
              Your weight
            </label>
            <input
              id="tv-weight"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
            />
            {errors.weight ? (
              <p className="mt-1 text-xs text-destructive">{errors.weight}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tv-wunit">
              Unit
            </label>
            <select
              id="tv-wunit"
              className={inputClass}
              value={input.weightUnit}
              onChange={(e) =>
                set({ weightUnit: e.target.value as WeightUnit })
              }
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-age">
            Age (years, optional)
          </label>
          <input
            id="tv-age"
            type="number"
            min={0}
            step={1}
            className={inputClass}
            value={input.age}
            onChange={(e) => set({ age: e.target.value })}
          />
          {errors.age ? (
            <p className="mt-1 text-xs text-destructive">{errors.age}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-country">
            Country (optional label)
          </label>
          <input
            id="tv-country"
            type="text"
            className={inputClass}
            value={input.country}
            onChange={(e) => set({ country: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-le">
            Life expectancy reference (years, optional)
          </label>
          <input
            id="tv-le"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.lifeExpectancy}
            onChange={(e) => set({ lifeExpectancy: e.target.value })}
          />
          {errors.lifeExpectancy ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.lifeExpectancy}
            </p>
          ) : null}
          <p className={hintClass}>
            Population-level statistic only—not an individual prediction. This
            tool does not estimate extra years of life from exercise.
          </p>
        </div>
      </Section>

      <Section
        title="Physical activity alternatives"
        open={input.activitiesOpen}
        onToggle={() => set({ activitiesOpen: !input.activitiesOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tv-cycle">
            Cycling intensity
          </label>
          <select
            id="tv-cycle"
            className={inputClass}
            value={input.cyclingIntensity}
            onChange={(e) =>
              set({
                cyclingIntensity: e.target.value as CyclingIntensity,
              })
            }
          >
            <option value="leisure">Leisure (~4 MET)</option>
            <option value="moderate">Moderate (~6.8 MET)</option>
            <option value="vigorous">Vigorous (~10 MET)</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="tv-walk">
            Walk / jog / run
          </label>
          <select
            id="tv-walk"
            className={inputClass}
            value={input.walkJogActivity}
            onChange={(e) =>
              set({ walkJogActivity: e.target.value as WalkJogActivity })
            }
          >
            <option value="slow-walk">Slow walking</option>
            <option value="normal-walk">Normal walking</option>
            <option value="brisk-walk">Brisk walking</option>
            <option value="light-jog">Light jogging</option>
            <option value="jog">Jogging</option>
            <option value="run">Running</option>
          </select>
        </div>
        <p className={hintClass}>
          Calories use approximate METs vs a ~1.3 MET TV baseline for
          incremental estimates. Enter weight for calorie results.
        </p>
      </Section>

      <Section
        title="What if you used this time to read?"
        open={input.readingOpen}
        onToggle={() => set({ readingOpen: !input.readingOpen })}
      >
        <div className="grid gap-2 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="tv-wpm">
              Words / minute
            </label>
            <input
              id="tv-wpm"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.readingWpm}
              onChange={(e) => set({ readingWpm: e.target.value })}
            />
            {errors.readingWpm ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.readingWpm}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tv-wpp">
              Words / page
            </label>
            <input
              id="tv-wpp"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.wordsPerPage}
              onChange={(e) => set({ wordsPerPage: e.target.value })}
            />
            {errors.wordsPerPage ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.wordsPerPage}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="tv-ppb">
              Pages / book
            </label>
            <input
              id="tv-ppb"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.pagesPerBook}
              onChange={(e) => set({ pagesPerBook: e.target.value })}
            />
            {errors.pagesPerBook ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.pagesPerBook}
              </p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section
        title="What could you learn?"
        open={input.learningOpen}
        onToggle={() => set({ learningOpen: !input.learningOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tv-learn">
            Hours required per learning project
          </label>
          <input
            id="tv-learn"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.learningHoursPerProject}
            onChange={(e) => set({ learningHoursPerProject: e.target.value })}
          />
          {errors.learningHoursPerProject ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.learningHoursPerProject}
            </p>
          ) : null}
          <p className={hintClass}>
            Time invested ≠ guaranteed mastery of a language, instrument, or
            profession.
          </p>
        </div>
      </Section>
    </div>
  );
}
