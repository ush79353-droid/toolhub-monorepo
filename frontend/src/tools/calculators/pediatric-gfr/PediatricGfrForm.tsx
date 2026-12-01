'use client';

import type {
  CreatinineUnit,
  HeightUnit,
  PediatricGfrFieldErrors,
  PediatricGfrInput,
  PediatricGfrResult,
  Sex,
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
  input: PediatricGfrInput;
  errors: PediatricGfrFieldErrors;
  result: PediatricGfrResult | null;
  onChange: (input: PediatricGfrInput) => void;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

export function PediatricGfrForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<PediatricGfrInput>) =>
    onChange({ ...input, ...patch });

  const show = (available: boolean, value: number, missing?: string) =>
    available ? `${fmt(value)} mL/min/1.73m²` : missing ?? '—';

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Legacy age-free pediatric eGFR card (bedside Schwartz + CKiD 2009). Not
        the age-dependent CKiD U25 equations.
      </p>

      <section className={sectionClass} aria-label="Labs">
        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex flex-wrap gap-4 pt-1">
            {(['female', 'male'] as const).map((s) => (
              <label
                key={s}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="pgfr-sex"
                  checked={input.sex === s}
                  onChange={() => set({ sex: s as Sex })}
                />
                {s === 'female' ? 'Female' : 'Male'}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="pgfr-height">
            Height
          </label>
          <div className="flex gap-2">
            <input
              id="pgfr-height"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.heightRaw}
              onChange={(e) => set({ heightRaw: e.target.value })}
            />
            <select
              aria-label="Height unit"
              className={selectClass}
              value={input.heightUnit}
              onChange={(e) =>
                set({ heightUnit: e.target.value as HeightUnit })
              }
            >
              <option value="cm">cm</option>
              <option value="in">in</option>
            </select>
          </div>
          {errors.heightRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.heightRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="pgfr-cr">
            Serum creatinine
          </label>
          <div className="flex gap-2">
            <input
              id="pgfr-cr"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.creatinineRaw}
              onChange={(e) => set({ creatinineRaw: e.target.value })}
            />
            <select
              aria-label="Creatinine unit"
              className={selectClass}
              value={input.creatinineUnit}
              onChange={(e) =>
                set({ creatinineUnit: e.target.value as CreatinineUnit })
              }
            >
              <option value="mg/dL">mg/dL</option>
              <option value="µmol/L">µmol/L</option>
            </select>
          </div>
          {errors.creatinineRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.creatinineRaw}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="pgfr-cys">
            Serum cystatin C
          </label>
          <div className="relative">
            <input
              id="pgfr-cys"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.cystatinRaw}
              onChange={(e) => set({ cystatinRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mg/L
            </span>
          </div>
          {errors.cystatinRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.cystatinRaw}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="pgfr-bun">
            BUN (Blood Urea Nitrogen)
          </label>
          <div className="relative">
            <input
              id="pgfr-bun"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.bunRaw}
              onChange={(e) => set({ bunRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mg/dL
            </span>
          </div>
          {errors.bunRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.bunRaw}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Pediatric GFR">
        <div>
          <p className={labelClass}>GFR — bedside creatinine</p>
          <div className={resultBox} aria-live="polite">
            {result
              ? show(
                  result.bedside.available,
                  result.bedside.value,
                  result.bedside.missing,
                )
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>GFR — cystatin C only</p>
          <div className={resultBox} aria-live="polite">
            {result
              ? show(
                  result.cystatinOnly.available,
                  result.cystatinOnly.value,
                  result.cystatinOnly.missing,
                )
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>GFR — combined CKiD</p>
          <div className={resultBox} aria-live="polite">
            {result
              ? show(
                  result.combined.available,
                  result.combined.value,
                  result.combined.missing,
                )
              : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.formulaNote} {result.disclaimer}
          </p>
        ) : null}
      </section>
    </form>
  );
}
