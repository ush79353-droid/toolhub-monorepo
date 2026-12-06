'use client';

import type {
  FenceStainFieldErrors,
  FenceStainInput,
  FenceStainResult,
  FenceStainType,
  StainFinish,
  StainSides,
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
  input: FenceStainInput;
  errors: FenceStainFieldErrors;
  result: FenceStainResult | null;
  onChange: (input: FenceStainInput) => void;
}

export function FenceStainForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FenceStainInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate fence stain volume from type, size, sides, finish, and
        coverage. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="fs-type">
          Type of fence
        </label>
        <div className={shellClass}>
          <select
            id="fs-type"
            className={`${inputClass} appearance-none`}
            value={input.fenceType}
            onChange={(e) =>
              set({ fenceType: e.target.value as FenceStainType })
            }
          >
            <option value="picket">Picket fence</option>
            <option value="box">Box fence</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="fs-length">
          Fence length
        </label>
        <div className={shellClass}>
          <input
            id="fs-length"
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
        <label className={labelClass} htmlFor="fs-height">
          Fence height
        </label>
        <div className={shellClass}>
          <input
            id="fs-height"
            className={inputClass}
            inputMode="decimal"
            value={input.heightM}
            onChange={(e) => set({ heightM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.heightM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.heightM}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="fs-sides">
          How many sides do you want to stain?
        </label>
        <div className={shellClass}>
          <select
            id="fs-sides"
            className={`${inputClass} appearance-none`}
            value={input.sides}
            onChange={(e) => set({ sides: e.target.value as StainSides })}
          >
            <option value="one">One</option>
            <option value="both">Both</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="fs-finish">
          Stain finish
        </label>
        <div className={shellClass}>
          <select
            id="fs-finish"
            className={`${inputClass} appearance-none`}
            value={input.finish}
            onChange={(e) => set({ finish: e.target.value as StainFinish })}
          >
            <option value="transparent">Transparent (1 coat)</option>
            <option value="solid">Solid (2 coats)</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="fs-coverage">
          Stain coverage
        </label>
        <div className={shellClass}>
          <input
            id="fs-coverage"
            className={inputClass}
            inputMode="decimal"
            value={input.coverageM2PerL}
            onChange={(e) => set({ coverageM2PerL: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m²/L</span>
        </div>
        {errors.coverageM2PerL ? (
          <p className="mt-1 text-xs text-rose-600">{errors.coverageM2PerL}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="fs-price">
          Price per litre (optional)
        </label>
        <div className={shellClass}>
          <input
            id="fs-price"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerL}
            onChange={(e) => set({ pricePerL: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>PKR/L</span>
        </div>
        {errors.pricePerL ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerL}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total stain needed
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.liters} L` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums text-accent">
            {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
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
