'use client';

import type {
  PackYearFieldErrors,
  PackYearInput,
  PackYearResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: PackYearInput;
  errors: PackYearFieldErrors;
  result: PackYearResult | null;
  onChange: (input: PackYearInput) => void;
}

export function PackYearForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<PackYearInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Smoking history">
        <div>
          <label className={labelClass} htmlFor="py-cigs">
            Cigarettes
          </label>
          <div className="relative">
            <input
              id="py-cigs"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.cigarettesPerDayRaw}
              onChange={(e) => set({ cigarettesPerDayRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              / day
            </span>
          </div>
          {errors.cigarettesPerDayRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.cigarettesPerDayRaw}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="py-years">
            I have been smoking for…
          </label>
          <div className="relative">
            <input
              id="py-years"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.yearsRaw}
              onChange={(e) => set({ yearsRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              years
            </span>
          </div>
          {errors.yearsRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.yearsRaw}</p>
          ) : null}
        </div>

        <div>
          <p className={labelClass}>Pack years</p>
          <div className={resultBox} aria-live="polite">
            {result ? String(result.packYears) : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.formulaNote}
            </p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Pack details">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-medium text-primary"
          onClick={() => set({ showPackDetails: !input.showPackDetails })}
          aria-expanded={input.showPackDetails}
        >
          Pack and smoking details
          <span aria-hidden>{input.showPackDetails ? '▴' : '▾'}</span>
        </button>
        {input.showPackDetails ? (
          <div>
            <label className={labelClass} htmlFor="py-pack">
              Cigarettes per pack
            </label>
            <input
              id="py-pack"
              type="number"
              inputMode="decimal"
              min={1}
              step="any"
              className={inputClass}
              value={input.cigarettesPerPackRaw}
              onChange={(e) => set({ cigarettesPerPackRaw: e.target.value })}
            />
            {errors.cigarettesPerPackRaw ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.cigarettesPerPackRaw}
              </p>
            ) : (
              <p className="mt-1 text-xs text-muted-foreground">
                Baseline pack size is 20 cigarettes.
              </p>
            )}
          </div>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
