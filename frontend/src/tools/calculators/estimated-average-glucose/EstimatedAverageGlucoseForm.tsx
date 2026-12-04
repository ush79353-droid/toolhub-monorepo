'use client';

import { EstimatedAverageGlucoseResults } from './EstimatedAverageGlucoseResults';
import type {
  DiabetesAnswer,
  EstimatedAverageGlucoseFieldErrors,
  EstimatedAverageGlucoseInput,
  EstimatedAverageGlucoseResult,
  GlucoseUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: EstimatedAverageGlucoseInput;
  errors: EstimatedAverageGlucoseFieldErrors;
  result: EstimatedAverageGlucoseResult | null;
  onChange: (input: EstimatedAverageGlucoseInput) => void;
}

export function EstimatedAverageGlucoseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        ADAG: eAG (mg/dL) = 28.7 × HbA1c − 46.7. Diabetes Yes/No changes
        context copy only — not the equation. Fields start blank.
      </p>

      <div>
        <label className={labelClass} htmlFor="eag-diabetes">
          Do you suffer from diabetes?
        </label>
        <select
          id="eag-diabetes"
          className={selectClass}
          value={input.hasDiabetes}
          onChange={(e) =>
            onChange({
              ...input,
              hasDiabetes: e.target.value as DiabetesAnswer,
            })
          }
        >
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="eag-a1c">
          HbA1c
        </label>
        <div className={shellClass}>
          <input
            id="eag-a1c"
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
        <label className={labelClass} htmlFor="eag-glucose">
          Estimated average glucose
        </label>
        <div className={shellClass}>
          <input
            id="eag-glucose"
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
            aria-label="Estimated average glucose unit"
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

      <EstimatedAverageGlucoseResults result={result} />
    </div>
  );
}
