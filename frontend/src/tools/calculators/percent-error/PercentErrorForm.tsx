'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type PercentErrorFieldErrors,
  type PercentErrorInput,
  type PercentErrorResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: PercentErrorInput;
  errors: PercentErrorFieldErrors;
  result: PercentErrorResult | null;
  incomplete: boolean;
  onChange: (next: PercentErrorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PercentErrorForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [formulaOpen, setFormulaOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="pe-precision">
          Decimal precision
        </label>
        <select
          id="pe-precision"
          className={inputClass}
          value={input.precision}
          onChange={(e) =>
            onChange({
              ...input,
              precision: Number(e.target.value) as DecimalPrecision,
            })
          }
        >
          {PRECISION_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} decimal place{n === 1 ? '' : 's'}
            </option>
          ))}
        </select>
      </div>

      <div className={`${cardClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="pe-true">
            True value
            <InfoTooltip
              label="True value"
              text="Accepted / reference value (TV)."
            />
          </label>
          <input
            id="pe-true"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.trueValue ? 'border-rose-400' : ''}`}
            value={input.trueValue}
            placeholder="Enter true value"
            aria-invalid={Boolean(errors.trueValue)}
            onChange={(e) =>
              onChange({ ...input, trueValue: e.target.value })
            }
          />
          <FieldError message={errors.trueValue} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pe-obs">
            Observed value
            <InfoTooltip
              label="Observed value"
              text="Measured / experimental value (OV)."
            />
          </label>
          <input
            id="pe-obs"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.observedValue ? 'border-rose-400' : ''}`}
            value={input.observedValue}
            placeholder="Enter observed value"
            aria-invalid={Boolean(errors.observedValue)}
            onChange={(e) =>
              onChange({ ...input, observedValue: e.target.value })
            }
          />
          <FieldError message={errors.observedValue} />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={formulaOpen}
          onClick={() => setFormulaOpen((v) => !v)}
        >
          <span>Percent error formula</span>
          {formulaOpen ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        {formulaOpen ? (
          <div className="border-t border-border px-3 py-3">
            <div className={formulaClass}>
              <p className="font-medium">
                % Error = |TV − OV| / |TV| × 100
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                TV = true value · OV = observed value
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Percent error
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}%
            </p>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {result.secondaryLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter true and observed values to calculate.'
              : errors.trueValue || errors.observedValue
                ? errors.trueValue || errors.observedValue
                : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>How was this calculated?</span>
            {stepsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
