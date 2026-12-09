'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type DecimalFieldErrors,
  type DecimalPrecision,
  type DecimalToPercentInput,
  type DecimalToPercentResult,
  type PercentFieldErrors,
  type PercentToDecimalInput,
  type PercentToDecimalResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  decimalInput: DecimalToPercentInput;
  decimalErrors: DecimalFieldErrors;
  decimalResult: DecimalToPercentResult | null;
  decimalIncomplete: boolean;
  percentInput: PercentToDecimalInput;
  percentErrors: PercentFieldErrors;
  percentResult: PercentToDecimalResult | null;
  percentIncomplete: boolean;
  onDecimalChange: (next: DecimalToPercentInput) => void;
  onPercentChange: (next: PercentToDecimalInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function PrecisionSelect({
  id,
  value,
  onChange,
}: {
  id: string;
  value: DecimalPrecision;
  onChange: (p: DecimalPrecision) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        Decimal precision
        <InfoTooltip
          label="Decimal precision"
          text="Rounds only the displayed percentage or decimal. Internal math multiplies or divides by 100 at full floating precision."
        />
      </label>
      <select
        id={id}
        className={inputClass}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) as DecimalPrecision)}
      >
        {PRECISION_OPTIONS.map((n) => (
          <option key={n} value={n}>
            {n} decimal place{n === 1 ? '' : 's'}
          </option>
        ))}
      </select>
    </div>
  );
}

function StepsBlock({ steps }: { steps: readonly string[] }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="rounded-lg border border-border bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Calculation steps</span>
        {open ? (
          <ChevronUp className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" aria-hidden />
        )}
      </button>
      {open ? (
        <ol className="space-y-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

export function DecimalToPercentForm({
  decimalInput,
  decimalErrors,
  decimalResult,
  decimalIncomplete,
  percentInput,
  percentErrors,
  percentResult,
  percentIncomplete,
  onDecimalChange,
  onPercentChange,
}: Props) {
  const [reverseOpen, setReverseOpen] = useState(false);

  return (
    <div className="space-y-5">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className={`${cardClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Decimal to percentage
        </h3>

        <div>
          <label className={labelClass} htmlFor="dtp-decimal">
            Decimal
          </label>
          <input
            id="dtp-decimal"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${decimalErrors.decimal ? 'border-rose-400' : ''}`}
            value={decimalInput.decimal}
            placeholder="Enter a decimal number"
            aria-invalid={Boolean(decimalErrors.decimal)}
            onChange={(e) =>
              onDecimalChange({ ...decimalInput, decimal: e.target.value })
            }
          />
          <FieldError message={decimalErrors.decimal} />
        </div>

        <PrecisionSelect
          id="dtp-dec-precision"
          value={decimalInput.precision}
          onChange={(precision) =>
            onDecimalChange({ ...decimalInput, precision })
          }
        />

        {decimalErrors.form ? <FieldError message={decimalErrors.form} /> : null}

        <div className={outClass} aria-live="polite">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Percentage
          </p>
          {decimalResult ? (
            <>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
                {decimalResult.formattedPercentage}%
              </p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>Decimal: {decimalResult.formattedDecimal}</li>
                <li>{decimalResult.explanation}</li>
              </ul>
              <div className="mt-3">
                <StepsBlock steps={decimalResult.steps} />
              </div>
            </>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              {decimalIncomplete
                ? 'Enter a decimal number to convert.'
                : 'Fix the highlighted input to convert.'}
            </p>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-sm font-medium text-accent"
          aria-expanded={reverseOpen}
          onClick={() => setReverseOpen((v) => !v)}
        >
          <span>Percentage to decimal</span>
          {reverseOpen ? (
            <ChevronUp className="h-4 w-4" aria-hidden />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden />
          )}
        </button>
        {reverseOpen ? (
          <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3">
            <div>
              <label className={labelClass} htmlFor="dtp-percentage">
                Percentage
              </label>
              <div className="relative">
                <input
                  id="dtp-percentage"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-8 ${percentErrors.percentage ? 'border-rose-400' : ''}`}
                  value={percentInput.percentage}
                  placeholder="e.g. 75"
                  aria-invalid={Boolean(percentErrors.percentage)}
                  onChange={(e) =>
                    onPercentChange({
                      ...percentInput,
                      percentage: e.target.value,
                    })
                  }
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              <FieldError message={percentErrors.percentage} />
            </div>

            <PrecisionSelect
              id="dtp-pct-precision"
              value={percentInput.precision}
              onChange={(precision) =>
                onPercentChange({ ...percentInput, precision })
              }
            />

            {percentErrors.form ? (
              <FieldError message={percentErrors.form} />
            ) : null}

            <div className={outClass} aria-live="polite">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Decimal
              </p>
              {percentResult ? (
                <>
                  <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
                    {percentResult.formattedDecimal}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>Percentage: {percentResult.formattedPercentage}%</li>
                    <li>{percentResult.explanation}</li>
                  </ul>
                  <div className="mt-3">
                    <StepsBlock steps={percentResult.steps} />
                  </div>
                </>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  {percentIncomplete
                    ? 'Enter a percentage to convert to a decimal.'
                    : 'Fix the highlighted input to convert.'}
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
