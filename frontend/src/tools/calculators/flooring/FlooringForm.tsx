'use client';

import type {
  FlooringFieldErrors,
  FlooringInput,
  FlooringResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: FlooringInput;
  errors: FlooringFieldErrors;
  result: FlooringResult | null;
  onChange: (input: FlooringInput) => void;
}

export function FlooringForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FlooringInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate flooring material area with waste and optional PKR/m² cost.
        Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">Floor size details</p>
      <div>
        <label className={labelClass} htmlFor="fl-length">
          Room length
        </label>
        <div className={shellClass}>
          <input
            id="fl-length"
            className={inputClass}
            inputMode="decimal"
            value={input.lengthM}
            onChange={(e) => set({ lengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.lengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.lengthM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="fl-width">
          Room width
        </label>
        <div className={shellClass}>
          <input
            id="fl-width"
            className={inputClass}
            inputMode="decimal"
            value={input.widthM}
            onChange={(e) => set({ widthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.widthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.widthM}</p>
        ) : null}
      </div>
      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Room area</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.roomAreaM2} m²` : '—'}
        </span>
      </div>

      <p className="text-[13px] font-semibold text-accent">Flooring cost</p>
      <div>
        <label className={labelClass} htmlFor="fl-waste">
          Waste factor
        </label>
        <div className={shellClass}>
          <input
            id="fl-waste"
            className={inputClass}
            inputMode="decimal"
            value={input.wastePercent}
            onChange={(e) => set({ wastePercent: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>%</span>
        </div>
        {errors.wastePercent ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wastePercent}</p>
        ) : null}
      </div>
      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">
          Total material area required
        </span>
        <span className="tabular-nums text-accent">
          {result ? `${result.materialAreaM2} m²` : '—'}
        </span>
      </div>
      <div>
        <label className={labelClass} htmlFor="fl-price">
          Cost of material per unit area
        </label>
        <div className={shellClass}>
          <input
            id="fl-price"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerM2}
            onChange={(e) => set({ pricePerM2: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>PKR/m²</span>
        </div>
        {errors.pricePerM2 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerM2}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total material cost</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result?.totalCostPkr != null ? `${result.totalCostPkr} PKR` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
