'use client';

import type {
  MaintenanceFluidsFieldErrors,
  MaintenanceFluidsInput,
  MaintenanceFluidsResult,
  WeightUnit,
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
  input: MaintenanceFluidsInput;
  errors: MaintenanceFluidsFieldErrors;
  result: MaintenanceFluidsResult | null;
  onChange: (input: MaintenanceFluidsInput) => void;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

export function MaintenanceFluidsForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Weight">
        <div>
          <label className={labelClass} htmlFor="mf-weight">
            Weight
          </label>
          <div className="flex gap-2">
            <input
              id="mf-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.weightRaw}
              onChange={(e) =>
                onChange({ ...input, weightRaw: e.target.value })
              }
            />
            <select
              aria-label="Weight unit"
              className={selectClass}
              value={input.weightUnit}
              onChange={(e) =>
                onChange({
                  ...input,
                  weightUnit: e.target.value as WeightUnit,
                })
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
        <div>
          <p className={labelClass}>Daily maintenance fluids</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmt(result.dailyMl)} ml/24h` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Fluids flow rate (4–2–1)</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmt(result.hourly421Ml)} ml/hour` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Daily÷24 = {fmt(result.dailyDividedBy24)} ml/h (not the 4–2–1
              rate).
            </p>
          ) : null}
        </div>
        <div>
          <p className={labelClass}>Fluid bolus (20 mL/kg educational)</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmt(result.bolus20MlPerKg)} ml` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">{result.bolusNote}</p>
          ) : null}
        </div>
      </section>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </form>
  );
}
