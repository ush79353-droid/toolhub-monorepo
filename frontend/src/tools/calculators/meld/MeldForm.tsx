'use client';

import { MeldResults } from './MeldResults';
import type { MeldFieldErrors, MeldInput, MeldResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: MeldInput;
  errors: MeldFieldErrors;
  result: MeldResult | null;
  onChange: (input: MeldInput) => void;
}

export function MeldForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Blood tests for legacy original MELD and 2016 MELD-Na (educational).
        Sodium is capped 125–137 mmol/L in the improved formula.
      </p>

      {(
        [
          ['bilirubinMgDl', 'Bilirubin', 'mg/dL'],
          ['creatinineMgDl', 'Creatinine', 'mg/dL'],
          ['inr', 'INR', ''],
          ['sodiumMmolL', 'Sodium', 'mmol/L'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`meld-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`meld-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => onChange({ ...input, [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            {unit ? (
              <span className="pr-3 text-xs text-muted-foreground">{unit}</span>
            ) : null}
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <MeldResults result={result} />
    </div>
  );
}
