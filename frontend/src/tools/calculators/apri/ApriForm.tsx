'use client';

import { ApriResults } from './ApriResults';
import type { ApriFieldErrors, ApriInput, ApriResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: ApriInput;
  errors: ApriFieldErrors;
  result: ApriResult | null;
  onChange: (input: ApriInput) => void;
}

export function ApriForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        APRI = ((AST ÷ AST upper limit) ÷ platelet count ×10⁹/L) × 100. Lab ULN
        is often 40 IU/L but should match your laboratory reference.
      </p>

      <div>
        <label className={labelClass} htmlFor="apri-ast">
          AST level
        </label>
        <div className={shellClass}>
          <input
            id="apri-ast"
            className={inputClass}
            inputMode="decimal"
            value={input.astLevel}
            onChange={(e) => onChange({ ...input, astLevel: e.target.value })}
            aria-invalid={Boolean(errors.astLevel)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">IU/L</span>
        </div>
        {errors.astLevel ? (
          <p className="mt-1 text-xs text-rose-600">{errors.astLevel}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="apri-uln">
          AST upper limit
        </label>
        <div className={shellClass}>
          <input
            id="apri-uln"
            className={inputClass}
            inputMode="decimal"
            value={input.astUpperLimit}
            onChange={(e) =>
              onChange({ ...input, astUpperLimit: e.target.value })
            }
            aria-invalid={Boolean(errors.astUpperLimit)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">IU/L</span>
        </div>
        {errors.astUpperLimit ? (
          <p className="mt-1 text-xs text-rose-600">{errors.astUpperLimit}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="apri-plt">
          Platelet count
        </label>
        <div className={shellClass}>
          <input
            id="apri-plt"
            className={inputClass}
            inputMode="decimal"
            value={input.plateletCount}
            onChange={(e) =>
              onChange({ ...input, plateletCount: e.target.value })
            }
            aria-invalid={Boolean(errors.plateletCount)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">×10⁹/L</span>
        </div>
        {errors.plateletCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.plateletCount}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <ApriResults result={result} />
    </div>
  );
}
