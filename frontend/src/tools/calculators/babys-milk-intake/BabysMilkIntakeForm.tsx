'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  BabysMilkIntakeFieldErrors,
  BabysMilkIntakeInput,
  BabysMilkIntakeResult,
  MilkAgeBand,
  WeightUnit,
} from './types';
import { AGE_BAND_OPTIONS } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const unitInputClass =
  'h-11 w-full min-w-0 rounded-l-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const unitClass =
  'h-11 shrink-0 rounded-r-lg border border-l-0 border-border bg-muted/30 px-2 text-sm text-accent outline-none';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: BabysMilkIntakeInput;
  errors: BabysMilkIntakeFieldErrors;
  result: BabysMilkIntakeResult | null;
  onChange: (input: BabysMilkIntakeInput) => void;
}

export function BabysMilkIntakeForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<BabysMilkIntakeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational mL/kg/day × weight. Age starts at Newborn. Weight and
        feedings start blank. Not a prescription.
      </p>

      <section className={sectionClass} aria-label="Inputs">
        <div>
          <label className={labelClass} htmlFor="bmi-age">
            Baby&apos;s age
          </label>
          <select
            id="bmi-age"
            className={inputClass}
            value={input.ageBand}
            onChange={(e) =>
              set({ ageBand: e.target.value as MilkAgeBand })
            }
          >
            {AGE_BAND_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="bmi-weight">
            Baby&apos;s weight
          </label>
          <div className="flex">
            <input
              id="bmi-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={unitInputClass}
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

        <div>
          <p className={labelClass}>Milk needed during the day</p>
          <div className={resultBox}>
            {result ? (
              `${fmt(result.dailyMl)} mL`
            ) : (
              <span className="text-muted-foreground">Enter weight</span>
            )}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.rateMlPerKg} mL/kg/day × weight
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="bmi-feeds">
            Number of feedings in a day
            <InfoTooltip text="Positive whole or decimal feed count. Per-feed volume = daily milk ÷ feedings." />
          </label>
          <input
            id="bmi-feeds"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.feedingsRaw}
            onChange={(e) => set({ feedingsRaw: e.target.value })}
          />
          {errors.feedingsRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.feedingsRaw}</p>
          ) : null}
        </div>

        <div>
          <p className={labelClass}>Milk needed per feeding</p>
          <div className={resultBox}>
            {result?.perFeedMl != null ? (
              `${fmt(result.perFeedMl)} mL`
            ) : (
              <span className="text-muted-foreground">
                Enter feedings after weight
              </span>
            )}
          </div>
        </div>

        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n);
}
