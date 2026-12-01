'use client';

import { SCALE_OPTIONS } from './calculation';
import type {
  IncidenceRateFieldErrors,
  IncidenceRateInput,
  IncidenceRateResult,
  ScaleK,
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
  input: IncidenceRateInput;
  errors: IncidenceRateFieldErrors;
  result: IncidenceRateResult | null;
  onChange: (input: IncidenceRateInput) => void;
}

export function IncidenceRateForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<IncidenceRateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Inputs">
        <div>
          <label className={labelClass} htmlFor="inc-cases">
            Total number of new cases
          </label>
          <input
            id="inc-cases"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.casesRaw}
            onChange={(e) => set({ casesRaw: e.target.value })}
          />
          {errors.casesRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.casesRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="inc-pop">
            Total population at risk
          </label>
          <input
            id="inc-pop"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.populationRaw}
            onChange={(e) => set({ populationRaw: e.target.value })}
          />
          {errors.populationRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.populationRaw}
            </p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <label className={labelClass} htmlFor="inc-rate">
            Incidence rate
          </label>
          <div id="inc-rate" className={resultBox} aria-live="polite">
            {result?.ratePerK != null ? result.ratePerK : ''}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="inc-scale">
            per […] people
          </label>
          <select
            id="inc-scale"
            className={selectClass}
            value={input.scaleK}
            onChange={(e) => set({ scaleK: e.target.value as ScaleK })}
          >
            {SCALE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className={labelClass}>
            I want to calculate for a different population size
          </legend>
          <div className="flex gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="inc-diff"
                className="h-4 w-4 accent-primary"
                checked={!input.differentPopulation}
                onChange={() => set({ differentPopulation: false })}
              />
              No
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="inc-diff"
                className="h-4 w-4 accent-primary"
                checked={input.differentPopulation}
                onChange={() => set({ differentPopulation: true })}
              />
              Yes
            </label>
          </div>
        </fieldset>
        {input.differentPopulation ? (
          <div>
            <label className={labelClass} htmlFor="inc-target">
              Target population size
            </label>
            <input
              id="inc-target"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.targetPopulationRaw}
              onChange={(e) => set({ targetPopulationRaw: e.target.value })}
            />
            {errors.targetPopulationRaw ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.targetPopulationRaw}
              </p>
            ) : null}
            <div className="mt-3">
              <label className={labelClass} htmlFor="inc-expected">
                Expected new cases
              </label>
              <div id="inc-expected" className={resultBox} aria-live="polite">
                {result?.expectedCases != null ? result.expectedCases : ''}
              </div>
            </div>
          </div>
        ) : null}
        {result?.unavailableReason ? (
          <p className="text-xs text-amber-900">{result.unavailableReason}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          Cumulative incidence over a period (not person-time incidence
          density).
        </p>
      </section>
    </form>
  );
}
