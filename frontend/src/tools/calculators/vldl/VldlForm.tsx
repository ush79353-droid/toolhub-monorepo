'use client';

import { convertTrigDisplay } from './validation';
import type {
  LipidUnit,
  VldlFieldErrors,
  VldlInput,
  VldlResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none';
const resultShell =
  'rounded-xl border border-border bg-[#e8f4fa] px-4 py-3';

interface Props {
  input: VldlInput;
  errors: VldlFieldErrors;
  result: VldlResult | null;
  onChange: (input: VldlInput) => void;
}

function formatOut(value: number, unit: LipidUnit): string {
  return `${value.toFixed(unit === 'mmol/L' ? 3 : 2)} ${unit}`;
}

export function VldlForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-[13px] font-semibold text-accent">
          Enter TG concentration
        </p>
        <label className={labelClass} htmlFor="vldl-tg">
          Triglycerides (TG)
        </label>
        <div className={shellClass}>
          <input
            id="vldl-tg"
            className={inputClass}
            inputMode="decimal"
            value={input.triglycerides}
            onChange={(e) =>
              onChange({ ...input, triglycerides: e.target.value })
            }
            aria-invalid={Boolean(errors.triglycerides)}
            autoComplete="off"
          />
          <select
            className={selectClass}
            aria-label="Triglyceride unit"
            value={input.unit}
            onChange={(e) => {
              const next = e.target.value as LipidUnit;
              onChange({
                ...input,
                unit: next,
                triglycerides: convertTrigDisplay(
                  input.triglycerides,
                  input.unit,
                  next,
                ),
              });
            }}
          >
            <option value="mg/dL">mg/dL</option>
            <option value="mmol/L">mmol/L</option>
          </select>
        </div>
        {errors.triglycerides ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.triglycerides}
          </p>
        ) : null}
      </div>

      <div className="space-y-3">
        <p className="text-[13px] font-semibold text-accent">VLDL results</p>

        <div className={resultShell}>
          <p className="text-xs text-muted-foreground">
            The result below is calculated using the most popular method —
            Friedewald&apos;s equation. It stays accurate up to TG = 400 mg/dL
            (4.5 mmol/L).
          </p>
          <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
            VLDL
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result ? formatOut(result.friedewaldDisplay, result.unit) : '—'}
          </p>
          {result?.friedewaldCaution ? (
            <p className="mt-1 text-xs text-amber-800">
              Caution: TG &gt; 400 mg/dL — Friedewald estimate may be inaccurate.
            </p>
          ) : null}
        </div>

        <div className={resultShell}>
          <p className="text-xs text-muted-foreground">
            The result presented below is based on the equation corrected for
            hyperlipidemia, but it stays accurate for TG &lt; 1,000 mg/dL (11.3
            mmol/L).
          </p>
          <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
            VLDL corrected for hyperlipidemia
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {result ? formatOut(result.wilsonDisplay, result.unit) : '—'}
          </p>
          {result?.wilsonCaution ? (
            <p className="mt-1 text-xs text-amber-800">
              Caution: TG &gt; 1,000 mg/dL — interpret carefully.
            </p>
          ) : null}
        </div>

        <label className="flex items-start gap-2 text-xs text-accent">
          <input
            type="checkbox"
            className="mt-0.5"
            checked={input.showNormalRange}
            onChange={(e) =>
              onChange({ ...input, showNormalRange: e.target.checked })
            }
          />
          <span>
            Normal VLDL levels range from 2 to 30 mg/dL (0.05–0.8 mmol/L)
            {input.showNormalRange && result
              ? result.inNormalRangeFriedewald
                ? ' — Friedewald estimate is within this teaching range.'
                : ' — Friedewald estimate is outside this teaching range.'
              : '.'}
          </span>
        </label>

        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter triglycerides to estimate VLDL-C.
          </p>
        )}
      </div>
    </div>
  );
}
