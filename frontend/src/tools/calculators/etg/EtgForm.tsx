'use client';

import type {
  EtgFieldErrors,
  EtgInput,
  EtgResult,
  Sex,
  WeightUnit,
} from './types';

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
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm text-accent';

interface FormProps {
  input: EtgInput;
  errors: EtgFieldErrors;
  result: EtgResult | null;
  onChange: (input: EtgInput) => void;
}

export function EtgForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<EtgInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational panel. Numeric urine EtG estimates from drinks are
        unavailable without verified coefficients. BAC ≠ urine EtG.
      </p>

      <section className={sectionClass} aria-label="Your data">
        <h3 className="text-sm font-semibold text-accent">Your data</h3>
        <fieldset>
          <legend className={labelClass}>Gender</legend>
          <div className="flex gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="etg-sex"
                className="h-4 w-4 accent-primary"
                checked={input.sex === 'male'}
                onChange={() => set({ sex: 'male' as Sex })}
              />
              Male
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="etg-sex"
                className="h-4 w-4 accent-primary"
                checked={input.sex === 'female'}
                onChange={() => set({ sex: 'female' as Sex })}
              />
              Female
            </label>
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="etg-drinks">
            Number of standard drinks
          </label>
          <input
            id="etg-drinks"
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            className={inputClass}
            value={input.drinksRaw}
            onChange={(e) => set({ drinksRaw: e.target.value })}
          />
          {errors.drinksRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.drinksRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="etg-weight">
            Body weight
          </label>
          <div className="flex">
            <input
              id="etg-weight"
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
          <p className={labelClass}>Time since last drink</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                placeholder="hrs"
                aria-label="Hours"
                value={input.hoursRaw}
                onChange={(e) => set({ hoursRaw: e.target.value })}
              />
              {errors.hoursRaw ? (
                <p className="mt-1 text-xs text-destructive">{errors.hoursRaw}</p>
              ) : null}
            </div>
            <div>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                max={59}
                step="any"
                className={inputClass}
                placeholder="min"
                aria-label="Minutes"
                value={input.minutesRaw}
                onChange={(e) => set({ minutesRaw: e.target.value })}
              />
              {errors.minutesRaw ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.minutesRaw}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {result ? (
        <section className={sectionClass} aria-label="Results">
          <h3 className="text-sm font-semibold text-accent">Results</h3>
          <div>
            <p className={labelClass}>Estimated current EtG</p>
            <div className={resultBox}>
              <span className="text-muted-foreground">Unavailable (ng/mL)</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Time to clear below 500 ng/mL</p>
            <div className={resultBox}>
              <span className="text-muted-foreground">Unavailable</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Time to clear to 0 ng/mL</p>
            <div className={resultBox}>
              <span className="text-muted-foreground">
                Not defined (assay LOQ applies)
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-accent">
            {result.unavailableReason}
          </p>
          <p className="text-xs text-muted-foreground">{result.assayNote}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </section>
      ) : null}
    </form>
  );
}
