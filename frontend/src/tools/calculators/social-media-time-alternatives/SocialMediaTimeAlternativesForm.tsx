'use client';

import type { ReactNode } from 'react';
import {
  EXAMPLE_PATCH,
  type CheckTimeUnit,
  type DurationUnit,
  type FitnessActivity,
  type SocialMediaFieldErrors,
  type SocialMediaTimeAlternativesInput,
  type UsageMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: SocialMediaTimeAlternativesInput;
  errors: SocialMediaFieldErrors;
  onChange: (next: SocialMediaTimeAlternativesInput) => void;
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

export function SocialMediaTimeAlternativesForm({
  input,
  errors,
  onChange,
}: Props) {
  const set = (patch: Partial<SocialMediaTimeAlternativesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate how social media time adds up and explore hypothetical
        alternatives. Social media is not inherently wasted—reclaimed time is
        only real if habits change.
      </p>

      <button
        type="button"
        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
        onClick={() => onChange({ ...input, ...EXAMPLE_PATCH })}
      >
        Load example (30 days · 50%)
      </button>

      <Section
        title="How often do you check your social media?"
        open={input.usageOpen}
        onToggle={() => set({ usageOpen: !input.usageOpen })}
      >
        <div className="flex gap-2">
          {(
            [
              ['checkins', 'From check-ins'],
              ['direct', 'Direct daily time'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`h-9 flex-1 rounded-lg border text-xs font-medium ${
                input.usageMode === value
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
              onClick={() => set({ usageMode: value as UsageMode })}
            >
              {label}
            </button>
          ))}
        </div>

        {input.usageMode === 'checkins' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="sm-checks">
                Individual checks per day
              </label>
              <input
                id="sm-checks"
                type="number"
                min={0}
                step={1}
                className={inputClass}
                value={input.checksPerDay}
                onChange={(e) => set({ checksPerDay: e.target.value })}
              />
              {errors.checksPerDay ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.checksPerDay}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="sm-per-check">
                  Average time per check
                </label>
                <input
                  id="sm-per-check"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.timePerCheck}
                  onChange={(e) => set({ timePerCheck: e.target.value })}
                />
                {errors.timePerCheck ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.timePerCheck}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="sm-per-unit">
                  Unit
                </label>
                <select
                  id="sm-per-unit"
                  className={inputClass}
                  value={input.timePerCheckUnit}
                  onChange={(e) =>
                    set({
                      timePerCheckUnit: e.target.value as CheckTimeUnit,
                    })
                  }
                >
                  <option value="seconds">Seconds</option>
                  <option value="minutes">Minutes</option>
                  <option value="hours">Hours</option>
                </select>
              </div>
            </div>
          </>
        ) : (
          <div>
            <label className={labelClass} htmlFor="sm-direct">
              Average daily social media time (minutes)
            </label>
            <input
              id="sm-direct"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.directDailyMinutes}
              onChange={(e) => set({ directDailyMinutes: e.target.value })}
            />
            {errors.directDailyMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.directDailyMinutes}
              </p>
            ) : null}
          </div>
        )}

        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="sm-period">
              Time period
            </label>
            <input
              id="sm-period"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.periodValue}
              onChange={(e) => set({ periodValue: e.target.value })}
            />
            {errors.periodValue ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.periodValue}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="sm-period-unit">
              Unit
            </label>
            <select
              id="sm-period-unit"
              className={inputClass}
              value={input.periodUnit}
              onChange={(e) =>
                set({ periodUnit: e.target.value as DurationUnit })
              }
            >
              <option value="days">Days</option>
              <option value="weeks">Weeks</option>
              <option value="months">Months (avg)</option>
              <option value="years">Years (avg)</option>
            </select>
          </div>
        </div>
        <p className={hintClass}>
          Average conversions: 1 week = 7 days; 1 month = 365.2425/12 days; 1
          year = 365.2425 days.
        </p>
      </Section>

      <Section
        title="How much time would you like to reclaim?"
        open={input.reclaimOpen}
        onToggle={() => set({ reclaimOpen: !input.reclaimOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sm-reduce">
            Reduction percentage (0–100%)
          </label>
          <input
            id="sm-reduce"
            type="number"
            min={0}
            max={100}
            step="any"
            className={inputClass}
            value={input.reductionPercent}
            onChange={(e) => set({ reductionPercent: e.target.value })}
          />
          {errors.reductionPercent ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.reductionPercent}
            </p>
          ) : null}
          <p className={hintClass}>
            Redirect a share of current usage—not a requirement to quit.
          </p>
        </div>
        <p className="text-sm font-medium text-accent">
          Allocate reclaimed time (may total under 100%)
        </p>
        {(
          [
            ['allocReading', 'Reading %'],
            ['allocProject', 'Side project %'],
            ['allocFitness', 'Fitness %'],
            ['allocLanguage', 'Language %'],
            ['allocGuitar', 'Guitar %'],
            ['allocCustom', 'Custom %'],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`sm-${key}`}>
              {label}
            </label>
            <input
              id={`sm-${key}`}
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
      </Section>

      <Section
        title="Read books and articles"
        open={input.readingOpen}
        onToggle={() => set({ readingOpen: !input.readingOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sm-wpm">
            Reading speed (words/minute)
          </label>
          <input
            id="sm-wpm"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.readingWpm}
            onChange={(e) => set({ readingWpm: e.target.value })}
          />
          {errors.readingWpm ? (
            <p className="mt-1 text-xs text-destructive">{errors.readingWpm}</p>
          ) : null}
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sm-wpp">
              Words per page
            </label>
            <input
              id="sm-wpp"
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
            <label className={labelClass} htmlFor="sm-ppb">
              Pages per book
            </label>
            <input
              id="sm-ppb"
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
        <p className={hintClass}>
          Speed varies by content and comprehension—treat book counts as
          rough.
        </p>
      </Section>

      <Section
        title="Work on a project or side activity"
        open={input.projectOpen}
        onToggle={() => set({ projectOpen: !input.projectOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sm-proj-hrs">
            Hours required per project (illustrative)
          </label>
          <input
            id="sm-proj-hrs"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.projectHoursRequired}
            onChange={(e) => set({ projectHoursRequired: e.target.value })}
          />
          {errors.projectHoursRequired ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.projectHoursRequired}
            </p>
          ) : null}
          <p className={hintClass}>
            Available hours ≠ automatic completion.
          </p>
        </div>
      </Section>

      <Section
        title="Get fit and burn calories"
        open={input.fitnessOpen}
        onToggle={() => set({ fitnessOpen: !input.fitnessOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sm-fit-act">
            Activity type
          </label>
          <select
            id="sm-fit-act"
            className={inputClass}
            value={input.fitnessActivity}
            onChange={(e) =>
              set({ fitnessActivity: e.target.value as FitnessActivity })
            }
          >
            <option value="walking">Walking</option>
            <option value="running">Running</option>
            <option value="cycling">Cycling</option>
            <option value="yoga">Yoga</option>
            <option value="swimming">Swimming</option>
            <option value="strength">Strength training</option>
            <option value="dancing">Dancing</option>
            <option value="custom">Custom MET</option>
          </select>
        </div>
        {input.fitnessActivity === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="sm-met">
              Custom MET
            </label>
            <input
              id="sm-met"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.customMet}
              onChange={(e) => set({ customMet: e.target.value })}
            />
            {errors.customMet ? (
              <p className="mt-1 text-xs text-destructive">{errors.customMet}</p>
            ) : null}
          </div>
        ) : null}
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sm-weight">
              Body weight (kg)
            </label>
            <input
              id="sm-weight"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.bodyWeightKg}
              onChange={(e) => set({ bodyWeightKg: e.target.value })}
            />
            {errors.bodyWeightKg ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.bodyWeightKg}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="sm-session">
              Session length (minutes)
            </label>
            <input
              id="sm-session"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.sessionMinutes}
              onChange={(e) => set({ sessionMinutes: e.target.value })}
            />
            {errors.sessionMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.sessionMinutes}
              </p>
            ) : null}
          </div>
        </div>
        <p className={hintClass}>
          Calories ≈ MET × kg × hours — approximate only; not medical advice
          or guaranteed weight loss.
        </p>
      </Section>

      <Section
        title="Learn another language"
        open={input.languageOpen}
        onToggle={() => set({ languageOpen: !input.languageOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sm-lang">
            Target language (label)
          </label>
          <input
            id="sm-lang"
            type="text"
            className={inputClass}
            value={input.languageLabel}
            onChange={(e) => set({ languageLabel: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="sm-lang-goal">
            Study-hour goal
          </label>
          <input
            id="sm-lang-goal"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.languageGoalHours}
            onChange={(e) => set({ languageGoalHours: e.target.value })}
          />
          {errors.languageGoalHours ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.languageGoalHours}
            </p>
          ) : null}
          <p className={hintClass}>
            Hours toward a goal ≠ fluency.
          </p>
        </div>
      </Section>

      <Section
        title="Learn guitar and improve your playing"
        open={input.guitarOpen}
        onToggle={() => set({ guitarOpen: !input.guitarOpen })}
      >
        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sm-g-goal">
              Practice-hour goal
            </label>
            <input
              id="sm-g-goal"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.guitarGoalHours}
              onChange={(e) => set({ guitarGoalHours: e.target.value })}
            />
            {errors.guitarGoalHours ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.guitarGoalHours}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="sm-g-sess">
              Session length (minutes)
            </label>
            <input
              id="sm-g-sess"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.guitarSessionMinutes}
              onChange={(e) => set({ guitarSessionMinutes: e.target.value })}
            />
            {errors.guitarSessionMinutes ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.guitarSessionMinutes}
              </p>
            ) : null}
          </div>
        </div>
        <p className={hintClass}>
          Practice time does not promise a specific skill level.
        </p>
      </Section>

      <Section
        title="Create your own alternative activity"
        open={input.customOpen}
        onToggle={() => set({ customOpen: !input.customOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="sm-custom-name">
            Activity name
          </label>
          <input
            id="sm-custom-name"
            type="text"
            className={inputClass}
            value={input.customName}
            onChange={(e) => set({ customName: e.target.value })}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="sm-custom-sess">
            Minutes per session
          </label>
          <input
            id="sm-custom-sess"
            type="number"
            min={0}
            step="any"
            className={inputClass}
            value={input.customSessionMinutes}
            onChange={(e) => set({ customSessionMinutes: e.target.value })}
          />
          {errors.customSessionMinutes ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.customSessionMinutes}
            </p>
          ) : null}
        </div>
      </Section>
    </div>
  );
}
