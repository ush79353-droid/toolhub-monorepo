'use client';

import { AstAltRatioResults } from './AstAltRatioResults';
import type {
  AstAltFieldErrors,
  AstAltInput,
  AstAltResult,
  EnzymeUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';

interface Props {
  input: AstAltInput;
  errors: AstAltFieldErrors;
  result: AstAltResult | null;
  onChange: (input: AstAltInput) => void;
}

export function AstAltRatioForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        AST/ALT ratio (De Ritis) = AST ÷ ALT. U/L and IU/L are numerically
        identical for this enzyme pair.
      </p>

      <div>
        <label className={labelClass} htmlFor="ast-alt-ast">
          AST
        </label>
        <div className={shellClass}>
          <input
            id="ast-alt-ast"
            className={inputClass}
            inputMode="decimal"
            value={input.ast}
            onChange={(e) => onChange({ ...input, ast: e.target.value })}
            aria-invalid={Boolean(errors.ast)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.unit}
            aria-label="AST unit"
            onChange={(e) =>
              onChange({ ...input, unit: e.target.value as EnzymeUnit })
            }
          >
            <option value="U/L">U/L</option>
            <option value="IU/L">IU/L</option>
          </select>
        </div>
        {errors.ast ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ast}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ast-alt-alt">
          ALT
        </label>
        <div className={shellClass}>
          <input
            id="ast-alt-alt"
            className={inputClass}
            inputMode="decimal"
            value={input.alt}
            onChange={(e) => onChange({ ...input, alt: e.target.value })}
            aria-invalid={Boolean(errors.alt)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.unit}
            aria-label="ALT unit"
            onChange={(e) =>
              onChange({ ...input, unit: e.target.value as EnzymeUnit })
            }
          >
            <option value="U/L">U/L</option>
            <option value="IU/L">IU/L</option>
          </select>
        </div>
        {errors.alt ? (
          <p className="mt-1 text-xs text-rose-600">{errors.alt}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <AstAltRatioResults result={result} />
    </div>
  );
}
