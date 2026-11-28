'use client';

import type {
  PediatricBloodTransfusionVolumeFieldErrors,
  PediatricBloodTransfusionVolumeInput,
  PediatricBloodTransfusionVolumeResult,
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
  input: PediatricBloodTransfusionVolumeInput;
  errors: PediatricBloodTransfusionVolumeFieldErrors;
  result: PediatricBloodTransfusionVolumeResult | null;
  onChange: (input: PediatricBloodTransfusionVolumeInput) => void;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

export function PediatricBloodTransfusionVolumeForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<PediatricBloodTransfusionVolumeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational Davies factor-of-3 transfusion volume estimate. Not a
        transfusion order.
      </p>

      <section className={sectionClass} aria-label="Inputs">
        <div>
          <label className={labelClass} htmlFor="ptv-weight">
            Weight
          </label>
          <div className="flex gap-2">
            <input
              id="ptv-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.weightRaw}
              onChange={(e) => set({ weightRaw: e.target.value })}
            />
            <select
              aria-label="Weight unit"
              className={selectClass}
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
          <label className={labelClass} htmlFor="ptv-hb">
            Desired hemoglobin increment
          </label>
          <div className="relative">
            <input
              id="ptv-hb"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.hbIncrementRaw}
              onChange={(e) => set({ hbIncrementRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              g/dL
            </span>
          </div>
          {errors.hbIncrementRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.hbIncrementRaw}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="ptv-hct">
            Hematocrit
          </label>
          <div className="relative">
            <input
              id="ptv-hct"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.hematocritPctRaw}
              onChange={(e) => set({ hematocritPctRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              %
            </span>
          </div>
          {errors.hematocritPctRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.hematocritPctRaw}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Product (donor unit) hematocrit — e.g. 60% becomes 0.60 in the
              formula.
            </p>
          )}
        </div>

        <div>
          <p className={labelClass}>Transfusion blood volume</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${fmt(result.volumeMl)} mL` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.formulaNote}
            </p>
          ) : null}
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
