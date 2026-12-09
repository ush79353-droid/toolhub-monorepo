'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  MODE_META,
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type PercentageFieldErrors,
  type PercentageInput,
  type PercentageMode,
  type PercentageResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: PercentageInput;
  errors: PercentageFieldErrors;
  result: PercentageResult | null;
  incomplete: boolean;
  onChange: (next: PercentageInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PercentageForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const meta = MODE_META.find((m) => m.id === input.openMode)!;
  const fields = input.fields[input.openMode];

  const setMode = (mode: PercentageMode) => {
    onChange({ ...input, openMode: mode });
  };

  const setField = (key: 'a' | 'b', value: string) => {
    onChange({
      ...input,
      fields: {
        ...input.fields,
        [input.openMode]: { ...fields, [key]: value },
      },
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="pct-mode">
          Calculation type
        </label>
        <select
          id="pct-mode"
          className={inputClass}
          value={input.openMode}
          onChange={(e) => setMode(e.target.value as PercentageMode)}
        >
          {MODE_META.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="pct-precision">
          Decimal precision
        </label>
        <select
          id="pct-precision"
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

      <div className="space-y-3 rounded-xl border border-border bg-muted/15 px-3.5 py-3.5">
        <h3 className="text-sm font-semibold text-accent">{meta.title}</h3>

        <div>
          <label className={labelClass} htmlFor="pct-a">
            {meta.labelA}
            <InfoTooltip label={meta.labelA} text={meta.tipA} />
          </label>
          <input
            id="pct-a"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
            value={fields.a}
            aria-invalid={Boolean(errors.a)}
            onChange={(e) => setField('a', e.target.value)}
          />
          <FieldError message={errors.a} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pct-b">
            {meta.labelB}
            <InfoTooltip label={meta.labelB} text={meta.tipB} />
          </label>
          <input
            id="pct-b"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
            value={fields.b}
            aria-invalid={Boolean(errors.b)}
            onChange={(e) => setField('b', e.target.value)}
          />
          <FieldError message={errors.b} />
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}
              {result.primarySuffix}
            </p>
            {result.direction ? (
              <p className="mt-1 text-xs font-medium text-muted-foreground">
                {result.direction === 'increase'
                  ? 'Increase'
                  : result.direction === 'decrease'
                    ? 'Decrease'
                    : 'No change'}
              </p>
            ) : null}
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
              ? 'Enter both values to calculate.'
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
