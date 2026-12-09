'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  TIME_UNITS,
  type DecimalPrecision,
  type TimePercentageFieldErrors,
  type TimePercentageInput,
  type TimePercentageResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';

interface Props {
  input: TimePercentageInput;
  errors: TimePercentageFieldErrors;
  result: TimePercentageResult | null;
  incomplete: boolean;
  onChange: (next: TimePercentageInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TimePercentageForm({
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
        <label className={labelClass} htmlFor="tp-precision">
          Decimal precision
        </label>
        <select
          id="tp-precision"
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
          <label className={labelClass} htmlFor="tp-first">
            First time duration
            <InfoTooltip
              label="First time duration"
              text="Numerator duration — the share you are measuring."
            />
          </label>
          <div className="grid gap-2 sm:grid-cols-[1fr_140px]">
            <input
              id="tp-first"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.firstAmount ? 'border-rose-400' : ''}`}
              value={input.firstAmount}
              placeholder="Enter first time duration"
              aria-invalid={Boolean(errors.firstAmount)}
              onChange={(e) =>
                onChange({ ...input, firstAmount: e.target.value })
              }
            />
            <select
              id="tp-first-unit"
              className={inputClass}
              value={input.firstUnit}
              aria-label="First duration unit"
              onChange={(e) =>
                onChange({
                  ...input,
                  firstUnit: e.target.value as TimeUnit,
                })
              }
            >
              {TIME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.firstAmount} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tp-second">
            Second time duration
            <InfoTooltip
              label="Second time duration"
              text="Denominator duration — the total period you compare against."
            />
          </label>
          <div className="grid gap-2 sm:grid-cols-[1fr_140px]">
            <input
              id="tp-second"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.secondAmount ? 'border-rose-400' : ''}`}
              value={input.secondAmount}
              placeholder="Enter second time duration"
              aria-invalid={Boolean(errors.secondAmount)}
              onChange={(e) =>
                onChange({ ...input, secondAmount: e.target.value })
              }
            />
            <select
              id="tp-second-unit"
              className={inputClass}
              value={input.secondUnit}
              aria-label="Second duration unit"
              onChange={(e) =>
                onChange({
                  ...input,
                  secondUnit: e.target.value as TimeUnit,
                })
              }
            >
              {TIME_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.secondAmount} />
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Percentage result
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
              ? 'Enter both time durations to calculate.'
              : errors.secondAmount || errors.firstAmount
                ? errors.secondAmount || errors.firstAmount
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
