'use client';

import { glucoseFromMgDl, glucoseToMgDl } from './calculation';
import { HomaIrResults } from './HomaIrResults';
import type {
  GlucoseUnit,
  HomaIrFieldErrors,
  HomaIrInput,
  HomaIrResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';

interface Props {
  input: HomaIrInput;
  errors: HomaIrFieldErrors;
  result: HomaIrResult | null;
  onChange: (input: HomaIrInput) => void;
}

export function HomaIrForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        HOMA-IR = glucose(mg/dL) × insulin(µU/mL) ÷ 405. QUICKI = 1 /
        (log₁₀ insulin + log₁₀ glucose). Insulin mU/L ≡ µU/mL.
      </p>

      <div>
        <label className={labelClass} htmlFor="homa-glucose">
          Fasting glucose
        </label>
        <div className={shellClass}>
          <input
            id="homa-glucose"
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
                  fastingGlucose: String(
                    Math.round(next * 100) / 100,
                  ),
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

      <div>
        <label className={labelClass} htmlFor="homa-insulin">
          Fasting insulin
        </label>
        <div className={shellClass}>
          <input
            id="homa-insulin"
            className={inputClass}
            inputMode="decimal"
            value={input.fastingInsulin}
            onChange={(e) =>
              onChange({ ...input, fastingInsulin: e.target.value })
            }
            aria-invalid={Boolean(errors.fastingInsulin)}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">mU/L</span>
        </div>
        {errors.fastingInsulin ? (
          <p className="mt-1 text-xs text-rose-600">{errors.fastingInsulin}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <HomaIrResults result={result} />
    </div>
  );
}
