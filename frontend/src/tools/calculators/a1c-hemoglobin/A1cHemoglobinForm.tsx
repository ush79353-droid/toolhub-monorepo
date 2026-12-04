'use client';

import { A1cHemoglobinResults } from './A1cHemoglobinResults';
import type {
  A1cHemoglobinFieldErrors,
  A1cHemoglobinInput,
  A1cHemoglobinResult,
  GlucoseUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: A1cHemoglobinInput;
  errors: A1cHemoglobinFieldErrors;
  result: A1cHemoglobinResult | null;
  onChange: (input: A1cHemoglobinInput) => void;
}

export function A1cHemoglobinForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Edit either field — the other updates using the ADAG equation. Values
        stay blank until you type. Educational estimate only.
      </p>

      <div>
        <label className={labelClass} htmlFor="a1c-percent">
          Hemoglobin A1c
        </label>
        <div className={shellClass}>
          <input
            id="a1c-percent"
            className={inputClass}
            inputMode="decimal"
            value={input.a1cPercent}
            onChange={(e) =>
              onChange({
                ...input,
                a1cPercent: e.target.value,
                driver: 'a1c',
              })
            }
            aria-invalid={Boolean(errors.a1cPercent)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">%</span>
        </div>
        {errors.a1cPercent ? (
          <p className="mt-1 text-xs text-rose-600">{errors.a1cPercent}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="a1c-eag">
          Average blood sugar
        </label>
        <div className={shellClass}>
          <input
            id="a1c-eag"
            className={inputClass}
            inputMode="decimal"
            value={input.eagValue}
            onChange={(e) =>
              onChange({
                ...input,
                eagValue: e.target.value,
                driver: 'eag',
              })
            }
            aria-invalid={Boolean(errors.eagValue)}
            autoComplete="off"
          />
          <select
            className="h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none"
            value={input.glucoseUnit}
            aria-label="Average blood sugar unit"
            onChange={(e) => {
              const unit = e.target.value as GlucoseUnit;
              onChange({ ...input, glucoseUnit: unit });
            }}
          >
            <option value="mg/dL">mg/dL</option>
            <option value="mmol/L">mmol/L</option>
          </select>
        </div>
        {errors.eagValue ? (
          <p className="mt-1 text-xs text-rose-600">{errors.eagValue}</p>
        ) : null}
      </div>

      <A1cHemoglobinResults result={result} />
    </div>
  );
}
