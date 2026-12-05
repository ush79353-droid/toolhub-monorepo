'use client';

import type {
  WarsawMethodFieldErrors,
  WarsawMethodInput,
  WarsawMethodResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';

interface Props {
  input: WarsawMethodInput;
  errors: WarsawMethodFieldErrors;
  result: WarsawMethodResult | null;
  onChange: (input: WarsawMethodInput) => void;
}

function fmt(n: number, digits = 2): string {
  return String(Math.round(n * 10 ** digits) / 10 ** digits);
}

export function WarsawMethodForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Warsaw Method fat/protein carb-equivalent and insulin estimate for
        dual-wave pump planning. Educational math only — not a dose order.
      </p>

      <div>
        <label className={labelClass} htmlFor="wm-fat">
          Fat
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="wm-fat"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums outline-none"
            inputMode="decimal"
            value={input.fatGrams}
            onChange={(e) => onChange({ ...input, fatGrams: e.target.value })}
            aria-invalid={Boolean(errors.fatGrams)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">g</span>
        </div>
        {errors.fatGrams ? (
          <p className="mt-1 text-xs text-rose-600">{errors.fatGrams}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="wm-pro">
          Protein
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="wm-pro"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums outline-none"
            inputMode="decimal"
            value={input.proteinGrams}
            onChange={(e) =>
              onChange({ ...input, proteinGrams: e.target.value })
            }
            aria-invalid={Boolean(errors.proteinGrams)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">g</span>
        </div>
        {errors.proteinGrams ? (
          <p className="mt-1 text-xs text-rose-600">{errors.proteinGrams}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="wm-ic">
          IC ratio
        </label>
        <div className="relative flex h-11 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring">
          <input
            id="wm-ic"
            className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums outline-none"
            inputMode="decimal"
            value={input.icRatio}
            onChange={(e) => onChange({ ...input, icRatio: e.target.value })}
            aria-invalid={Boolean(errors.icRatio)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">g/U</span>
        </div>
        {errors.icRatio ? (
          <p className="mt-1 text-xs text-rose-600">{errors.icRatio}</p>
        ) : null}
      </div>

      {result ? (
        <div className="space-y-3">
          <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 space-y-2 text-sm text-accent">
            <p>
              Total calories:{' '}
              <span className="font-semibold tabular-nums">
                {fmt(result.totalCalories, 1)} kcal
              </span>
            </p>
            <p>
              Carb equivalent:{' '}
              <span className="font-semibold tabular-nums">
                {fmt(result.carbEquivalentGrams, 1)} g
              </span>
            </p>
            <p>
              FPU:{' '}
              <span className="font-semibold tabular-nums">
                {fmt(result.fpu, 2)}
              </span>
            </p>
            <p>
              Insulin:{' '}
              <span className="font-semibold tabular-nums">
                {fmt(result.insulinUnits, 2)} U
              </span>
            </p>
            <p>
              Extended bolus:{' '}
              <span className="font-semibold">
                {result.extendedBolusLabel ??
                  'No sourced duration for this FPU (≤0 or &gt;4) — ask your clinician.'}
              </span>
            </p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter fat, protein, and your prescribed IC ratio to see estimates.
        </p>
      )}
    </div>
  );
}
