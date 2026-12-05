'use client';

import type {
  BloodSugarFieldErrors,
  BloodSugarInput,
  BloodSugarResult,
  GlucoseUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: BloodSugarInput;
  errors: BloodSugarFieldErrors;
  result: BloodSugarResult | null;
  onChange: (input: BloodSugarInput) => void;
}

export function BloodSugarForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Edit either field — the other updates using mg/dL = mmol/L × 18.018.
        Changing a unit keeps the same physical glucose amount. Converter only —
        not a diagnosis.
      </p>

      <div>
        <label className={labelClass} htmlFor="bsc-glucose">
          Glucose
        </label>
        <div className={shellClass}>
          <input
            id="bsc-glucose"
            className={inputClass}
            inputMode="decimal"
            value={input.glucoseValue}
            onChange={(e) =>
              onChange({
                ...input,
                glucoseValue: e.target.value,
                driver: 'glucose',
              })
            }
            aria-invalid={Boolean(errors.glucoseValue)}
            autoComplete="off"
          />
          <select
            className="h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none"
            value={input.glucoseUnit}
            aria-label="Glucose unit"
            onChange={(e) =>
              onChange({
                ...input,
                glucoseUnit: e.target.value as GlucoseUnit,
              })
            }
          >
            <option value="mmol/L">mmol/L</option>
            <option value="mg/dL">mg/dL</option>
          </select>
        </div>
        {errors.glucoseValue ? (
          <p className="mt-1 text-xs text-rose-600">{errors.glucoseValue}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="bsc-converted">
          Converted glucose
        </label>
        <div className={shellClass}>
          <input
            id="bsc-converted"
            className={inputClass}
            inputMode="decimal"
            value={input.convertedValue}
            onChange={(e) =>
              onChange({
                ...input,
                convertedValue: e.target.value,
                driver: 'converted',
              })
            }
            aria-invalid={Boolean(errors.convertedValue)}
            autoComplete="off"
          />
          <select
            className="h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none"
            value={input.convertedUnit}
            aria-label="Converted glucose unit"
            onChange={(e) =>
              onChange({
                ...input,
                convertedUnit: e.target.value as GlucoseUnit,
              })
            }
          >
            <option value="mg/dL">mg/dL</option>
            <option value="mmol/L">mmol/L</option>
          </select>
        </div>
        {errors.convertedValue ? (
          <p className="mt-1 text-xs text-rose-600">{errors.convertedValue}</p>
        ) : null}
      </div>

      {result ? (
        <p className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-center text-sm text-accent">
          <span className="tabular-nums font-semibold">
            {result.formattedGlucose} {result.glucoseUnit}
          </span>
          {' = '}
          <span className="tabular-nums font-semibold">
            {result.formattedConverted} {result.convertedUnit}
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">
            {result.disclaimer}
          </span>
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter a glucose value to see the converted amount.
        </p>
      )}
    </div>
  );
}
