'use client';

import type {
  LumberFieldErrors,
  LumberInput,
  LumberResult,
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
  input: LumberInput;
  errors: LumberFieldErrors;
  result: LumberResult | null;
  onChange: (input: LumberInput) => void;
}

export function LumberForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LumberInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Calculate total lumber volume and length from piece size and count.
        Optional price per piece. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="lu-l">
          Length of a single piece
        </label>
        <div className={shellClass}>
          <input
            id="lu-l"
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
        <label className={labelClass} htmlFor="lu-w">
          Width of a single piece
        </label>
        <div className={shellClass}>
          <input
            id="lu-w"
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
      <div>
        <label className={labelClass} htmlFor="lu-t">
          Thickness of a single piece
        </label>
        <div className={shellClass}>
          <input
            id="lu-t"
            className={inputClass}
            inputMode="decimal"
            value={input.thicknessM}
            onChange={(e) => set({ thicknessM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.thicknessM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thicknessM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="lu-q">
          How many lumber pieces?
        </label>
        <div className={shellClass}>
          <input
            id="lu-q"
            className={inputClass}
            inputMode="decimal"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
            autoComplete="off"
          />
        </div>
        {errors.quantity ? (
          <p className="mt-1 text-xs text-rose-600">{errors.quantity}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total volume of your lumber
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.totalVolumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Total length of your lumber
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.totalLengthM} m` : '—'}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => set({ showPrice: !input.showPrice })}
          aria-expanded={input.showPrice}
        >
          Price
          <span className="text-xs text-muted-foreground">
            {input.showPrice ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.showPrice ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <div>
              <label className={labelClass} htmlFor="lu-p">
                Price per piece
              </label>
              <div className={shellClass}>
                <input
                  id="lu-p"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerPiece}
                  onChange={(e) => set({ pricePerPiece: e.target.value })}
                  autoComplete="off"
                />
                <span className={unitClass}>PKR</span>
              </div>
              {errors.pricePerPiece ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.pricePerPiece}
                </p>
              ) : null}
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Total cost</span>
              <span className="tabular-nums text-accent">
                {result?.totalCostPkr != null
                  ? `${result.totalCostPkr} PKR`
                  : '—'}
              </span>
            </div>
          </div>
        ) : null}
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
