'use client';

import { modeLabels, SCALE_OPTIONS } from './calculation';
import type {
  MortalityMode,
  MortalityRateFieldErrors,
  MortalityRateInput,
  MortalityRateResult,
  ScaleK,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: MortalityRateInput;
  errors: MortalityRateFieldErrors;
  result: MortalityRateResult | null;
  onChange: (input: MortalityRateInput) => void;
}

export function MortalityRateForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<MortalityRateInput>) =>
    onChange({ ...input, ...patch });
  const labels = modeLabels(input.mode);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Mortality type">
        <fieldset>
          <legend className={labelClass}>Mortality rate type</legend>
          <div className="space-y-2 text-sm">
            {(
              [
                ['crude', 'Crude/specific'],
                ['infant', 'Infant'],
                ['maternal', 'Maternal'],
                ['proportionate', 'Proportionate'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  name="mort-mode"
                  className="h-4 w-4 accent-primary"
                  checked={input.mode === value}
                  onChange={() => set({ mode: value as MortalityMode })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="mort-num">
            {labels.numerator}
          </label>
          <input
            id="mort-num"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.numeratorRaw}
            onChange={(e) => set({ numeratorRaw: e.target.value })}
          />
          {errors.numeratorRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.numeratorRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="mort-den">
            {labels.denominator}
          </label>
          <input
            id="mort-den"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.denominatorRaw}
            onChange={(e) => set({ denominatorRaw: e.target.value })}
          />
          {errors.denominatorRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.denominatorRaw}
            </p>
          ) : null}
        </div>

        {input.mode === 'crude' ? (
          <div>
            <label className={labelClass} htmlFor="mort-scale">
              Scale (per population)
            </label>
            <select
              id="mort-scale"
              className={`${selectClass} w-full`}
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
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Result">
        <p className={labelClass}>Mortality rate</p>
        <div className={resultBox} aria-live="polite">
          {result?.unavailableReason
            ? result.unavailableReason
            : result?.value != null
              ? `${result.value} ${result.unitLabel}`
              : '—'}
        </div>
        {result?.formulaNote ? (
          <p className="mt-2 text-xs text-muted-foreground">
            {result.formulaNote}
          </p>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
