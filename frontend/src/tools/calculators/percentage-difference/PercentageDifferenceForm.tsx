'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type PercentageDifferenceFieldErrors,
  type PercentageDifferenceInput,
  type PercentageDifferenceResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';

interface Props {
  input: PercentageDifferenceInput;
  errors: PercentageDifferenceFieldErrors;
  result: PercentageDifferenceResult | null;
  incomplete: boolean;
  onChange: (next: PercentageDifferenceInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PercentageDifferenceForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="pdiff-precision">
          Decimal precision
        </label>
        <select
          id="pdiff-precision"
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
        <h3 className="text-sm font-semibold text-accent">
          Percentage difference
        </h3>

        <div>
          <label className={labelClass} htmlFor="pdiff-first">
            First value
            <InfoTooltip
              label="First value"
              text="First quantity to compare. Neither value is the original base."
            />
          </label>
          <input
            id="pdiff-first"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.first ? 'border-rose-400' : ''}`}
            value={input.first}
            placeholder="Enter first value"
            aria-invalid={Boolean(errors.first)}
            onChange={(e) => onChange({ ...input, first: e.target.value })}
          />
          <FieldError message={errors.first} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pdiff-second">
            Second value
            <InfoTooltip
              label="Second value"
              text="Second quantity to compare against the first."
            />
          </label>
          <input
            id="pdiff-second"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.second ? 'border-rose-400' : ''}`}
            value={input.second}
            placeholder="Enter second value"
            aria-invalid={Boolean(errors.second)}
            onChange={(e) => onChange({ ...input, second: e.target.value })}
          />
          <FieldError message={errors.second} />
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Percentage difference
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}%
            </p>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter both values to calculate.'
              : errors.form
                ? errors.form
                : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className={`${cardClass} space-y-2`}>
          <h3 className="text-sm font-semibold text-accent">Breakdown</h3>
          <ul className="space-y-1 text-sm text-accent">
            <li>
              Absolute difference:{' '}
              <span className="font-semibold tabular-nums">
                {result.formattedAbsolute}
              </span>
            </li>
            <li>
              Average magnitude:{' '}
              <span className="font-semibold tabular-nums">
                {result.formattedAverage}
              </span>
            </li>
            <li>
              Percentage difference:{' '}
              <span className="font-semibold tabular-nums">
                {result.formattedPrimary}%
              </span>
            </li>
          </ul>
        </div>
      ) : null}

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>Calculation steps</span>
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
