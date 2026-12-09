'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type FractionFieldErrors,
  type FractionToPercentInput,
  type FractionToPercentResult,
  type PercentFieldErrors,
  type PercentToFractionInput,
  type PercentToFractionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  fraction: FractionToPercentInput;
  fractionErrors: FractionFieldErrors;
  fractionResult: FractionToPercentResult | null;
  fractionIncomplete: boolean;
  percent: PercentToFractionInput;
  percentErrors: PercentFieldErrors;
  percentResult: PercentToFractionResult | null;
  percentIncomplete: boolean;
  onFractionChange: (next: FractionToPercentInput) => void;
  onPercentChange: (next: PercentToFractionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function FractionVisual({
  numerator,
  denominator,
}: {
  numerator: string;
  denominator: string;
}) {
  return (
    <div
      className="mx-auto flex w-full max-w-[140px] flex-col items-center justify-center rounded-lg border border-border bg-white px-3 py-2"
      aria-hidden="true"
    >
      <span className="text-lg font-semibold tabular-nums text-accent">
        {numerator.trim() || '—'}
      </span>
      <span className="my-1 h-px w-full bg-accent/70" />
      <span className="text-lg font-semibold tabular-nums text-accent">
        {denominator.trim() || '—'}
      </span>
    </div>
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
          text="Controls displayed percentage/decimal digits only. Conversion math keeps full precision before rounding for display."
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

export function FractionToPercentForm({
  fraction,
  fractionErrors,
  fractionResult,
  fractionIncomplete,
  percent,
  percentErrors,
  percentResult,
  percentIncomplete,
  onFractionChange,
  onPercentChange,
}: Props) {
  return (
    <div className="space-y-5">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className={`${cardClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Fraction to percentage
        </h3>

        <FractionVisual
          numerator={fraction.numerator}
          denominator={fraction.denominator}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ftp-numerator">
              Numerator
            </label>
            <input
              id="ftp-numerator"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${fractionErrors.numerator ? 'border-rose-400' : ''}`}
              value={fraction.numerator}
              placeholder="e.g. 3"
              aria-invalid={Boolean(fractionErrors.numerator)}
              onChange={(e) =>
                onFractionChange({ ...fraction, numerator: e.target.value })
              }
            />
            <FieldError message={fractionErrors.numerator} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ftp-denominator">
              Denominator
            </label>
            <input
              id="ftp-denominator"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${fractionErrors.denominator ? 'border-rose-400' : ''}`}
              value={fraction.denominator}
              placeholder="e.g. 4"
              aria-invalid={Boolean(fractionErrors.denominator)}
              onChange={(e) =>
                onFractionChange({ ...fraction, denominator: e.target.value })
              }
            />
            <FieldError message={fractionErrors.denominator} />
          </div>
        </div>

        <PrecisionSelect
          id="ftp-frac-precision"
          value={fraction.precision}
          onChange={(precision) => onFractionChange({ ...fraction, precision })}
        />

        {fractionErrors.form ? (
          <FieldError message={fractionErrors.form} />
        ) : null}

        <div className={outClass} aria-live="polite">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Percentage
          </p>
          {fractionResult ? (
            <>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
                {fractionResult.formattedPercentage}%
              </p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>Decimal: {fractionResult.formattedDecimal}</li>
                <li>Original: {fractionResult.original.label}</li>
                <li>Simplified: {fractionResult.simplified.label}</li>
                <li>{fractionResult.explanation}</li>
              </ul>
              <div className="mt-3">
                <StepsBlock steps={fractionResult.steps} />
              </div>
            </>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              {fractionIncomplete
                ? 'Enter a numerator and a non-zero denominator.'
                : 'Fix the highlighted inputs to convert.'}
            </p>
          )}
        </div>
      </div>

      <div className={`${cardClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Percentage to fraction
        </h3>

        <div>
          <label className={labelClass} htmlFor="ftp-percentage">
            Percentage
          </label>
          <div className="relative">
            <input
              id="ftp-percentage"
              type="text"
              inputMode="decimal"
              className={`${inputClass} pr-8 ${percentErrors.percentage ? 'border-rose-400' : ''}`}
              value={percent.percentage}
              placeholder="e.g. 75"
              aria-invalid={Boolean(percentErrors.percentage)}
              onChange={(e) =>
                onPercentChange({ ...percent, percentage: e.target.value })
              }
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              %
            </span>
          </div>
          <FieldError message={percentErrors.percentage} />
        </div>

        <PrecisionSelect
          id="ftp-pct-precision"
          value={percent.precision}
          onChange={(precision) => onPercentChange({ ...percent, precision })}
        />

        {percentErrors.form ? <FieldError message={percentErrors.form} /> : null}

        <div className={outClass} aria-live="polite">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Fraction
          </p>
          {percentResult ? (
            <>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
                {percentResult.simplified.label}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>Decimal: {percentResult.formattedDecimal}</li>
                <li>Unsimplified: {percentResult.unsimplified.label}</li>
                <li>Simplified: {percentResult.simplified.label}</li>
                <li>{percentResult.explanation}</li>
              </ul>
              <div className="mt-3">
                <StepsBlock steps={percentResult.steps} />
              </div>
            </>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">
              {percentIncomplete
                ? 'Enter a percentage to convert to a fraction.'
                : 'Fix the highlighted input to convert.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
