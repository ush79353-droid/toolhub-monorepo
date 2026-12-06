'use client';

import { Fib4Results } from './Fib4Results';
import type {
  EnzymeUnit,
  Fib4FieldErrors,
  Fib4Input,
  Fib4Result,
  PlateletUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';

interface Props {
  input: Fib4Input;
  errors: Fib4FieldErrors;
  result: Fib4Result | null;
  onChange: (input: Fib4Input) => void;
}

export function Fib4Form({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        FIB-4 = (age × AST) ÷ (platelets × √ALT). Companion APRI uses AST ULN 40
        U/L with the ×100 convention.
      </p>

      <div>
        <label className={labelClass} htmlFor="fib4-age">
          Age
        </label>
        <div className={shellClass}>
          <input
            id="fib4-age"
            className={inputClass}
            inputMode="decimal"
            value={input.ageYears}
            onChange={(e) => onChange({ ...input, ageYears: e.target.value })}
            aria-invalid={Boolean(errors.ageYears)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">years</span>
        </div>
        {errors.ageYears ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ageYears}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="fib4-ast">
          AST
        </label>
        <div className={shellClass}>
          <input
            id="fib4-ast"
            className={inputClass}
            inputMode="decimal"
            value={input.ast}
            onChange={(e) => onChange({ ...input, ast: e.target.value })}
            aria-invalid={Boolean(errors.ast)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.enzymeUnit}
            aria-label="AST unit"
            onChange={(e) =>
              onChange({ ...input, enzymeUnit: e.target.value as EnzymeUnit })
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
        <label className={labelClass} htmlFor="fib4-alt">
          ALT
        </label>
        <div className={shellClass}>
          <input
            id="fib4-alt"
            className={inputClass}
            inputMode="decimal"
            value={input.alt}
            onChange={(e) => onChange({ ...input, alt: e.target.value })}
            aria-invalid={Boolean(errors.alt)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.enzymeUnit}
            aria-label="ALT unit"
            onChange={(e) =>
              onChange({ ...input, enzymeUnit: e.target.value as EnzymeUnit })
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

      <div>
        <label className={labelClass} htmlFor="fib4-plt">
          Platelet count
        </label>
        <div className={shellClass}>
          <input
            id="fib4-plt"
            className={inputClass}
            inputMode="decimal"
            value={input.platelets}
            onChange={(e) => onChange({ ...input, platelets: e.target.value })}
            aria-invalid={Boolean(errors.platelets)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.plateletUnit}
            aria-label="Platelet unit"
            onChange={(e) =>
              onChange({
                ...input,
                plateletUnit: e.target.value as PlateletUnit,
              })
            }
          >
            <option value="10^3/µL">10³/µL</option>
            <option value="/mm³">/mm³</option>
            <option value="×10^9/L">×10⁹/L</option>
          </select>
        </div>
        {errors.platelets ? (
          <p className="mt-1 text-xs text-rose-600">{errors.platelets}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <Fib4Results result={result} />
    </div>
  );
}
