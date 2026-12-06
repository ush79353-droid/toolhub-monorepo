'use client';

import { convertSharedUnitDisplay } from './validation';
import { LdlResults } from './LdlResults';
import type { LdlFieldErrors, LdlInput, LdlResult, LipidUnit } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-[7.25rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: LdlInput;
  errors: LdlFieldErrors;
  result: LdlResult | null;
  onChange: (input: LdlInput) => void;
}

function lipidRow(
  id: string,
  label: string,
  value: string,
  error: string | undefined,
  unit: LipidUnit,
  onValue: (v: string) => void,
  onUnit: (u: LipidUnit) => void,
  readOnly = false,
) {
  return (
    <div key={id}>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <div className={shellClass}>
          <input
            id={id}
            className={inputClass}
            inputMode="decimal"
            value={value}
            readOnly={readOnly}
            onChange={(e) => !readOnly && onValue(e.target.value)}
            aria-invalid={Boolean(error)}
            autoComplete="off"
          />
        </div>
        <select
          className={selectClass}
          value={unit}
          aria-label={`${label} units`}
          disabled={readOnly}
          onChange={(e) => onUnit(e.target.value as LipidUnit)}
        >
          <option value="mg/dL">mg/dL</option>
          <option value="mmol/L">mmol/L</option>
        </select>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function LdlForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LdlInput>) => onChange({ ...input, ...patch });

  const switchUnit = (next: LipidUnit) => {
    onChange(convertSharedUnitDisplay(input, next));
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimates LDL from total cholesterol, HDL, and triglycerides using the
        Friedewald equation (TG ≤ 400 mg/dL) or Martin/Hopkins when TG is
        higher. Lab units apply to all fields; cholesterol uses NCBI factor
        38.67 and triglycerides 88.57. Educational only — not a diagnosis.
      </p>

      {lipidRow(
        'ldl-tc',
        'Total cholesterol',
        input.totalCholesterol,
        errors.totalCholesterol,
        input.unit,
        (v) => set({ totalCholesterol: v }),
        switchUnit,
      )}
      {lipidRow(
        'ldl-hdl',
        'High-density lipoprotein (HDL)',
        input.hdl,
        errors.hdl,
        input.unit,
        (v) => set({ hdl: v }),
        switchUnit,
      )}
      {lipidRow(
        'ldl-tg',
        'Triglycerides (TG)',
        input.triglycerides,
        errors.triglycerides,
        input.unit,
        (v) => set({ triglycerides: v }),
        switchUnit,
      )}
      {lipidRow(
        'ldl-out',
        'Low-density lipoprotein (LDL)',
        result?.formattedLdl ?? '',
        undefined,
        input.unit,
        () => {},
        switchUnit,
        true,
      )}

      <LdlResults result={result} />
      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
    </div>
  );
}