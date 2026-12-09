'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type RelativeChangeFieldErrors,
  type RelativeChangeInput,
  type RelativeChangeResult,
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
  input: RelativeChangeInput;
  errors: RelativeChangeFieldErrors;
  result: RelativeChangeResult | null;
  incomplete: boolean;
  onChange: (next: RelativeChangeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function directionTone(direction: RelativeChangeResult['direction']): string {
  if (direction === 'increase') return 'text-emerald-700';
  if (direction === 'decrease') return 'text-rose-700';
  return 'text-muted-foreground';
}

export function RelativeChangeForm({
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
        <label className={labelClass} htmlFor="rc-precision">
          Decimal precision
        </label>
        <select
          id="rc-precision"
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
          <label className={labelClass} htmlFor="rc-initial">
            Initial value
            <InfoTooltip
              label="Initial value"
              text="Reference / starting value (x₁). Cannot be zero."
            />
          </label>
          <input
            id="rc-initial"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.initial ? 'border-rose-400' : ''}`}
            value={input.initial}
            placeholder="Enter initial value"
            aria-invalid={Boolean(errors.initial)}
            onChange={(e) =>
              onChange({ ...input, initial: e.target.value })
            }
          />
          <FieldError message={errors.initial} />
        </div>

        <div>
          <label className={labelClass} htmlFor="rc-final">
            Final value
            <InfoTooltip
              label="Final value"
              text="Ending value of the same variable (x₂)."
            />
          </label>
          <input
            id="rc-final"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.final ? 'border-rose-400' : ''}`}
            value={input.final}
            placeholder="Enter final value"
            aria-invalid={Boolean(errors.final)}
            onChange={(e) => onChange({ ...input, final: e.target.value })}
          />
          <FieldError message={errors.final} />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={formulaOpen}
          onClick={() => setFormulaOpen((v) => !v)}
        >
          <span>Relative change formula</span>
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
                Relative change = (x₂ − x₁) / |x₁|
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Relative change % = relative change × 100
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">Relative change</p>
                <p className="text-2xl font-semibold tabular-nums text-accent">
                  {result.formattedRelative}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Relative change %
                </p>
                <p className="text-2xl font-semibold tabular-nums text-accent">
                  {result.formattedPercent}%
                </p>
              </div>
            </div>
            <p
              className={`mt-2 text-sm font-medium capitalize ${directionTone(result.direction)}`}
            >
              {result.direction === 'none' ? 'No change' : result.direction}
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
              ? 'Enter initial and final values to calculate.'
              : errors.initial || errors.final
                ? errors.initial || errors.final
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
