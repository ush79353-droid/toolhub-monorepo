'use client';

import type {
  AgeUnit,
  BabyFormulaFieldErrors,
  BabyFormulaInput,
  BabyFormulaResult,
  WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-l-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const unitClass =
  'h-11 shrink-0 rounded-r-lg border border-l-0 border-border bg-muted/30 px-2 text-sm text-accent outline-none';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: BabyFormulaInput;
  errors: BabyFormulaFieldErrors;
  result: BabyFormulaResult | null;
  onChange: (input: BabyFormulaInput) => void;
}

export function BabyFormulaForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<BabyFormulaInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational formula guide for ages day 1–12 months. Fields start blank.
        Not a feeding prescription — follow pediatric advice.
      </p>

      <section className={sectionClass} aria-label="Inputs">
        <div>
          <label className={labelClass} htmlFor="bf-age">
            Baby&apos;s age
          </label>
          <div className="flex">
            <input
              id="bf-age"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.ageRaw}
              onChange={(e) => set({ ageRaw: e.target.value })}
            />
            <select
              className={unitClass}
              aria-label="Age unit"
              value={input.ageUnit}
              onChange={(e) => set({ ageUnit: e.target.value as AgeUnit })}
            >
              <option value="mos">mos</option>
              <option value="days">days</option>
            </select>
          </div>
          {errors.ageRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="bf-weight">
            Baby&apos;s weight
          </label>
          <div className="flex">
            <input
              id="bf-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.weightRaw}
              onChange={(e) => set({ weightRaw: e.target.value })}
            />
            <select
              className={unitClass}
              aria-label="Weight unit"
              value={input.weightUnit}
              onChange={(e) =>
                set({ weightUnit: e.target.value as WeightUnit })
              }
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          {errors.weightRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.weightRaw}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <div className="space-y-3">
            <div>
              <p className={labelClass}>Estimated formula / 24 h</p>
              <div className={resultBox}>
                {result.dailyMl != null
                  ? `${fmt(result.dailyMl)} mL`
                  : `${fmt(result.dailyMlLow!)}–${fmt(result.dailyMlHigh!)} mL`}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {result.rateLabel}
              </p>
            </div>
            <div>
              <p className={labelClass}>Feeding frequency</p>
              <div className={resultBox}>{result.feedsLabel}</div>
            </div>
            <div>
              <p className={labelClass}>Approx. volume / feed</p>
              <div className={resultBox}>
                {result.perFeedMl != null
                  ? `${fmt(result.perFeedMl)} mL`
                  : `${fmt(result.perFeedMlLow!)}–${fmt(result.perFeedMlHigh!)} mL`}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <div className={resultBox}>
            <span className="text-muted-foreground">
              Enter age and weight to estimate
            </span>
          </div>
        )}
      </section>
    </form>
  );
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n);
}
