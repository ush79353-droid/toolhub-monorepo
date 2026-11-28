'use client';

import type {
  Avpu,
  MewsScoreFieldErrors,
  MewsScoreInput,
  MewsScoreResult,
  TempUnit,
  UrineOutput,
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
  input: MewsScoreInput;
  errors: MewsScoreFieldErrors;
  result: MewsScoreResult | null;
  onChange: (input: MewsScoreInput) => void;
}

export function MewsScoreForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<MewsScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Surgical six-parameter MEWS with urine (Gardner-Thorpe Table 1). Not
        Subbe five-parameter MEWS or NEWS2.
      </p>

      <section className={sectionClass} aria-label="Vitals">
        <div>
          <label className={labelClass} htmlFor="mews-sbp">
            Systolic BP
          </label>
          <div className="relative">
            <input
              id="mews-sbp"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.sbpRaw}
              onChange={(e) => set({ sbpRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mmHg
            </span>
          </div>
          {errors.sbpRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.sbpRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="mews-hr">
            Heart rate
          </label>
          <div className="relative">
            <input
              id="mews-hr"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.hrRaw}
              onChange={(e) => set({ hrRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              bpm
            </span>
          </div>
          {errors.hrRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.hrRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="mews-temp">
            Temperature
          </label>
          <div className="flex gap-2">
            <input
              id="mews-temp"
              type="number"
              inputMode="decimal"
              step="any"
              className={inputClass}
              value={input.tempRaw}
              onChange={(e) => set({ tempRaw: e.target.value })}
            />
            <select
              aria-label="Temperature unit"
              className={selectClass}
              value={input.tempUnit}
              onChange={(e) =>
                set({ tempUnit: e.target.value as TempUnit })
              }
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
          {errors.tempRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.tempRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="mews-rr">
            Respiratory rate
          </label>
          <div className="relative">
            <input
              id="mews-rr"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.rrRaw}
              onChange={(e) => set({ rrRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              /min
            </span>
          </div>
          {errors.rrRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.rrRaw}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Clinical categories">
        <fieldset>
          <legend className={labelClass}>Urine output</legend>
          <div className="space-y-2 text-sm">
            {(
              [
                ['normal', 'Normal'],
                ['reduced', '<0.5 ml/kg/h'],
                ['none', 'No urine output'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  name="mews-urine"
                  className="h-4 w-4 accent-primary"
                  checked={input.urine === value}
                  onChange={() => set({ urine: value as UrineOutput })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>AVPU</legend>
          <div className="space-y-2 text-sm">
            {(
              [
                ['alert', 'Alert'],
                ['voice', 'Responds to voice'],
                ['pain', 'Responds to pain'],
                ['unresponsive', 'Unresponsive'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2"
              >
                <input
                  type="radio"
                  name="mews-avpu"
                  className="h-4 w-4 accent-primary"
                  checked={input.avpu === value}
                  onChange={() => set({ avpu: value as Avpu })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="Result">
        <p className={labelClass}>MEWS score</p>
        <div className={resultBox} aria-live="polite">
          {result ? `${result.total} pts` : '—'}
        </div>
        {result ? (
          <>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.bandLabel}
            </p>
            <p className="text-xs text-muted-foreground">{result.editionNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </section>
    </form>
  );
}
