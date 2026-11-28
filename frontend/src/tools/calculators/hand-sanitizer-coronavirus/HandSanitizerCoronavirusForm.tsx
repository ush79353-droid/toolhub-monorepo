'use client';

import {
  BOTTLE_OPTIONS,
  fromMl,
} from './calculation';
import type {
  BottleSize,
  GoalMode,
  HandSanitizerFieldErrors,
  HandSanitizerInput,
  HandSanitizerResult,
  Outdoor,
  UsageLevel,
  VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: HandSanitizerInput;
  errors: HandSanitizerFieldErrors;
  result: HandSanitizerResult | null;
  onChange: (input: HandSanitizerInput) => void;
}

export function HandSanitizerCoronavirusForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<HandSanitizerInput>) =>
    onChange({ ...input, ...patch });

  const needDisplay =
    result?.needMl != null
      ? String(
          Math.round(
            fromMl(result.needMl, input.resultVolumeUnit) * 100,
          ) / 100,
        )
      : '';

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Goal">
        <fieldset>
          <legend className={labelClass}>I want to know…</legend>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="hs-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === 'need'}
                onChange={() => set({ mode: 'need' as GoalMode })}
              />
              how much do I need?
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="hs-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === 'duration'}
                onChange={() => set({ mode: 'duration' as GoalMode })}
              />
              how long will my supplies last?
            </label>
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="hs-people">
            People
          </label>
          <input
            id="hs-people"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            className={inputClass}
            value={input.peopleRaw}
            onChange={(e) => set({ peopleRaw: e.target.value })}
          />
          {errors.peopleRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.peopleRaw}</p>
          ) : null}
        </div>
        {input.mode === 'need' ? (
          <div>
            <label className={labelClass} htmlFor="hs-days">
              Time
            </label>
            <div className="relative">
              <input
                id="hs-days"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={input.daysRaw}
                onChange={(e) => set({ daysRaw: e.target.value })}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                days
              </span>
            </div>
            {errors.daysRaw ? (
              <p className="mt-1 text-xs text-destructive">{errors.daysRaw}</p>
            ) : null}
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="hs-avail">
              Available sanitizer
            </label>
            <div className="flex gap-2">
              <input
                id="hs-avail"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={input.availableVolumeRaw}
                onChange={(e) => set({ availableVolumeRaw: e.target.value })}
              />
              <select
                className={selectClass}
                aria-label="Available volume unit"
                value={input.availableVolumeUnit}
                onChange={(e) =>
                  set({ availableVolumeUnit: e.target.value as VolumeUnit })
                }
              >
                <option value="mL">mL</option>
                <option value="fl_oz">fl oz</option>
              </select>
            </div>
            {errors.availableVolumeRaw ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.availableVolumeRaw}
              </p>
            ) : null}
          </div>
        )}
        <fieldset>
          <legend className={labelClass}>Time spent outdoors</legend>
          <div className="space-y-2">
            {(
              [
                ['home', "I don't leave my home"],
                ['fewTimes', 'few times per week'],
                ['daily', 'I go out everyday'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm"
              >
                <input
                  type="radio"
                  name="hs-outdoor"
                  className="h-4 w-4 accent-primary"
                  checked={input.outdoor === value}
                  onChange={() => set({ outdoor: value as Outdoor })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={labelClass}>Usage</legend>
          <div className="flex flex-wrap gap-4">
            {(
              [
                ['small', 'Small'],
                ['moderate', 'Moderate'],
                ['extreme', 'Extreme'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm"
              >
                <input
                  type="radio"
                  name="hs-usage"
                  className="h-4 w-4 accent-primary"
                  checked={input.usage === value}
                  onChange={() => set({ usage: value as UsageLevel })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {input.mode === 'need' ? (
          <div>
            <label className={labelClass} htmlFor="hs-bottle">
              Your bottle size
            </label>
            <select
              id="hs-bottle"
              className={selectClass}
              value={input.bottleSize}
              onChange={(e) =>
                set({ bottleSize: e.target.value as BottleSize })
              }
            >
              {BOTTLE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Results">
        {input.mode === 'need' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="hs-need">
                Sanitizer required
              </label>
              <div className="flex gap-2">
                <div id="hs-need" className={`${resultBox} flex-1`}>
                  {needDisplay}
                </div>
                <select
                  className={selectClass}
                  aria-label="Result volume unit"
                  value={input.resultVolumeUnit}
                  onChange={(e) =>
                    set({ resultVolumeUnit: e.target.value as VolumeUnit })
                  }
                >
                  <option value="mL">mL</option>
                  <option value="fl_oz">fl oz</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="hs-bottles">
                Number of bottles needed
              </label>
              <div id="hs-bottles" className={resultBox} aria-live="polite">
                {result?.bottlesNeeded != null ? result.bottlesNeeded : ''}
              </div>
            </div>
          </>
        ) : (
          <div>
            <label className={labelClass} htmlFor="hs-duration">
              Supplies last
            </label>
            <div className="relative">
              <div id="hs-duration" className={resultBox} aria-live="polite">
                {result?.durationDays != null ? result.durationDays : ''}
              </div>
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                days
              </span>
            </div>
          </div>
        )}
        {result?.zeroDemand ? (
          <p className="text-xs text-muted-foreground">
            Zero demand (no people or no planned uses) — volume/bottles are 0;
            duration is undefined.
          </p>
        ) : null}
      </section>
    </form>
  );
}
