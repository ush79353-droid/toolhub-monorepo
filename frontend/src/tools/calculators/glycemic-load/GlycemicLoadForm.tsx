'use client';

import { GlycemicLoadResults } from './GlycemicLoadResults';
import type {
  GlycemicLoadFieldErrors,
  GlycemicLoadInput,
  GlycemicLoadResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: GlycemicLoadInput;
  errors: GlycemicLoadFieldErrors;
  result: GlycemicLoadResult | null;
  onChange: (input: GlycemicLoadInput) => void;
}

export function GlycemicLoadForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        GL = GI × available carbohydrate (g) ÷ 100. Look up GI in the Glycemic
        Index calculator when needed.
      </p>

      <div>
        <label className={labelClass} htmlFor="gl-gi">
          Glycemic index (GI)
        </label>
        <div className={shellClass}>
          <input
            id="gl-gi"
            className={inputClass}
            inputMode="decimal"
            value={input.gi}
            onChange={(e) =>
              onChange({ ...input, gi: e.target.value, driver: 'inputs' })
            }
            aria-invalid={Boolean(errors.gi)}
            autoComplete="off"
          />
        </div>
        {errors.gi ? (
          <p className="mt-1 text-xs text-rose-600">{errors.gi}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="gl-carbs">
          Carbohydrates in the portion
        </label>
        <div className={shellClass}>
          <input
            id="gl-carbs"
            className={inputClass}
            inputMode="decimal"
            value={input.carbsGrams}
            onChange={(e) =>
              onChange({
                ...input,
                carbsGrams: e.target.value,
                driver: 'inputs',
              })
            }
            aria-invalid={Boolean(errors.carbsGrams)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">g</span>
        </div>
        {errors.carbsGrams ? (
          <p className="mt-1 text-xs text-rose-600">{errors.carbsGrams}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="gl-out">
          Glycemic load (GL)
        </label>
        <div className={shellClass}>
          <input
            id="gl-out"
            className={inputClass}
            value={input.gl}
            readOnly
            aria-readonly="true"
          />
        </div>
      </div>

      <GlycemicLoadResults result={result} />
    </div>
  );
}
