'use client';

import { glucoseFromMgDl, glucoseToMgDl } from './calculation';
import type {
  GlucoseUnit,
  QuickiFieldErrors,
  QuickiInput,
  QuickiResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';

interface Props {
  input: QuickiInput;
  errors: QuickiFieldErrors;
  result: QuickiResult | null;
  onChange: (input: QuickiInput) => void;
}

export function QuickiForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        QUICKI = 1 / (log₁₀ insulin µU/mL + log₁₀ glucose mg/dL). Educational
        only.
      </p>

      <div>
        <label className={labelClass} htmlFor="quicki-insulin">
          Fasting insulin
        </label>
        <div className={shellClass}>
          <input
            id="quicki-insulin"
            className={inputClass}
            inputMode="decimal"
            value={input.fastingInsulin}
            onChange={(e) =>
              onChange({ ...input, fastingInsulin: e.target.value })
            }
            aria-invalid={Boolean(errors.fastingInsulin)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">µU/mL</span>
        </div>
        {errors.fastingInsulin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.fastingInsulin}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="quicki-glucose">
          Fasting glucose
        </label>
        <div className={shellClass}>
          <input
            id="quicki-glucose"
            className={inputClass}
            inputMode="decimal"
            value={input.fastingGlucose}
            onChange={(e) =>
              onChange({ ...input, fastingGlucose: e.target.value })
            }
            aria-invalid={Boolean(errors.fastingGlucose)}
            autoComplete="off"
          />
          <select
            className={unitClass}
            value={input.glucoseUnit}
            aria-label="Fasting glucose unit"
            onChange={(e) => {
              const unit = e.target.value as GlucoseUnit;
              const n = Number(input.fastingGlucose.replace(/,/g, ''));
              if (Number.isFinite(n) && input.fastingGlucose.trim() !== '') {
                const mg = glucoseToMgDl(n, input.glucoseUnit);
                const next = glucoseFromMgDl(mg, unit);
                onChange({
                  ...input,
                  glucoseUnit: unit,
                  fastingGlucose: String(Math.round(next * 100) / 100),
                });
              } else {
                onChange({ ...input, glucoseUnit: unit });
              }
            }}
          >
            <option value="mg/dL">mg/dL</option>
            <option value="mmol/L">mmol/L</option>
          </select>
        </div>
        {errors.fastingGlucose ? (
          <p className="mt-1 text-xs text-rose-600">{errors.fastingGlucose}</p>
        ) : null}
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            QUICKI
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result.formattedQuicki}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter positive fasting insulin and glucose to compute QUICKI.
        </p>
      )}
    </div>
  );
}
